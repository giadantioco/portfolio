interface SelectionFrameProps {
  children: React.ReactNode;
  label: string;
}

// One handle per corner, each popping in a little after the previous one.
const HANDLE_STYLES = [
  "-top-[5px] -left-[5px]",
  "-top-[5px] -right-[5px] [animation-delay:50ms]",
  "-bottom-[5px] -left-[5px] [animation-delay:100ms]",
  "-bottom-[5px] -right-[5px] [animation-delay:150ms]",
] as const;

// The prototype's `.sel`: a Figma-like selection box drawn around its children
// in a CSS-only loop. Every decorative part is aria-hidden.
export default function SelectionFrame({ children, label }: SelectionFrameProps) {
  return (
    // isolate: lets the box sit behind the text (-z-10) without going behind the page
    <div className="relative isolate -ml-1 inline-block px-3">
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 animate-sel-box border-[1.5px] border-melon bg-melon/6 motion-reduce:animate-none"
      />

      <span
        aria-hidden="true"
        className="absolute -top-[30px] -left-[1.5px] animate-sel-label rounded-[3px] bg-melon px-2 py-1 font-mono text-xs whitespace-nowrap text-violet motion-reduce:animate-none"
      >
        {label}
      </span>

      {HANDLE_STYLES.map((position) => (
        <span
          key={position}
          aria-hidden="true"
          className={`absolute size-[9px] animate-sel-handle border-[1.5px] border-melon bg-violet motion-reduce:animate-none ${position}`}
        />
      ))}

      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="pointer-events-none absolute top-0 left-0 size-[22px] animate-sel-pointer drop-shadow-md drop-shadow-off-black/60 motion-reduce:hidden"
      >
        <path
          d="M3 2l9 5-4 1-1 4z"
          strokeWidth="1"
          strokeLinejoin="round"
          className="fill-off-white stroke-violet"
        />
      </svg>

      {children}
    </div>
  );
}

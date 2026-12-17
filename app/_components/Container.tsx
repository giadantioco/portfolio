interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

// The prototype's `.wrap`: centered, max 1320px, fluid side padding.
export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto max-w-[1320px] px-[clamp(20px,4.2vw,60px)] ${className}`}
    >
      {children}
    </div>
  );
}

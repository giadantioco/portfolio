import Link from "next/link";

interface LinkButtonProps {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
}
export const BUTTON_STYLES =
  "group inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[10px] border font-display font-semibold text-base tracking-wide uppercase transition-[color,background-color,border-color,scale] duration-200 active:scale-95 min-h-12 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-melon";

export const VARIANT_STYLES = {
  primary: "bg-pink text-violet border-transparent hover:bg-melon",
  secondary:
    "bg-transparent text-pink border-pink hover:text-melon hover:border-melon",
} as const;

export default function LinkButton({
  href,
  label,
  variant = "primary",
}: LinkButtonProps) {
  const isEmail = href.startsWith("mailto:");
  const isInternal = href.startsWith("/");

  const classes = `${BUTTON_STYLES} ${VARIANT_STYLES[variant]}`;

  const content = (
    <>
      <span>{label}</span>

      <span className="relative flex h-4 w-4 shrink-0">
        <svg
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M7.59998 3.6001V5.2001H12.872L3.59998 14.4721L4.72798 15.6001L14 6.3281V11.6001H15.6V3.6001H7.59998Z"
            fill="currentColor"
          />
        </svg>
      </span>
    </>
  );

  // internal link
  if (isInternal) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  // external link or email
  return (
    <a
      href={href}
      target={isEmail ? undefined : "_blank"}
      rel={isEmail ? undefined : "noopener noreferrer"}
      className={classes}
    >
      {content}
    </a>
  );
}

import Link from "next/link";

interface LinkButtonProps {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "ghost";
}

const VARIANT_STYLES = {
  primary: "bg-pink text-violet border-transparent hover:border-melon",
  secondary: "bg-violet text-pink border-pink hover:border-melon",
  ghost: "bg-transparent text-off-white border-melon hover:text-melon",
} as const;

export default function LinkButton({
  href,
  label,
  variant = "primary",
}: LinkButtonProps) {

  const isEmail = href.startsWith("mailto:");
  const isInternal = href.startsWith("/");

  const arrowDefault =
    variant === "primary" ? "/icons/icon_north_east_violet.svg" : "/icons/icon_north_east_pink.svg";

  const classes = `group inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[10px] border font-display font-semibold text-base tracking-wide uppercase shadow-lg transition-[color,background-color,border-color,scale] duration-200 active:scale-95 ${VARIANT_STYLES[variant]}`;

  const content = (
    <>
      <span>{label}</span>

      <span className="relative flex h-4 w-4 shrink-0">
        <img
          src={arrowDefault}
          alt=""
          aria-hidden="true"
          className="h-full w-full"
        />
      </span>
    </>
  );

  // internal link
  if (isInternal) {
    return (
      <Link href={href} className={classes}>  {content}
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
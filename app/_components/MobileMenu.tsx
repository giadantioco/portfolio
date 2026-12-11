"use client";

import { useEffect, useId, useRef, useState } from "react";

// Same focus ring as the Header (duplicated: the Header's const isn't exported).
const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-melon focus-visible:rounded-md";

interface NavLink {
  href: string;
  label: string;
}

interface MobileMenuProps {
  links: readonly NavLink[];
  openLabel: string;
  closeLabel: string;
}

export default function MobileMenu({ links, openLabel, closeLabel }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // Listen on document, not on the menu: Safari doesn't focus a clicked button,
  // so a keydown on the menu itself would miss Escape after a mouse click.
  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className="min-[761px]:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={isOpen ? closeLabel : openLabel}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        className={`grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong text-off-white hover:text-melon focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-melon`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 6h14M3 10h14M3 14h14" />
        </svg>
      </button>

      {/* Positioned against the <header> (the nearest relative parent) */}
      <div
        id={menuId}
        className={`${isOpen ? "flex" : "hidden"} absolute top-[calc(100%+8px)] right-[clamp(20px,4.2vw,60px)] flex-col gap-1 rounded-2xl bg-paper p-2.5 font-mono text-base text-off-white shadow-[0_18px_40px] shadow-off-black/45`}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className={`px-4 py-3 hover:text-melon ${FOCUS_RING}`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

import Container from "./Container";
import MobileMenu from "./MobileMenu";
import Reveal from "./Reveal";

// Same focus ring as the prototype, shared by every link and button here.
const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-melon focus-visible:rounded-md";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

const LANGUAGES = [
  { code: "it", label: "IT", isSelected: false },
  { code: "en", label: "EN", isSelected: true },
] as const;

export default function Header() {
  return (
    <header className="relative z-5 border-b border-line bg-violet">
      <Container>
        <nav
          aria-label="Main"
          className="flex items-center justify-between gap-4 py-6"
        >
          <Reveal>
            <a
              href="#top"
              className={`font-display text-[22px] leading-none font-semibold tracking-[-0.02em] text-off-white hover:text-melon ${FOCUS_RING}`}
            >
              ga<span className="text-melon">.</span>
            </a>
          </Reveal>

          <div className="flex items-center gap-2 min-[761px]:gap-6">
            {/* Hidden ≤760px: MobileMenu shows the same links there */}
            <div className="hidden gap-6.5 font-mono text-sm text-off-white min-[761px]:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`hover:text-melon ${FOCUS_RING}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Look only for now: the language logic is a later ticket */}
            <Reveal index={1}>
              <div
                role="group"
                aria-label="Language"
                className="inline-flex gap-0.5 rounded-full border border-line-strong p-0.75"
              >
                {LANGUAGES.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    aria-pressed={language.isSelected}
                    className={`min-w-5 cursor-pointer rounded-full px-3 py-2.25 text-center font-mono text-[13px] leading-none font-medium tracking-[0.04em] text-soft aria-pressed:bg-melon aria-pressed:text-violet ${FOCUS_RING}`}
                  >
                    {language.label}
                  </button>
                ))}
              </div>
            </Reveal>

            <span className="hidden items-center gap-2 rounded-full border border-line-strong px-3.5 py-2 font-mono text-sm whitespace-nowrap text-soft min-[381px]:inline-flex">
              <span aria-hidden="true" className="size-2 rounded-full bg-success" />
              <span>
                Available
                <span className="hidden min-[761px]:inline"> now</span>
              </span>
            </span>

            <MobileMenu links={NAV_LINKS} />
          </div>
        </nav>
      </Container>
    </header>
  );
}

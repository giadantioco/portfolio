import type { Dictionary } from "../data/i18n";
import Container from "./Container";
import Reveal from "./Reveal";
import SandCanvas from "./SandCanvas";
import SelectionFrame from "./SelectionFrame";

// Shared by "Giada" (the h1) and "Antioco." (the decorative second line).
const NAME_STYLES =
  "font-display text-name-sm leading-[0.95] font-bold tracking-[-0.02em] min-[601px]:text-name";

interface HeroProps {
  dictionary: Dictionary;
}

export default function Hero({ dictionary }: HeroProps) {
  const infoLines = [
    "React · Next.js · TypeScript",
    dictionary.loc,
    dictionary.langs,
  ];

  return (
    // relative isolate: the sand sits behind the content (-z-10) but not behind the page
    // touch-pan-y: sideways drags move the sand, vertical swipes still scroll
    <section
      id="top"
      aria-label={dictionary.intro}
      className="relative isolate touch-pan-y text-off-white"
    >
      <SandCanvas fade="bottom" />
      <Container className="pt-16 pb-[clamp(40px,5vw,64px)] min-[601px]:pt-[clamp(56px,8vw,96px)]">
        <div className="min-[601px]:mx-auto min-[601px]:w-fit">
          <SelectionFrame label="Frame · h1 · Fill container">
            <h1 className={NAME_STYLES}>
              Giada<span className="sr-only"> Antioco</span>
            </h1>
          </SelectionFrame>

          {/* The name lines are never hidden: they're the LCP, and the frame is already animated */}
          <div className="mt-3.5 flex flex-wrap items-end justify-end gap-x-6 gap-y-3 min-[601px]:mt-2 min-[601px]:justify-start min-[601px]:pl-[clamp(0px,8vw,180px)]">
            {/* Already read inside the h1, so hidden from screen readers */}
            <p aria-hidden="true" className={`${NAME_STYLES} text-melon`}>
              Antioco
            </p>
            <Reveal
              delay={0.5}
              className="min-[601px]:mb-[clamp(6px,1.6vw,26px)]"
            >
              <code className="block rounded-md border border-dashed border-line-strong bg-violet/70 px-3 py-2 font-mono text-[13px] text-muted">
                &lt;h1 className=&quot;hero&quot;&gt;
              </code>
            </Reveal>
          </div>
        </div>

        <div className="mt-[clamp(40px,5vw,72px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t border-line pt-7">
          <Reveal index={1} className="max-w-[560px]">
            <p className="font-display text-[clamp(22px,2.2vw,30px)] leading-[1.22] font-medium tracking-[-0.01em] text-balance">
              {dictionary.tagline}
            </p>
          </Reveal>
          <p className="font-mono text-sm leading-[1.75] text-melon min-[901px]:text-right">
            {infoLines.map((line, index) => (
              <Reveal key={line} as="span" index={index + 2} className="block">
                {line}
              </Reveal>
            ))}
          </p>
        </div>
      </Container>
    </section>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { DICTIONARY, type Lang } from "../../data/i18n";
import { myProjects } from "../../data/projectsData";
import { useCarouselTouch } from "../../hooks/useCarouselTouch";
import Container from "../Container";
import Reveal from "../Reveal";
import CardStack from "./CardStack";
import ProjectDetail from "./ProjectDetail";
import ProjectIndex from "./ProjectIndex";

const projects = myProjects.filter((project) => project.showcase);

// three.js only in the browser and in its own chunk, loaded after the page
const BlobScene = dynamic(() => import("./BlobScene"), { ssr: false });

const ARROW_BUTTON_STYLES =
  "grid size-12 cursor-pointer place-items-center rounded-full border border-line-strong text-off-white transition-colors duration-250 hover:border-melon hover:text-melon focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-melon";

function formatNumber(value: number) {
  return String(value).padStart(2, "0");
}

interface WorkProps {
  lang: Lang;
}

// Gets lang, not the dictionary: its functions (workCount) can't be passed to a client component.
export default function Work({ lang }: WorkProps) {
  const dictionary = DICTIONARY[lang];
  const [activeIndex, setActiveIndex] = useState(0);
  const cardStackRef = useRef<HTMLDivElement>(null);

  // Wraps around: -1 → last, length → first (same modulo as useInfiniteCarousel)
  function selectProject(index: number) {
    setActiveIndex((index + projects.length) % projects.length);
  }

  function selectPrevious() {
    selectProject(activeIndex - 1);
  }

  function selectNext() {
    selectProject(activeIndex + 1);
  }

  const { handleTouchStart, handleTouchEnd } = useCarouselTouch(selectNext, selectPrevious);

  return (
    <section id="work" aria-labelledby="work-title" className="relative isolate overflow-hidden bg-[radial-gradient(40%_30%_at_25%_45%,var(--color-glow),transparent)] text-off-white">
      <BlobScene palette={projects[activeIndex].showcase?.blobPalette} cardStackRef={cardStackRef} />

      {/* One column ≤860px (title, index, cards, arrows, panel); above: title on top, cards | index, panel below */}
      <Container className="grid grid-cols-[minmax(0,1fr)] items-center gap-y-7 py-[clamp(72px,8.4vw,120px)] min-[861px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] min-[861px]:gap-x-[clamp(24px,3vw,48px)] min-[861px]:gap-y-[clamp(36px,5vw,72px)]">
        <div className="min-[861px]:col-span-2">
          {/* Violet text shadow keeps the title readable over the glow/blob behind it */}
          <Reveal>
            <h2
              id="work-title"
              className="font-display text-[clamp(42px,6.4vw,88px)] leading-[0.95] font-bold tracking-[-0.02em] text-shadow-[0_0_18px_var(--color-violet),0_0_40px_var(--color-violet)]"
            >
              {dictionary.workTitle.start} <span className="text-melon">{dictionary.workTitle.accent}</span>
            </h2>
          </Reveal>
          <Reveal index={1}>
            <p className="mt-4 font-mono text-[13px] text-muted">
              {dictionary.workCount(formatNumber(projects.length))}
            </p>
          </Reveal>
        </div>

        <ProjectIndex projects={projects} activeIndex={activeIndex} onSelect={selectProject} label={dictionary.projects} />
        {/* Grid placement lives on the Reveal wrapper, since it's the grid item now */}
        <Reveal
          index={2}
          className="w-full max-w-[460px] justify-self-center min-[861px]:col-start-1 min-[861px]:row-start-2 min-[861px]:max-w-[560px] min-[861px]:justify-self-auto"
        >
          <CardStack
            ref={cardStackRef}
            projects={projects}
            activeIndex={activeIndex}
            onSelect={selectProject}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          />
        </Reveal>

        {/* Mobile only */}
        <div className="flex items-center justify-center gap-5 min-[861px]:hidden">
          <button type="button" aria-label={dictionary.previousProject} aria-controls="work-detail" onClick={selectPrevious} className={ARROW_BUTTON_STYLES}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 9H3m5-5L3 9l5 5" />
            </svg>
          </button>
          <span className="min-w-16 text-center font-mono text-[13px] text-muted">
            {formatNumber(activeIndex + 1)} / {formatNumber(projects.length)}
          </span>
          <button type="button" aria-label={dictionary.nextProject} aria-controls="work-detail" onClick={selectNext} className={ARROW_BUTTON_STYLES}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 9h12m-5-5 5 5-5 5" />
            </svg>
          </button>
        </div>

        <Reveal index={6} className="min-[861px]:col-span-2">
          <ProjectDetail
            project={projects[activeIndex]}
            index={activeIndex}
            total={projects.length}
            lang={lang}
            dictionary={dictionary}
          />
        </Reveal>
      </Container>
    </section>
  );
}

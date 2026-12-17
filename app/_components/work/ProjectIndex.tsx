import type { Project } from "../../data/projectsData";
import Reveal from "../Reveal";

interface ProjectIndexProps {
  projects: Project[];
  activeIndex: number;
  onSelect: (index: number) => void;
  label: string; // accessible name of the list
}

// Big titles list. Font size follows the list's own width (container query, cqi units).
// Hover, focus and click all select, like the prototype.
export default function ProjectIndex({ projects, activeIndex, onSelect, label }: ProjectIndexProps) {
  return (
    <ol
      aria-label={label}
      className="@container w-full text-left min-[861px]:col-start-2 min-[861px]:row-start-2 min-[861px]:text-right"
    >
      {projects.map((project, index) => (
        <li key={project.slug} className="block whitespace-nowrap">
          {/* Reveal order: after the title, subtitle and cards (they sit to the left on desktop) */}
          <Reveal index={index + 3}>
            <button
              type="button"
              aria-pressed={index === activeIndex}
              aria-controls="work-detail"
              onPointerEnter={() => onSelect(index)}
              onFocus={() => onSelect(index)}
              onClick={() => onSelect(index)}
              className="inline-flex cursor-pointer items-start gap-2 rounded-[4px] py-0.75 font-display text-[length:min(40px,calc((100cqi-36px)/12.7))] leading-[1.16] font-extrabold tracking-[-0.035em] text-off-white/20 uppercase transition-colors duration-350 hover:text-off-white/82 focus-visible:outline-1 focus-visible:outline-offset-6 focus-visible:outline-melon focus-visible:outline-dashed aria-pressed:text-off-white/60 min-[861px]:text-[length:min(60px,calc((100cqi-36px)/12.7))]"
            >
              {project.name}
              <sup
                aria-hidden="true"
                className="mt-[0.35em] font-mono text-[clamp(13px,1.15vw,16px)] leading-none font-normal tracking-normal text-melon"
              >
                {String(index + 1).padStart(2, "0")}
              </sup>
            </button>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

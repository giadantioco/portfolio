import type { CSSProperties } from "react";
import { LinkButton } from "../../components/atoms";
import type { Project, Showcase } from "../../data/projectsData";

interface ProjectDetailProps {
  project: Project;
  index: number;
  total: number;
}

const KIND_LABELS: Record<Showcase["kind"], string> = {
  team: "Team project",
  solo: "Solo",
  refactor: "Refactor",
};

// Same as About: 48px tap target + melon focus ring, applied from the parent.
const BUTTON_ROW_STYLES =
  "*:min-h-12 *:focus-visible:outline-2 *:focus-visible:outline-offset-3 *:focus-visible:outline-melon";

function formatNumber(value: number) {
  return String(value).padStart(2, "0");
}

export default function ProjectDetail({ project, index, total }: ProjectDetailProps) {
  // Project color from the data, read by the dot below
  const accent = { "--project-accent": project.showcase?.accent } as CSSProperties;

  return (
    // Two columns on desktop: info | case study (ticket 11). One column ≤860px.
    // aria-live announces the new project; the keyed div remounts so the fade-in replays.
    <article id="work-detail" aria-live="polite" className="grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(32px,5vw,60px)] gap-y-8 rounded-3xl border border-line-strong bg-[color-mix(in_srgb,var(--color-off-black)_50%,var(--color-violet))] p-[clamp(24px,3.6vw,51px)] min-[861px]:col-span-2 min-[861px]:grid-cols-2">
      <div key={project.slug} className="animate-pwin motion-reduce:animate-none">
        <p className="flex items-center gap-2.5 font-mono text-[13px] text-muted">
          <span
            aria-hidden="true"
            style={accent}
            className="size-2.5 shrink-0 rounded-full bg-(--project-accent) shadow-[0_0_12px_var(--project-accent)]"
          />
          {formatNumber(index + 1)} of {formatNumber(total)}
          {project.showcase && ` · ${KIND_LABELS[project.showcase.kind]}`}
        </p>
        <h3 className="mt-3.5 font-display text-[clamp(28px,2.7vw,38px)] leading-[1.05] font-bold tracking-[-0.02em]">
          {project.name}
        </h3>
        <p className="mt-3.5 text-[clamp(15px,1.2vw,17px)] leading-[1.65] tracking-[0.02em] text-soft">
          {project.description}
        </p>
        <p className="mt-3.5 font-mono text-[13px] text-muted">{project.tags.join(" · ")}</p>
        <div className={`mt-4.5 flex flex-col items-start gap-[13px] ${BUTTON_ROW_STYLES}`}>
          {project.url && <LinkButton href={project.url} label="Live" />}
          {project.github && <LinkButton href={project.github} label="GitHub" />}
        </div>
      </div>
    </article>
  );
}

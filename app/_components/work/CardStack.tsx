import type { CSSProperties } from "react";
import type { Project } from "../../data/projectsData";

interface CardStackProps {
  projects: Project[];
  activeIndex: number;
}

// Position relative to the active card: 0 = front, 1 = right, 2 = left (prototype transforms).
const ROLE_STYLES = [
  "z-3 [transform:translate(-50%,-50%)] before:opacity-100",
  "z-1 [transform:translate(-50%,-50%)_translateX(44%)_translateY(13%)_scale(.42)_rotateY(-30deg)] opacity-90 before:opacity-0 saturate-60 brightness-80",
  "z-1 [transform:translate(-50%,-50%)_translateX(-46%)_translateY(-6%)_scale(.42)_rotateY(30deg)] opacity-90 before:opacity-0 saturate-60 brightness-80",
];

// Decorative: the index buttons are the accessible control.
export default function CardStack({ projects, activeIndex }: CardStackProps) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-560/470 w-full max-w-[460px] justify-self-center perspective-[1400px] min-[861px]:col-start-1 min-[861px]:row-start-2 min-[861px]:max-w-[560px] min-[861px]:justify-self-auto"
    >
      {projects.map((project, index) => {
        const role = (index - activeIndex + projects.length) % projects.length;
        const [color1, color2] = project.showcase?.cardColors ?? [];
        // Project colors from the data, read by the gradient below
        const colors = { "--c1": color1, "--c2": color2 } as CSSProperties;

        return (
          <div
            key={project.slug}
            style={colors}
            className={`absolute top-1/2 left-1/2 aspect-447/408 w-[min(447px,80%)] before:absolute before:inset-0 before:translate-x-[4.5%] before:translate-y-[2.4%] before:border-[1.5px] before:border-pink before:rounded-[clamp(22px,2.6vw,36px)] before:content-[''] ${ROLE_STYLES[role]}`}
          >
            <div
              className="absolute inset-0 flex flex-col items-center overflow-hidden rounded-[clamp(22px,2.6vw,36px)] px-[7%] pt-[9%] shadow-[0_30px_70px_rgb(0_0_0/0.6)] bg-[radial-gradient(70%_55%_at_50%_22%,var(--c1),transparent),linear-gradient(160deg,var(--c1),var(--c2))] after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_20%_30%,rgb(255_255_255/0.08)_0_2px,transparent_3px)] after:bg-size-[34px_34px] after:content-['']"
            >
              <span className="self-start font-mono text-[12px] leading-none font-medium text-white/70">
                No. {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-[6%] text-center font-display text-[clamp(22px,3.1vw,44px)] leading-none font-extrabold tracking-[-0.03em] text-white">
                {project.name}
              </span>
              {/* Plain img: next/image would need images.unoptimized in the static export (same as About) */}
              <img
                src={project.image}
                alt=""
                className="mt-[6%] min-h-0 w-full flex-1 object-contain object-bottom"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

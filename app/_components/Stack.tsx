import { SKILLS } from "../data/skillsData";
import Container from "./Container";
import GithubHeatmap from "./GithubHeatmap";
import Reveal from "./Reveal";
import SandCanvas from "./SandCanvas";

// Each inner array is one line, like the prototype's <br>s.
const SKILL_COLUMNS = [
  {
    title: "Build",
    lines: [
      [SKILLS.html, SKILLS.css, SKILLS.sass],
      [SKILLS.javascript, SKILLS.typescript],
      [SKILLS.react, SKILLS.next],
      [SKILLS.tailwind],
    ],
  },
  {
    title: "Also",
    lines: [
      [SKILLS.figma, SKILLS.supabase],
      [SKILLS.rest, SKILLS.gemini],
      [SKILLS.seo, SKILLS.accessibility],
      [SKILLS.wordpress],
    ],
  },
] as const;

export default function Stack() {
  return (
    // Same sand setup as the Hero: canvas behind (isolate), sideways drags move it
    <section
      aria-labelledby="stack-title"
      className="relative isolate touch-pan-y text-off-white"
    >
      <SandCanvas fade="edges" />
      {/* Text | GitHub card above 1000px, one column below */}
      <Container className="grid grid-cols-[minmax(0,1fr)] items-center min-[1001px]:grid-cols-[minmax(0,1fr)_minmax(0,auto)] gap-[clamp(32px,5vw,72px)] py-[clamp(72px,9vw,128px)]">
        <div>
          <Reveal>
            <h2
              id="stack-title"
              className="font-display text-[clamp(42px,6.4vw,88px)] leading-[0.95] font-bold tracking-[-0.02em]"
            >
              Stack <span className="text-melon">&amp;</span> activity
            </h2>
          </Reveal>

          {/* Columns are flex 1 1 200px: side by side when both fit, stacked otherwise */}
          <div className="mt-[clamp(28px,3vw,44px)] flex flex-wrap gap-x-12 gap-y-7">
            {SKILL_COLUMNS.map((column, index) => (
              <Reveal key={column.title} index={index + 1} className="flex-[1_1_200px]">
                <h3 className="mb-3 font-mono text-[13px] leading-none text-muted">
                  {column.title}
                </h3>
                <p className="font-mono text-[clamp(16px,1.35vw,19px)] leading-[1.55] tracking-[-0.01em]">
                  {column.lines.map((line) => (
                    <span key={line.join()} className="block">
                      {line.join(" · ")}
                    </span>
                  ))}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <GithubHeatmap />
      </Container>
    </section>
  );
}

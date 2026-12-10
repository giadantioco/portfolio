import { myProjects } from "../../data/projectsData";
import Container from "../Container";
import CardStack from "./CardStack";
import ProjectIndex from "./ProjectIndex";

// Fixed for now: ticket 10 turns this into state.
const ACTIVE_INDEX = 0;

export default function Work() {
  const projects = myProjects.filter((project) => project.showcase);

  return (
    <section id="work" aria-labelledby="work-title" className="overflow-hidden bg-[radial-gradient(40%_30%_at_25%_45%,var(--color-glow),transparent)] text-off-white">
      {/* One column ≤860px (title, index, cards); above: title on top, cards | index */}
      <Container className="grid grid-cols-[minmax(0,1fr)] items-center gap-y-7 py-[clamp(72px,8.4vw,120px)] min-[861px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] min-[861px]:gap-x-[clamp(24px,3vw,48px)] min-[861px]:gap-y-[clamp(36px,5vw,72px)]">
        <div className="min-[861px]:col-span-2">
          {/* Violet text shadow keeps the title readable over the glow/blob behind it */}
          <h2
            id="work-title"
            className="font-display text-[clamp(42px,6.4vw,88px)] leading-[0.95] font-bold tracking-[-0.02em] text-shadow-[0_0_18px_var(--color-violet),0_0_40px_var(--color-violet)]"
          >
            Selected <span className="text-melon">work</span>
          </h2>
          <p className="mt-4 font-mono text-[13px] text-muted">
            {String(projects.length).padStart(2, "0")} projects
          </p>
        </div>

        <ProjectIndex projects={projects} activeIndex={ACTIVE_INDEX} />
        <CardStack projects={projects} activeIndex={ACTIVE_INDEX} />
      </Container>
    </section>
  );
}

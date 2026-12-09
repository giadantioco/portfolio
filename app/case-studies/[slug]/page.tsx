import { myProjects } from "@/components/projects/projectsData";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {

  const projects = myProjects.filter(project => project.caseStudy).map((project) => ({
    slug: project.slug,
  }));
  return projects;
}

export const dynamicParams = false; // true | false

type Props = {
  params: Promise<{ slug: string }>;
};
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = myProjects.find((p) => p.slug === slug);

  if (!project || !project.caseStudy) {
    notFound();
  }

  const caseStudy = project.caseStudy;
  const sections = [
    { title: "Problem", text: caseStudy.problem },
    { title: "My Role", text: caseStudy.role },
    { title: "Challenge", text: caseStudy.challenge },
    { title: "Solution", text: caseStudy.solution },
    { title: "What I learned", text: caseStudy.learned },
  ];
  const tagStyles = "inline-block w-fit px-3 py-1 mb-3 rounded-full border border-melon text-melon font-mono text-sm uppercase tracking-wide";

  return (
    <main className="min-h-[95vh] flex flex-col border-b border-melon/30">
      <div className="m-auto w-full px-6 md:px-10 max-w-5xl py-16">
        {/* back */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 mb-8 text-off-white/70 hover:text-melon transition-colors"
        >
          <span aria-hidden="true">←</span>
          Back to projects
        </Link>

        {/* title */}
        <h1
          className="font-display text-melon font-bold text-5xl lg:text-8xl mb-10"
          translate="no"
        >
          {project.name}
        </h1>

        {/* sections */}
        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className={tagStyles}>{section.title}</h2>
              <p className="text-off-white leading-relaxed">{section.text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

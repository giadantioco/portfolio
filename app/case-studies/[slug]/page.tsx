import { myProjects } from "@/components/projects/projectsData";
import { notFound } from "next/navigation";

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

  const cs = project.caseStudy;

  return (
    <main>
      <h1>{project.name}</h1>
      <h2>Problem</h2>   <p>{cs.problem}</p>
      <h2>My role</h2>   <p>{cs.role}</p>
      <h2>Challenge</h2>   <p>{cs.challenge}</p>
      <h2>Solution</h2>   <p>{cs.solution}</p>
      <h2>Learned</h2>   <p>{cs.learned}</p>
    </main>
  );
}

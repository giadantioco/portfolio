import { myProjects } from "../../components/projects/projectsData";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const projects = myProjects.map((project) => ({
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

  if (!project) {
    notFound();
  }

  return <h1>{project.name}</h1>;
}

import type { Metadata } from "next";
import CaseStudyPage from "@/_components/work/CaseStudyPage";
import { DICTIONARY } from "@/data/i18n";
import { getProjectText, myProjects } from "@/data/projectsData";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const projects = myProjects
    .filter((project) => project.it.caseStudy)
    .map((project) => ({
      slug: project.slug,
    }));
  return projects;
}

export const dynamicParams = false; // true | false

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = myProjects.find((p) => p.slug === slug);
  if (!project) return {};

  const { description } = getProjectText(project, "it");

  return {
    title: project.name,
    description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = myProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { caseStudy } = getProjectText(project, "it");
  if (!caseStudy) notFound();

  return (
    <CaseStudyPage
      name={project.name}
      image={project.caseStudyImg}
      url={project.url}
      github={project.github}
      caseStudy={caseStudy}
      lang="it"
      dictionary={DICTIONARY.it}
      slug={project.slug}
    />
  );
}

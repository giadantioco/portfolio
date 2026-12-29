import type { Metadata } from "next";
import CaseStudyPage from "@/_components/work/CaseStudyPage";
import { DEFAULT_LANG, DICTIONARY, localePath } from "@/data/i18n";
import { getProjectText, myProjects } from "@/data/projectsData";
import { notFound } from "next/navigation";
import { getAlternates, OG_IMAGE } from "@/siteMetadata";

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
  const path = `/case-studies/${slug}/`;

  return {
    title: project.name,
    description,
    alternates: getAlternates(DEFAULT_LANG, path),
    openGraph: {
      title: project.name,
      description,
      url: localePath(DEFAULT_LANG, path),
      images: [OG_IMAGE],
    },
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

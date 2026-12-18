import type { Metadata } from "next";
import CaseStudyPage from "@/_components/work/CaseStudyPage";
import { DICTIONARY } from "@/data/i18n";
import { getProjectText, myProjects } from "@/data/projectsData";
import { notFound } from "next/navigation";

// Only Italian pages: English stays at /case-studies/[slug].
// Next calls this once per lang and needs a slug every time (an empty list fails the export),
// so it always returns lang "it": both calls give the same /it pages, which Next dedupes.
export async function generateStaticParams() {
  return myProjects
    .filter((project) => project.it.caseStudy)
    .map((project) => ({ lang: "it", slug: project.slug }));
}

export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string; lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = myProjects.find((p) => p.slug === slug);
  if (!project) return {};
  if (lang !== "en" && lang !== "it") return {};

  const { description } = getProjectText(project, lang);

  return {
    title: project.name,
    description,
  };
}

export default async function ItalianCaseStudyPage({
  params,
}: PageProps<"/[lang]/case-studies/[slug]">) {
  const { lang, slug } = await params;
  if (lang !== "it") notFound();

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

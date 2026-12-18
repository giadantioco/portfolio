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

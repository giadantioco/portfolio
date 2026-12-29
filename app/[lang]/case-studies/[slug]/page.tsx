import type { Metadata } from "next";
import CaseStudyPage from "@/_components/work/CaseStudyPage";
import { DICTIONARY, isLang, localePath } from "@/data/i18n";
import { getProjectText, myProjects } from "@/data/projectsData";
import { notFound } from "next/navigation";
import { getAlternates, OG_IMAGE } from "@/siteMetadata";

export async function generateStaticParams() {
  return myProjects
    .filter((project) => project.caseStudy)
    .map((project) => ({ lang: "en", slug: project.slug }));
}

export const dynamicParams = false;

type Props = {
  params: Promise<{ slug: string; lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = myProjects.find((p) => p.slug === slug);
  if (!project) return {};
  if (!isLang(lang)) return {};

  const { description } = getProjectText(project, lang);
  const path = `/case-studies/${slug}/`;

  return {
    title: project.name,
    description,
    alternates: getAlternates(lang, path),
    openGraph: {
      title: project.name,
      description,
      url: localePath(lang, path),
      images: [OG_IMAGE],
    },
  };
}

export default async function LocalizedCaseStudyPage({
  params,
}: PageProps<"/[lang]/case-studies/[slug]">) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();

  const project = myProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { caseStudy } = getProjectText(project, lang);
  if (!caseStudy) notFound();

  return (
    <CaseStudyPage
      name={project.name}
      image={project.caseStudyImg}
      url={project.url}
      github={project.github}
      caseStudy={caseStudy}
      lang={lang}
      dictionary={DICTIONARY[lang]}
      slug={project.slug}
    />
  );
}

import { notFound } from "next/navigation";
import { isLang } from "@/data/i18n";
import HomePage from "@/_components/HomePage";
import type { Metadata } from "next";
import { getAlternates } from "@/siteMetadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};

  return {
    alternates: getAlternates(lang, "/"),
  };
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return <HomePage lang={lang} />;
}

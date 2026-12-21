import { notFound } from "next/navigation";
import { isLang } from "@/data/i18n";
import HomePage from "@/_components/HomePage";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return <HomePage lang={lang} />;
}

import { notFound } from "next/navigation";
import { DICTIONARY, isLang } from "@/data/i18n";
import Header from "@/_components/Header";
import Hero from "@/_components/Hero";
import About from "@/_components/About";
import Stack from "@/_components/Stack";
import Work from "@/_components/work/Work";
import Contact from "@/_components/Contact";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <>
      <Header lang={lang} dictionary={DICTIONARY[lang]} />
      <main>
        <Hero />
        <About />
        <Stack />
        <Work />
        <Contact />
      </main>
    </>
  );
}

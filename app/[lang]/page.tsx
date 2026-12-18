import { notFound } from "next/navigation";
import { DICTIONARY, isLang } from "@/data/i18n";
import Header from "@/_components/Header";
import Hero from "@/_components/Hero";
import About from "@/_components/About";
import Stack from "@/_components/Stack";
import Work from "@/_components/work/Work";
import Contact from "@/_components/Contact";
import Footer from "@/_components/Footer";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const dictionary = DICTIONARY[lang];

  return (
    <>
      <Header lang={lang} dictionary={dictionary} />
      <main>
        <Hero dictionary={dictionary} />
        <About dictionary={dictionary} />
        <Stack lang={lang} dictionary={dictionary} />
        <Work lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer dictionary={DICTIONARY.en} />
    </>
  );
}

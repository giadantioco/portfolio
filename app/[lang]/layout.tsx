import { AnimatedBg } from "@/components/AnimatedBg";
import Footer from "@/_components/Footer";
import MotionProvider from "@/_components/MotionProvider";
import { FONT_VARIABLES, SITE_METADATA } from "@/fonts";
import { DICTIONARY, LANGS, isLang } from "@/data/i18n";
import { notFound } from "next/navigation";
import "../styles.css";

// Root layout for /en and /it. Title and description stay English for now.
export const metadata = SITE_METADATA;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

// Only /en and /it exist: any other first segment is a 404.
export const dynamicParams = false;

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang} translate="no" className={FONT_VARIABLES}>
      <body className="scroll-snap-type-y-mandatory antialiased">
        <MotionProvider>
          <AnimatedBg />
          <div className="relative z-10">{children}</div>
          <Footer dictionary={DICTIONARY[lang]} />
        </MotionProvider>
      </body>
    </html>
  );
}

import MotionProvider from "@/_components/MotionProvider";
import { FONT_VARIABLES } from "@/fonts";
import { getSiteMetadata } from "@/siteMetadata";
import { DEFAULT_LANG, LANGS, isLang } from "@/data/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../styles.css";

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};

  return getSiteMetadata(lang);
}

export function generateStaticParams() {
  return LANGS.filter((lang) => lang !== DEFAULT_LANG).map((lang) => ({
    lang,
  }));
}

export const dynamicParams = false;

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang} translate="no" className={FONT_VARIABLES}>
      <body className="antialiased">
        <MotionProvider>
          <div className="relative z-10">{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}

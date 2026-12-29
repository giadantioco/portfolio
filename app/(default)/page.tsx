import HomePage from "@/_components/HomePage";
import type { Metadata } from "next";
import { getAlternates } from "@/siteMetadata";
import { DEFAULT_LANG } from "@/data/i18n";

export const metadata: Metadata = {
  alternates: getAlternates(DEFAULT_LANG, "/"),
};

export default function Page() {
  return <HomePage lang={DEFAULT_LANG} />;
}

import type { Metadata } from "next";
import { DEFAULT_LANG, DICTIONARY, localePath, type Lang } from "@/data/i18n";

const SITE_TITLE = "Giada Antioco · Creative Frontend Developer";

export function getSiteMetadata(lang: Lang): Metadata {
  const description = DICTIONARY[lang].metaDescription;
  return {
    metadataBase: new URL("https://giadaantioco.it"),
    title: {
      default: SITE_TITLE,
      template: "%s · Giada Antioco",
    },
    description,
    openGraph: {
      title: SITE_TITLE,
      description,
      url: localePath(lang, "/"),
      type: "website",
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: SITE_TITLE,
        },
      ],
    },
  };
}

export function getAlternates(lang: Lang, path: string) {
  return {
    canonical: localePath(lang, path),
    languages: {
      it: localePath("it", path),
      en: localePath("en", path),
      "x-default": localePath(DEFAULT_LANG, path),
    },
  };
}

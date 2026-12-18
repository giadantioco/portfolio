import type { Metadata } from "next";

const SITE_TITLE = "Giada Antioco · Frontend Developer";
const SITE_DESCRIPTION =
  "Frontend developer with a designer’s eye. I build responsive, accessible websites with React, Next.js and TypeScript. Based near Milan.";

export const SITE_METADATA: Metadata = {
  metadataBase: new URL("https://giadaantioco.it"),
  title: {
    default: SITE_TITLE,
    template: "%s · Giada Antioco",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Giada Antioco, Frontend Developer",
      },
    ],
  },
};

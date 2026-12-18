import type { Metadata } from "next";

const SITE_TITLE = "Giada Antioco · Creative Frontend Developer";
const SITE_DESCRIPTION =
  "Giada Antioco, creative frontend developer near Milan. React, Next.js and TypeScript interfaces, with a graphic design background.";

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
        alt: "Giada Antioco · Creative Frontend Developer",
      },
    ],
  },
};

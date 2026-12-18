import type { Metadata } from "next";
import { Syne, DM_Mono } from "next/font/google";

// Shared by the two root layouts: app/[lang]/layout.tsx and app/(default)/layout.tsx.

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap", // optional
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap", // optional
});

export const FONT_VARIABLES = `${syne.variable} ${dmMono.variable}`;

export const SITE_METADATA: Metadata = {
  metadataBase: new URL("https://giadaantioco.it"),
  title: {
    default: "Giada Antioco · Frontend Developer",
    template: "%s · Giada Antioco",
  },
  description:
    "Frontend developer with a design background. I build responsive, accessible websites with React, Next.js and TypeScript. Based near Milan.",
  openGraph: {
    title: "Giada Antioco · Frontend Developer",
    description:
      "Frontend developer with a design background. I build responsive, accessible websites with React, Next.js and TypeScript. Based near Milan.",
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

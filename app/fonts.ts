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

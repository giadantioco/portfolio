import { AnimatedBg } from "@/components/AnimatedBg";
import Footer from "@/_components/Footer";
import MotionProvider from "@/_components/MotionProvider";
import type { Metadata } from "next";
import "./styles.css";
import { Syne, DM_Mono } from "next/font/google";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://giadaantioco.it"),
  title: "Giada Antioco · Junior Frontend Developer",
  description:
    "Junior frontend developer with a design background. I build responsive, accessible websites with React, Next.js and TypeScript. Based near Milan.",
  openGraph: {
    title: "Giada Antioco · Junior Frontend Developer",
    description:
      "Junior frontend developer with a design background. I build responsive, accessible websites with React, Next.js and TypeScript. Based near Milan.",
    url: "/",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      translate="no"
      className={`${syne.variable} ${dmMono.variable}`}
    >
      <body className="scroll-snap-type-y-mandatory antialiased">
        <MotionProvider>
          <AnimatedBg />
          <div className="relative z-10">{children}</div>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}

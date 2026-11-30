import { AnimatedBg } from "@/components/AnimatedBg";
import type { Metadata } from "next";
import "./styles.css";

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
    <html lang="en">
      <body className="scroll-snap-type-y-mandatory antialiased">
        <AnimatedBg />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}

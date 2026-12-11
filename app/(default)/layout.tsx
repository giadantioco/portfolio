import { AnimatedBg } from "@/components/AnimatedBg";
import Footer from "@/_components/Footer";
import MotionProvider from "@/_components/MotionProvider";
import { DICTIONARY } from "@/data/i18n";
import { FONT_VARIABLES, SITE_METADATA } from "@/fonts";
import "../styles.css";

// Root layout for the pages that aren't translated: the / fallback and /case-studies/[slug].
export const metadata = SITE_METADATA;

export default function DefaultLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" translate="no" className={FONT_VARIABLES}>
      <body className="scroll-snap-type-y-mandatory antialiased">
        <MotionProvider>
          <AnimatedBg />
          <div className="relative z-10">{children}</div>
          <Footer dictionary={DICTIONARY.en} />
        </MotionProvider>
      </body>
    </html>
  );
}

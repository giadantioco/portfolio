import MotionProvider from "@/_components/MotionProvider";
import { FONT_VARIABLES } from "@/fonts";
import { SITE_METADATA } from "@/siteMetadata";
import "../styles.css";

// Root layout for the pages that aren't translated: the / fallback and /case-studies/[slug].
export const metadata = SITE_METADATA;

export default function DefaultLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" translate="no" className={FONT_VARIABLES}>
      <body className="antialiased">
        <MotionProvider>
          <div className="relative z-10">{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}

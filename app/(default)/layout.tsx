import MotionProvider from "@/_components/MotionProvider";
import { FONT_VARIABLES } from "@/fonts";
import { getSiteMetadata } from "@/siteMetadata";
import { DEFAULT_LANG } from "@/data/i18n";
import "../styles.css";

export const metadata = getSiteMetadata(DEFAULT_LANG);

export default function DefaultLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" translate="no" className={FONT_VARIABLES}>
      <body className="antialiased">
        <MotionProvider>
          <div className="relative z-10">{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}

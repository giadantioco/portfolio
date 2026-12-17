import Link from "next/link";
import Container from "@/_components/Container";
import { FOCUS_RING } from "../_components/atoms";

// On the server .htaccess redirects / to /en/ before this page is reached.
// This is the fallback (and what `npm run dev` shows at /).
export default function LanguageChoicePage() {
  return (
    <main className="grid min-h-dvh place-items-center">
      <Container>
        <p className="font-mono text-base text-off-white">
          <Link
            href="/en/"
            lang="en"
            className={`hover:text-melon ${FOCUS_RING}`}
          >
            English
          </Link>
          <span aria-hidden="true" className="px-3 text-muted">
            ·
          </span>
          <Link
            href="/it/"
            lang="it"
            className={`hover:text-melon ${FOCUS_RING}`}
          >
            Italiano
          </Link>
        </p>
      </Container>
    </main>
  );
}

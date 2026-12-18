import type { Dictionary } from "../data/i18n";
import Container from "./Container";
import Reveal from "./Reveal";

interface FooterProps {
  dictionary: Dictionary;
}

export default function Footer({ dictionary }: FooterProps) {
  // Static export: the year is set at build time, so it updates on the next deploy
  const currentYear = new Date().getFullYear();

  return (
    <div className="border-t border-line">
      <Container>
        <Reveal>
          <footer className="flex flex-wrap justify-between gap-3 pt-7 pb-10 font-mono text-[13px] text-muted">
            <span>{dictionary.foot}</span>
            <span>© {currentYear}</span>
          </footer>
        </Reveal>
      </Container>
    </div>
  );
}

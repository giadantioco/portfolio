import Container from "./Container";
import Reveal from "./Reveal";

export default function Footer() {
  // Static export: the year is set at build time, so it updates on the next deploy
  const currentYear = new Date().getFullYear();

  return (
    <Container>
      <Reveal>
        <footer className="flex flex-wrap justify-between gap-3 border-t border-line pt-7 pb-10 font-mono text-[13px] text-muted">
          <span>Designed and built by Giada Antioco</span>
          <span>© {currentYear}</span>
        </footer>
      </Reveal>
    </Container>
  );
}

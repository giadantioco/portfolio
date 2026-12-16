import { LinkButton } from "./atoms";
import type { Dictionary } from "../data/i18n";
import Reveal from "./Reveal";

const CV_URL =
  "https://drive.google.com/drive/folders/1bsARYeE9WuNqT77eIs0eOAqD20uj3tzI?usp=sharing";

// Applied to the LinkButtons from the parent, so the atom's other uses don't change:
// 48px tap target + the same melon focus ring as the Header.
const BUTTON_ROW_STYLES =
  "*:min-h-12 *:focus-visible:outline-2 *:focus-visible:outline-offset-3 *:focus-visible:outline-melon";

interface AboutProps {
  dictionary: Dictionary;
}

export default function About({ dictionary }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-[1360px] px-[clamp(12px,1.4vw,20px)] pt-[clamp(24px,3vw,40px)]"
    >
      <Reveal>
        <div className="grid grid-cols-1 items-start gap-[clamp(28px,4vw,56px)] rounded-[clamp(20px,2vw,28px)] bg-paper p-[clamp(24px,5.5vw,80px)] text-off-white min-[901px]:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
          {/* Plain img: next/image would need images.unoptimized in the static export */}
          <Reveal index={1}>
            <img
              src="/images/image_profile.webp"
              alt="Giada Antioco"
              width={600}
              height={600}
              className="aspect-4/5 w-full max-w-[360px] rounded-[18px] bg-slot object-cover outline-[1.5px] outline-offset-8 outline-pink min-[901px]:max-w-none"
            />
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal index={2}>
              <h2 id="about-title" className="font-mono text-[13px] text-muted">
                {dictionary.nAbout}
              </h2>
            </Reveal>
            <Reveal index={3}>
              <p className="font-display text-[clamp(26px,3.1vw,44px)] leading-[1.16] font-medium tracking-[-0.025em] text-pretty">
                {dictionary.statement.start}
                <span className="text-melon">
                  {dictionary.statement.accent}
                </span>
                {dictionary.statement.end}
              </p>
            </Reveal>
            <Reveal index={4}>
              <p className="font-display max-w-[620px] text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-soft">
                {dictionary.abody}
              </p>
            </Reveal>
            <Reveal
              index={5}
              className={`mt-1.5 flex flex-wrap gap-3 ${BUTTON_ROW_STYLES}`}
            >
              <LinkButton href={CV_URL} label={dictionary.cv} />
              <LinkButton
                href="https://www.linkedin.com/in/giada-antioco/"
                label="LinkedIn"
                variant="secondary"
              />
              <LinkButton
                href="https://github.com/giadantioco"
                label="GitHub"
                variant="secondary"
              />
            </Reveal>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

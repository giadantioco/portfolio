import type { Dictionary, Lang } from "../../data/i18n";
import type { CaseStudy } from "../../data/projectsData";
import CaseStudyNav from "./CaseStudyNav";
import { LinkButton } from "../atoms";

interface CaseStudyPageProps {
  name: string;
  image?: string;
  url?: string;
  github?: string;
  caseStudy: CaseStudy;
  lang: Lang;
  dictionary: Dictionary;
  slug: string;
}

// Order of the sections on the page.
const CASE_STUDY_FIELDS: (keyof CaseStudy)[] = [
  "problem",
  "role",
  "challenge",
  "solution",
  "learned",
];

const TAG_STYLES =
  "inline-block w-fit px-3 py-1 mb-3 rounded-full border border-melon text-melon font-mono text-sm uppercase tracking-wide";

// Shared by /case-studies/[slug] (EN) and /it/case-studies/[slug].
export default function CaseStudyPage({
  name,
  image,
  url,
  github,
  caseStudy,
  lang,
  dictionary,
  slug,
}: CaseStudyPageProps) {
  return (
    <main className="min-h-[95vh] flex flex-col border-b border-melon/30">
      <div className="m-auto w-full px-6 md:px-10 max-w-5xl py-16">
        {/* navbar */}
        <CaseStudyNav slug={slug} lang={lang} dictionary={dictionary} />

        {/* title */}
        <h1
          className="my-10 font-display text-[clamp(42px,6.4vw,88px)] leading-[0.95] font-bold tracking-[-0.02em] text-melon"
          translate="no"
        >
          {name}
        </h1>

        {/* image */}
        {image && (
          <img
            src={image}
            alt={`${name}: desktop, tablet, mobile`}
            width={1920}
            height={1080}
            className="mb-10 w-full h-auto"
          />
        )}

        {/* cta */}
        <div className="mb-10 flex flex-wrap items-start gap-4">
          {url && <LinkButton href={url} label={dictionary.live} />}
          {github && (
            <LinkButton
              href={github}
              label={dictionary.code}
              variant="secondary"
            />
          )}
        </div>

        {/* sections */}
        <div className="flex flex-col gap-10 mb-10">
          {CASE_STUDY_FIELDS.map((field) => (
            <section key={field}>
              <h2 className={TAG_STYLES}>
                {dictionary.caseStudyLabels[field]}
              </h2>
              <p className="font-display text-[clamp(16px,1.25vw,18px)] leading-[1.6] text-soft">
                {caseStudy[field]}
              </p>
            </section>
          ))}
        </div>

        {/* navbar */}
        <CaseStudyNav slug={slug} lang={lang} dictionary={dictionary} />
      </div>
    </main>
  );
}

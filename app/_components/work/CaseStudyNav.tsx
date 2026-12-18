import Link from "next/link";
import type { Dictionary, Lang } from "../../data/i18n";
import { myProjects } from "../../data/projectsData";
import { ARROW_BUTTON_STYLES, ArrowIcon, FOCUS_RING } from "../atoms";

const projects = myProjects.filter((project) => project.caseStudy);

interface CaseStudyNavProps {
  slug: string;
  lang: Lang;
  dictionary: Dictionary;
}

function CaseStudyNav({ slug, lang, dictionary }: CaseStudyNavProps) {
  // English pages live outside /en/
  const basePath = lang === "it" ? "/it/case-studies" : "/case-studies";

  const index = projects.findIndex((project) => project.slug === slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <div className="flex items-center justify-between gap-5">
      <Link
        href={`/${lang}/#work`}
        className={`inline-flex font-display items-center gap-2 text-off-white/70 hover:text-melon transition-colors ${FOCUS_RING}`}
      >
        <span aria-hidden="true">←</span>
        {dictionary.backToProjects}
      </Link>

      <div className="flex gap-3">
        <Link
          href={`${basePath}/${previous.slug}/`}
          aria-label={dictionary.previousProject}
          className={ARROW_BUTTON_STYLES}
        >
          <ArrowIcon direction="left" />
        </Link>
        <Link
          href={`${basePath}/${next.slug}/`}
          aria-label={dictionary.nextProject}
          className={ARROW_BUTTON_STYLES}
        >
          <ArrowIcon direction="right" />
        </Link>
      </div>
    </div>
  );
}

export default CaseStudyNav;

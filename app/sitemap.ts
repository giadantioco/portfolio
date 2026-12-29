import type { MetadataRoute } from "next";
import { LANGS, localePath } from "@/data/i18n";
import { myProjects } from "@/data/projectsData";
import { SITE_URL } from "@/siteMetadata";

// Static export, no Node server: generated once at build time as out/sitemap.xml.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudyPaths = myProjects
    .filter((project) => project.caseStudy)
    .map((project) => `/case-studies/${project.slug}/`);

  const paths = ["/", ...caseStudyPaths];

  return paths.flatMap((path) =>
    LANGS.map((lang) => ({
      url: `${SITE_URL}${localePath(lang, path)}`,
      lastModified: new Date(),
    })),
  );
}

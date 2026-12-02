import type { MetadataRoute } from "next";
import { INDUSTRIES } from "@/config/industries";
import { PRACTICES } from "@/config/practices";
import { CASE_STUDIES } from "@/content/caseStudies";
import { INSIGHTS } from "@/content/insights";
import { LEGAL } from "@/content/legal";
import { OPEN_ROLES } from "@/content/roles";
import { abs } from "@/lib/seo";

/** Every public route. Dates appear only where real (article publication dates). */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: abs(path),
    priority,
  });
  return [
    page("/", 1),
    page("/services", 0.9),
    ...PRACTICES.map((p) => page("/services/" + p.slug, 0.8)),
    page("/industries", 0.8),
    ...INDUSTRIES.map((i) => page("/industries/" + i.slug, 0.7)),
    page("/case-studies", 0.8),
    ...CASE_STUDIES.map((c) => page("/case-studies/" + c.slug, 0.7)),
    page("/how-we-work", 0.7),
    page("/insights", 0.7),
    ...INSIGHTS.map((p) => ({ ...page("/insights/" + p.slug, 0.6), lastModified: p.published })),
    page("/about", 0.7),
    page("/about/offices", 0.5),
    page("/careers", 0.5),
    ...OPEN_ROLES.map((r) => ({ ...page("/careers/" + r.slug, 0.6), lastModified: r.posted })),
    page("/contact", 0.8),
    ...LEGAL.map((l) => page("/" + l.slug, 0.2)),
  ];
}

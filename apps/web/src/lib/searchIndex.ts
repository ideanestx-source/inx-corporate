import { INDUSTRIES } from "@/config/industries";
import { PRACTICES } from "@/config/practices";
import { CASE_STUDIES } from "@/content/caseStudies";
import { INDUSTRY_CONTENT } from "@/content/industries";
import { INSIGHTS } from "@/content/insights";
import { LEGAL } from "@/content/legal";
import { OPEN_ROLES } from "@/content/roles";
import { SERVICES } from "@/content/services";
import type { SearchDoc } from "@/lib/searchCore";

/**
 * Client-side search index (docs/reference-notes.md sections 2 and 3.11), built from the typed content at
 * build time and served as a static JSON file (/search-index.json). No third-party search service.
 */

const strip = (s: string) => s.replace(/\*/g, "");

const PAGES: SearchDoc[] = [
  { type: "Page", title: "Services", href: "/services", text: "Twelve practices in three groups." },
  { type: "Page", title: "Industries", href: "/industries", text: "Eight industries we deliver for." },
  { type: "Page", title: "Case studies", href: "/case-studies", text: "Documented results from delivered work." },
  { type: "Page", title: "Insights", href: "/insights", text: "Articles on architecture and delivery." },
  {
    type: "Page",
    title: "How we work",
    href: "/how-we-work",
    text: "Five-phase delivery: discovery, architecture, engineering, deployment, optimization. Engagement models compared.",
  },
  {
    type: "Page",
    title: "Architecture Sprint",
    href: "/services/technology-consulting#architecture-sprint",
    text: "Fixed scope, fixed price, two to three weeks. Architecture document, stack decision record, risk register, delivery plan, proof of concept.",
  },
  { type: "Page", title: "About INX", href: "/about", text: "Our firm, principles and leadership." },
  { type: "Page", title: "Offices", href: "/about/offices", text: "Chennai and Avadi offices, Tamil Nadu, India." },
  { type: "Page", title: "Careers", href: "/careers", text: "Open roles, culture and general applications." },
  { type: "Page", title: "Contact", href: "/contact", text: "New business enquiries, partnerships, support, privacy." },
];

export function buildSearchIndex(): SearchDoc[] {
  const services = SERVICES.map((s): SearchDoc => {
    const p = PRACTICES.find((x) => x.slug === s.slug);
    return {
      type: "Service",
      title: p?.name ?? s.slug,
      href: "/services/" + s.slug,
      text: [strip(s.headline), s.intro, s.keyword, ...(p?.offerings ?? []), ...s.deliverables.map((d) => d.title)].join(" "),
    };
  });
  const industries = INDUSTRY_CONTENT.map((c): SearchDoc => {
    const i = INDUSTRIES.find((x) => x.slug === c.slug);
    return {
      type: "Industry",
      title: i?.name ?? c.slug,
      href: "/industries/" + c.slug,
      text: [strip(c.headline), c.intro, c.keyword, ...c.builds.map((b) => b.title)].join(" "),
    };
  });
  const cases = CASE_STUDIES.map(
    (c): SearchDoc => ({
      type: "Case study",
      title: c.cardTitle,
      href: "/case-studies/" + c.slug,
      text: [c.summary, c.industryLabel, c.keyword, c.headline.figure, c.headline.measure, ...c.technologies].join(" "),
    }),
  );
  const insights = INSIGHTS.map(
    (a): SearchDoc => ({
      type: "Insight",
      title: a.title,
      href: "/insights/" + a.slug,
      text: [a.description, a.category, a.keyword].join(" "),
    }),
  );
  const roles = OPEN_ROLES.map(
    (r): SearchDoc => ({
      type: "Role",
      title: r.title,
      href: "/careers/" + r.slug,
      text: [r.team, r.location, r.type, r.summary].join(" "),
    }),
  );
  const legal = LEGAL.map(
    (l): SearchDoc => ({ type: "Page", title: l.title, href: "/" + l.slug, text: l.description }),
  );
  return [...services, ...industries, ...cases, ...insights, ...roles, ...PAGES, ...legal];
}

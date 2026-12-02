import { INDUSTRIES } from "@/config/industries";
import { PRACTICE_GROUPS, PRACTICES } from "@/config/practices";

/**
 * Navigation model, the single source for the header, the full-screen menu, the footer, the section bars
 * and the search index (docs/reference-notes.md sections 2, 6 and 9).
 */

export type NavLink = { label: string; href: string; line?: string };
export type NavColumn = { title?: string; links: NavLink[] };
export type NavGroup = {
  id: string;
  label: string;
  href: string;
  description: string;
  columns: NavColumn[];
  /** Featured item in the menu's promo panel. */
  promo?: { eyebrow: string; title: string; body: string; href: string; cta: string };
};

export const SPRINT_HREF = "/services/technology-consulting#architecture-sprint";

export const NAV: NavGroup[] = [
  {
    id: "services",
    label: "Services",
    href: "/services",
    description: "Twelve practices in three groups, all held to one engineering standard.",
    columns: PRACTICE_GROUPS.map((g) => ({
      title: g,
      links: PRACTICES.filter((p) => p.group === g).map((p) => ({
        label: p.name,
        href: "/services/" + p.slug,
        line: p.outcome,
      })),
    })),
    promo: {
      eyebrow: "Recommended starting point",
      title: "The Architecture Sprint",
      body: "Five documents and a working proof of concept, in two to three weeks.",
      href: SPRINT_HREF,
      cta: "About the Sprint",
    },
  },
  {
    id: "industries",
    label: "Industries",
    href: "/industries",
    description: "The systems we design and deliver in each sector, and the constraints they work under.",
    columns: [
      {
        links: INDUSTRIES.map((i) => ({ label: i.name, href: "/industries/" + i.slug, line: i.blurb })),
      },
    ],
  },
  {
    id: "case-studies",
    label: "Case studies",
    href: "/case-studies",
    description: "Documented results from delivered engagements. Client names are withheld.",
    columns: [
      {
        links: [
          { label: "All case studies", href: "/case-studies" },
          { label: "Dispatch and tracking platform", href: "/case-studies/dispatch-tracking-platform" },
          {
            label: "Compliance SaaS performance remediation",
            href: "/case-studies/compliance-saas-performance-remediation",
          },
          { label: "Document intelligence pipeline", href: "/case-studies/document-intelligence-pipeline" },
          {
            label: "Multi-location platform consolidation",
            href: "/case-studies/multi-location-platform-consolidation",
          },
        ],
      },
    ],
    promo: {
      eyebrow: "Case study · Logistics",
      title: "SLA compliance from 78% to 94%",
      body: "A dispatch and tracking platform for 200+ drivers, within 90 days of cutover.",
      href: "/case-studies/dispatch-tracking-platform",
      cta: "Read the case study",
    },
  },
  {
    id: "insights",
    label: "Insights",
    href: "/insights",
    description: "Perspectives on architecture, delivery and engineering practice.",
    columns: [{ links: [{ label: "All insights", href: "/insights" }] }],
  },
  {
    id: "company",
    label: "Company",
    href: "/about",
    description: "Who we are, how we deliver, where we are and how to join us.",
    columns: [
      {
        links: [
          { label: "About INX", href: "/about", line: "Our firm, leadership and principles" },
          { label: "How we work", href: "/how-we-work", line: "Five-phase delivery and engagement models" },
          { label: "Offices", href: "/about/offices", line: "Chennai and Avadi, Tamil Nadu" },
          { label: "Careers", href: "/careers", line: "Open roles and general applications" },
          { label: "Contact", href: "/contact", line: "New business and general enquiries" },
        ],
      },
    ],
  },
];

/** Primary links shown inline in the header on wide screens; each opens the menu at its group. */
export const PRIMARY = ["services", "industries", "case-studies", "insights"] as const;

export type SectionKey = "services" | "industries" | "company";

/** Section bars (the sub-navigation under section pages). */
export const SECTIONS: Record<SectionKey, { label: string; links: NavLink[] }> = {
  services: {
    label: "Services",
    links: [
      { label: "Overview", href: "/services" },
      { label: "Architecture Sprint", href: SPRINT_HREF },
      { label: "How we work", href: "/how-we-work" },
      { label: "Case studies", href: "/case-studies" },
    ],
  },
  industries: {
    label: "Industries",
    links: [
      { label: "Overview", href: "/industries" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Insights", href: "/insights" },
    ],
  },
  company: {
    label: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "How we work", href: "/how-we-work" },
      { label: "Offices", href: "/about/offices" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
};

export const FOOTER_LINKS: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "How we work", href: "/how-we-work" },
  { label: "About", href: "/about" },
  { label: "Offices", href: "/about/offices" },
  { label: "Careers", href: "/careers" },
];

export const LEGAL_NAV = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "Security", href: "/security" },
  { label: "Confidentiality", href: "/confidentiality" },
  { label: "Accessibility", href: "/accessibility" },
] as const;

/** Suggested queries for the empty search state. */
export const POPULAR_SEARCHES = [
  "Architecture Sprint",
  "AI automation",
  "Staff augmentation",
  "Performance",
  "Logistics",
];

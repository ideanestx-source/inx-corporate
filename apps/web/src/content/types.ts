/**
 * Typed content model (BRIEF.md D30). Content lives in plain TypeScript modules under src/content and joins
 * the config (src/config) by slug. This replaces the brief's MDX + Zod idea: the compiler checks every
 * field, and there is no runtime parser to ship.
 *
 * Headline strings may mark one emphasised phrase with *asterisks*; <Em> renders it as the serif
 * bold-italic <em> (one emphasis per heading).
 */

export type Point = { title: string; body: string };
export type Faq = { q: string; a: string };

/** One page per practice in config/practices.ts, at /services/[slug]. */
export type ServiceContent = {
  slug: string;
  /** The one target search keyword for the page (brief section 11). */
  keyword: string;
  /** Page title without the "| INX" suffix (the layout adds it). Aim for 60 characters or fewer. */
  metaTitle: string;
  /** 140 to 160 characters, includes the keyword once. */
  metaDescription: string;
  /** Hero h1: the practice name plus its outcome, one *emphasised* phrase. */
  headline: string;
  /** Hero lead, one or two sentences. */
  intro: string;
  /** "Problems we solve": four items. */
  problems: Point[];
  /** "What we deliver": four to six items. */
  deliverables: Point[];
  /** "How the engagement runs": four steps, in order. */
  engagement: Point[];
  /** Technology names, spelled exactly as in config/techstack.ts. May be empty for non-technical practices. */
  tech: string[];
  /** Case study slugs from content/caseStudies.ts that genuinely relate to this practice. May be empty. */
  caseStudies: string[];
  /** Four to six questions buyers ask. */
  faqs: Faq[];
};

export type UseCaseStatus =
  | "Client engineering"
  | "Client workstream"
  | "Internal product"
  | "Internal product initiative"
  | "Internal R&D"
  | "Discovery / proposal"
  | "Requirements workstream"
  | "Solution concept";

/** One page per industry in config/industries.ts, at /industries/[slug]. */
export type IndustryContent = {
  slug: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  /** "Typical challenges": four items. */
  challenges: Point[];
  /** "What INX builds": four to six items. */
  builds: Point[];
  /** Practice slugs most relevant to the industry (three or four). */
  practices: string[];
  /** Real case study slugs only. May be empty. */
  caseStudies: string[];
  /**
   * Project experience from Sai's "Industry Case Studies & Project Experience" portfolio (D51). Every entry
   * carries its evidence status; concepts and proposals are never presented as completed work. Up to three;
   * empty hides the section.
   */
  useCases: { title: string; status: UseCaseStatus; scope: string }[];
};

/** story-ink marks INX's own (internal) work. */
export type StoryTone = "story-cyan" | "story-blue" | "story-magenta" | "story-ink";

/**
 * Case studies: the four client engagements migrated from the live site (BRIEF.md section 8a), plus INX's
 * own engineering and products from Sai's portfolio documents (D52).
 */
export type CaseStudy = {
  slug: string;
  /** Absent for a client engagement. Internal work is always labelled, never shown as client work. */
  kind?: "Internal engineering" | "Internal product";
  /** Qualification printed under the outcomes, as worded in the portfolio document. */
  evidence?: string;
  title: string;
  /** Shorter search title when the title is over 65 characters; the page heading keeps the title. */
  metaTitle?: string;
  /** Short card title. */
  cardTitle: string;
  keyword: string;
  metaDescription: string;
  /** Display label, such as "Logistics" or "SaaS · FinTech". */
  industryLabel: string;
  /** Industry slugs from config/industries.ts. */
  industries: string[];
  /** Practice slugs from config/practices.ts. */
  practices: string[];
  /** Scale fact from the live page, such as "40+ locations". */
  scale: string;
  /** One-sentence summary for cards and the hero. */
  summary: string;
  tone: StoryTone;
  /** The headline figure on cards. Optional before/after bars: the number is the bar length in percent of the larger value. */
  headline: {
    figure: string;
    measure: string;
    before?: [string, number];
    after?: [string, number];
  };
  /** Paragraphs. */
  challenge: string[];
  /** Paragraphs. */
  approach: string[];
  /** Implementation details. */
  implementation: Point[];
  /** Only documented outcomes (BRIEF.md section 8a, or the portfolio documents for internal work). */
  outcomes: { value: string; label: string }[];
  /** Technology names as documented. May be empty when the stack is not confirmed. */
  technologies: string[];
};

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

/** Insights articles: four migrated from the live site, ten corporate articles (D55). All approved by Sai. */
export type Insight = {
  slug: string;
  /** The old slug on the live site, for the 301 map. Often the same as slug. */
  legacySlug: string;
  title: string;
  /** Shorter search title when the title is over 65 characters; the page heading keeps the title. */
  metaTitle?: string;
  description: string;
  keyword: string;
  category: "Architecture" | "Engineering" | "Delivery" | "Teams" | "Product" | "AI & Automation" | "Strategy" | "Security";
  /** ISO date, YYYY-MM-DD. */
  published: string;
  readMinutes: number;
  /** Practice slugs the article relates to. */
  practices: string[];
  body: Block[];
};

export type LegalSection = { heading: string; body: (string | string[])[] };

export type LegalDoc = {
  slug: "privacy" | "terms" | "cookies" | "security" | "confidentiality" | "accessibility";
  title: string;
  description: string;
  keyword: string;
  intro: string;
  sections: LegalSection[];
};

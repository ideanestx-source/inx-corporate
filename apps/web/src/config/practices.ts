/**
 * The 12 practices, in three groups of four (one screen, three columns).
 * The positioning/offerings mapping was rebuilt from a scrambled PDF table
 * and awaits Sai's confirmation (BRIEF.md D18).
 */
export const PRACTICE_GROUPS = [
  "Strategy and build",
  "Design, data and operations",
  "Teams and talent",
] as const;

export type Practice = {
  slug: string;
  name: string;
  group: (typeof PRACTICE_GROUPS)[number];
  outcome: string;
  offerings: string[];
};

export const PRACTICES: Practice[] = [
  {
    slug: "technology-consulting",
    name: "Technology Consulting",
    group: "Strategy and build",
    outcome: "Architecture and technical strategy before a line of code is written.",
    offerings: [
      "Architecture Sprint",
      "Technical due diligence",
      "Modernization roadmaps",
      "Build-versus-buy advice",
    ],
  },
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    group: "Strategy and build",
    outcome: "Web, mobile and SaaS products engineered for production.",
    offerings: ["Web platforms", "React Native, iOS and Android apps", "Multi-tenant SaaS", "APIs"],
  },
  {
    slug: "ai-intelligent-automation",
    name: "AI & Intelligent Automation",
    group: "Strategy and build",
    outcome: "AI systems built for production, with human review and audit trails.",
    offerings: [
      "LLM integration",
      "RAG pipelines",
      "Document intelligence",
      "Workflow automation",
      "AI agents",
    ],
  },
  {
    slug: "enterprise-applications",
    name: "Enterprise Applications",
    group: "Strategy and build",
    outcome: "CRM, ERP and business systems aligned to how you operate.",
    offerings: [
      "CRM and ERP implementation",
      "System integration",
      "Data migration",
      "P2P, O2C and R2R operations",
    ],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX & Product Design",
    group: "Design, data and operations",
    outcome: "Interfaces designed for real users and engineered for handoff.",
    offerings: ["Product discovery", "UX research", "Design systems", "Accessibility"],
  },
  {
    slug: "data-analytics",
    name: "Data & Analytics",
    group: "Design, data and operations",
    outcome: "Operational data turned into decision-ready insight.",
    offerings: ["Data pipelines", "Warehousing", "Dashboards", "Reporting"],
  },
  {
    slug: "quality-engineering",
    name: "Quality Engineering",
    group: "Design, data and operations",
    outcome: "Releases backed by measurable test evidence.",
    offerings: ["Test strategy", "Automation", "Performance testing", "Security testing"],
  },
  {
    slug: "managed-services",
    name: "Managed Services & Support",
    group: "Design, data and operations",
    outcome: "Production systems kept healthy and performant after launch.",
    offerings: ["Application support", "Maintenance", "Monitoring", "SLA-based retainers"],
  },
  {
    slug: "staff-augmentation",
    name: "Staff Augmentation",
    group: "Teams and talent",
    outcome: "Vetted engineers integrated into your team at short notice.",
    offerings: ["Individual specialists", "Team extension", "Contract-to-hire"],
  },
  {
    slug: "dedicated-teams",
    name: "Dedicated Teams",
    group: "Teams and talent",
    outcome: "A complete delivery team operating as an extension of yours.",
    offerings: ["Cross-functional pods", "Offshore development centre setup"],
  },
  {
    slug: "recruitment-talent-solutions",
    name: "Recruitment & Talent Solutions",
    group: "Teams and talent",
    outcome: "Technical hires sourced, screened and placed.",
    offerings: ["Permanent hiring", "Technical screening", "Leadership and niche-skill search"],
  },
  {
    slug: "training-technical-enablement",
    name: "Training & Technical Enablement",
    group: "Teams and talent",
    outcome: "Teams upskilled on the technologies they operate.",
    offerings: ["Corporate technical training", "Platform training", "Internships", "Hackathons"],
  },
];

/**
 * Roles available through staff augmentation (BRIEF.md section 7). The grid on /services/staff-augmentation
 * and the "Hire engineers" form's role list both read from here. `icon` is a file in public/assets/icons/tech.
 * Tool icons identify the technology only; they never imply a vendor relationship (D13).
 */
export type Role = { name: string; icon?: string; note: string };
export type RoleGroup = { group: string; roles: Role[] };

export const ROLE_GROUPS: RoleGroup[] = [
  {
    group: "Web and backend",
    roles: [
      { name: "React developer", icon: "react", note: "Web applications and design-system work" },
      { name: "Node.js developer", icon: "nodejs", note: "APIs, services and integrations" },
      { name: "Java developer", icon: "java", note: "Enterprise services and Spring applications" },
      { name: "Python developer", icon: "python", note: "Back-end services, data and AI tooling" },
      { name: ".NET developer", icon: "dotnet", note: "C# services, APIs and Azure workloads" },
    ],
  },
  {
    group: "Mobile",
    roles: [
      { name: "React Native developer", icon: "react", note: "Cross-platform iOS and Android apps" },
      { name: "iOS developer", icon: "swift", note: "Swift and SwiftUI applications" },
      { name: "Android developer", icon: "kotlin", note: "Kotlin and Jetpack Compose applications" },
    ],
  },
  {
    group: "Platform, quality and data",
    roles: [
      { name: "DevOps engineer", icon: "aws", note: "CI/CD, infrastructure as code, observability" },
      { name: "QA automation engineer", note: "Test strategy, automation suites, performance tests" },
      { name: "Data engineer", icon: "postgres", note: "Pipelines, warehousing and reporting" },
      { name: "AI/ML engineer", icon: "openai", note: "LLM integration, RAG and evaluation" },
      { name: "UI/UX designer", note: "Product discovery, interface design, design systems" },
    ],
  },
  {
    group: "Enterprise platforms",
    roles: [
      { name: "SAP consultant", icon: "sap", note: "Functional and technical" },
      { name: "Salesforce developer or admin", icon: "salesforce", note: "Configuration, Apex, integrations" },
      { name: "ServiceNow developer or admin", icon: "servicenow", note: "ITSM workflows and service desk" },
      { name: "Dynamics 365 consultant", icon: "dynamics365", note: "Finance, operations and CRM modules" },
    ],
  },
  {
    group: "Games and 3D",
    roles: [
      { name: "3D artist", note: "Modelling, texturing and animation" },
      { name: "Game developer", note: "Gameplay, tools and back-end services" },
    ],
  },
];

export const ROLE_NAMES = ROLE_GROUPS.flatMap((g) => g.roles.map((r) => r.name));

/**
 * Open positions at INX itself, for /careers and /careers/[slug] (docs/reference-notes.md section 3.9).
 * EMPTY BY DESIGN: no roles are listed until Sai supplies real openings, so nothing is invented and no
 * JobPosting structured data is emitted. Each real opening added here gets a detail page, a filterable row
 * on /careers and JobPosting JSON-LD automatically.
 */
export type Opening = {
  slug: string;
  title: string;
  team: "Engineering" | "Design" | "Consulting" | "Quality" | "Operations";
  location: "Chennai" | "Avadi" | "Remote (India)" | "Hybrid (Chennai)";
  type: "Full-time" | "Contract" | "Internship";
  experience: string;
  summary: string;
  sections: { heading: string; items: string[] }[];
  /** ISO date, YYYY-MM-DD. */
  posted: string;
  /** ISO date; omit when open until filled. */
  validThrough?: string;
};

export const OPEN_ROLES: Opening[] = [];

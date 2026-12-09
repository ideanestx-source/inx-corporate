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
 * Text from "IDEANEST X Careers & Role Profiles", supplied by Sai on 2026-12-09 (D54). Each opening gets a
 * detail page, a filterable row on /careers and JobPosting JSON-LD automatically.
 */
export type Opening = {
  slug: string;
  title: string;
  team: "Business Development" | "Sales & Revenue" | "Presales & Solution Consulting" | "Human Resources";
  location: "Chennai (on-site)";
  type: "Full-time" | "Contract" | "Internship";
  experience: string;
  summary: string;
  sections: { heading: string; items: string[] }[];
  /** ISO date, YYYY-MM-DD. */
  posted: string;
  /** ISO date; omit when open until filled. */
  validThrough?: string;
};

const BASE = { location: "Chennai (on-site)", type: "Full-time", experience: "0–2 years", posted: "2026-12-09" } as const;

export const OPEN_ROLES: Opening[] = [
  {
    ...BASE,
    slug: "business-development-executive",
    title: "Business Development Executive",
    team: "Business Development",
    summary:
      "The Business Development Executive is responsible for identifying and qualifying prospective business opportunities, developing client relationships, and supporting market expansion initiatives. The role focuses on structured prospect research, outbound engagement, opportunity qualification, and coordination of qualified opportunities with the Sales and Presales functions.",
    sections: [
      {
        heading: "Key responsibilities",
        items: [
          "Conduct market, sector, and account research to identify prospective clients and strategic opportunities.",
          "Build and maintain a qualified prospect pipeline through professional networks, business databases, LinkedIn, email outreach, and other relevant channels.",
          "Initiate and manage structured prospect engagement to understand business context, needs, and potential areas of collaboration.",
          "Qualify leads against defined business criteria, document relevant intelligence, and coordinate qualified opportunities with Sales and Presales stakeholders.",
          "Arrange discovery meetings and maintain timely, professional follow-up with prospective clients.",
          "Maintain accurate prospect, activity, and pipeline information within the designated CRM or business tracking systems.",
          "Contribute to market mapping, partnership development, and business expansion initiatives across domestic and international markets.",
        ],
      },
      {
        heading: "Qualifications and requirements",
        items: [
          "Bachelor’s degree in Business Administration, Marketing, Commerce, Communications, or a related discipline preferred.",
          "Strong written and verbal communication, research, and interpersonal skills.",
          "Working understanding of B2B business development, lead generation, and professional client engagement.",
          "Ability to understand technology services and digital solutions, including websites, software applications, SaaS, mobile applications, and AI-enabled solutions.",
          "Familiarity with LinkedIn, CRM platforms, email outreach, and business research tools is an advantage.",
          "Demonstrated ownership, organization, resilience, and a structured approach to follow-up and target execution.",
        ],
      },
    ],
  },
  {
    ...BASE,
    slug: "sales-executive",
    title: "Sales Executive",
    team: "Sales & Revenue",
    summary:
      "The Sales Executive is responsible for managing qualified opportunities through the commercial sales cycle, from initial client engagement and needs assessment to proposal coordination, negotiation, and closure. The role works in close alignment with Business Development and Presales to convert business opportunities into commercial engagements and support sustainable revenue growth.",
    sections: [
      {
        heading: "Key responsibilities",
        items: [
          "Engage qualified prospects to understand business priorities, requirements, decision criteria, and purchasing timelines.",
          "Present the company’s service portfolio and solution capabilities in a manner aligned with client objectives and business outcomes.",
          "Manage sales conversations, stakeholder communication, follow-up schedules, and opportunity progression.",
          "Coordinate with Presales and delivery stakeholders to develop proposals, statements of work, quotations, and commercial submissions.",
          "Lead commercial discussions, manage objections, and support negotiations within approved pricing and contractual parameters.",
          "Maintain accurate opportunity stages, forecasts, client interactions, and next steps within the CRM or designated sales systems.",
          "Drive opportunities towards closure while ensuring a professional client experience and clear transition to delivery teams.",
          "Identify account development, repeat business, and cross-selling opportunities where appropriate.",
        ],
      },
      {
        heading: "Qualifications and requirements",
        items: [
          "Bachelor’s degree in Business, Marketing, Commerce, Management, or a related discipline preferred.",
          "Strong consultative selling, presentation, negotiation, and relationship-management capabilities.",
          "Understanding of B2B sales processes, pipeline management, and commercial proposal workflows.",
          "Ability to communicate the business value of technology services and digital product development.",
          "Confidence in engaging business stakeholders and coordinating multi-party discussions.",
          "Working knowledge of CRM systems, sales reporting, and productivity tools is an advantage.",
          "A performance-oriented mindset supported by professionalism, accountability, and disciplined execution.",
        ],
      },
    ],
  },
  {
    ...BASE,
    slug: "presales-executive",
    title: "Presales Executive / Solution Consulting Associate",
    team: "Presales & Solution Consulting",
    summary:
      "The Presales Executive supports the translation of business requirements into well-defined solution approaches and commercially aligned proposals. Acting as a coordination point between prospective clients, Sales, and technical stakeholders, the role contributes to discovery, requirement documentation, solution articulation, scope definition, and proposal development.",
    sections: [
      {
        heading: "Key responsibilities",
        items: [
          "Participate in client discovery and requirement-gathering discussions to understand business objectives, functional expectations, and constraints.",
          "Translate client inputs into structured requirement summaries, solution briefs, and preliminary scope documentation.",
          "Coordinate with engineering and delivery stakeholders to assess feasibility, dependencies, assumptions, and potential solution approaches.",
          "Support the preparation of technical and commercial proposals, presentations, statements of work, and responses to RFPs and RFQs.",
          "Assist in documenting proposed functionality, deliverables, implementation phases, technology considerations, and acceptance expectations.",
          "Coordinate preliminary effort, timeline, and resource estimates with authorized technical stakeholders; ensure estimates are validated before external communication.",
          "Present solution approaches in client discussions and address clarification requests in coordination with relevant subject-matter experts.",
          "Maintain proposal documentation, version control, and handover information for opportunities progressing to delivery.",
        ],
      },
      {
        heading: "Qualifications and requirements",
        items: [
          "Bachelor’s degree in Computer Science, Information Technology, Engineering, Business Information Systems, or a related discipline preferred.",
          "Foundational understanding of software development concepts and digital solutions, including web applications, mobile applications, SaaS, integrations, and AI-enabled systems.",
          "Strong analytical thinking, requirement documentation, and business communication skills.",
          "Ability to structure information, prepare professional presentations, and communicate solution concepts clearly.",
          "Understanding of software delivery lifecycles, project scoping, and estimation principles is preferred.",
          "Familiarity with proposal preparation, RFP/RFQ responses, and documentation tools is an advantage.",
          "Collaborative approach with the ability to coordinate effectively across commercial and technical teams.",
        ],
      },
    ],
  },
  {
    ...BASE,
    slug: "hr-talent-acquisition-executive",
    title: "HR & Talent Acquisition Executive",
    team: "Human Resources",
    summary:
      "The HR & Talent Acquisition Executive supports workforce planning and the effective execution of recruitment and human resource operations. The role is responsible for coordinating the talent acquisition lifecycle, maintaining employee records, facilitating onboarding, and supporting consistent people operations in alignment with company policies and applicable requirements.",
    sections: [
      {
        heading: "Key responsibilities",
        items: [
          "Coordinate end-to-end recruitment activities in consultation with hiring managers and department leads.",
          "Develop candidate pipelines through job portals, professional networks, referrals, campus channels, and other relevant sourcing methods.",
          "Review applications, conduct initial screening, coordinate interview schedules, and maintain timely candidate communication.",
          "Manage candidate documentation, selection coordination, offer administration, and pre-joining follow-up.",
          "Facilitate employee onboarding, induction, joining formalities, and maintenance of personnel records.",
          "Maintain HR databases, attendance information, leave records, and other employee documentation with appropriate confidentiality.",
          "Support employee engagement, internal communication, performance-cycle coordination, and routine HR operations.",
          "Assist in maintaining HR policies, process documentation, and statutory or compliance-related records in coordination with the appropriate advisors.",
          "Provide periodic recruitment and HR operations updates to management.",
        ],
      },
      {
        heading: "Qualifications and requirements",
        items: [
          "Bachelor’s degree in Human Resources, Business Administration, Psychology, or a related discipline preferred.",
          "Strong interpersonal communication, coordination, and organizational skills.",
          "Foundational understanding of recruitment, candidate assessment, onboarding, and employee lifecycle processes.",
          "Familiarity with job portals, professional networking platforms, spreadsheets, and HR information systems is an advantage.",
          "Ability to maintain accurate records and handle confidential information with discretion.",
          "Strong attention to detail, service orientation, and the ability to manage multiple priorities.",
          "Awareness of applicable employment documentation and HR compliance practices is preferred.",
        ],
      },
    ],
  },
];

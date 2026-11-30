import type { CaseStudy } from "./types";

/**
 * The four documented case studies, migrated from the live site (read 2026-11-30) and rewritten.
 * Outcomes are limited to those recorded in BRIEF.md section 8a. Client names are withheld by agreement.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "dispatch-tracking-platform",
    title: "Dispatch and Tracking Platform for a Last-Mile Logistics Operator",
    cardTitle: "Dispatch and tracking for a last-mile operator",
    keyword: "dispatch software case study",
    metaDescription:
      "Dispatch software case study: a driver app, dispatch command centre and live tracking that lifted SLA compliance from 78% to 94% for a last-mile operator.",
    industryLabel: "Logistics",
    industries: ["logistics"],
    practices: ["custom-software-development", "data-analytics"],
    scale: "200+ drivers",
    summary:
      "A driver app, an operations command centre and a customer tracking page replaced chat groups, spreadsheets and an end-of-life dispatch system, run in parallel until a clean cutover.",
    tone: "story-cyan",
    headline: {
      figure: "94%",
      measure: "SLA compliance within 90 days of cutover",
      before: ["78%", 78],
      after: ["94%", 94],
    },
    challenge: [
      "A regional last-mile operator ran more than 200 drivers across several urban zones. Day-to-day coordination depended on messaging groups, manual spreadsheets and a legacy dispatch system that gave dispatchers no live view of where drivers were.",
      "Routes were assigned by hand and in reaction to events, so vehicles ran below their capacity and customer SLA compliance sat at 78%, short of the thresholds written into contracts with key accounts.",
      "The vendor of the legacy system had stopped active development, which put a firm deadline on the move to a replacement and ruled out a slow, open-ended migration.",
    ],
    approach: [
      "INX structured the work as three parallel workstreams sharing one backend: a mobile application for drivers, a command centre for the dispatch team, and a tracking interface for end customers.",
      "Rather than a hard switchover, the new platform ran alongside the legacy system through a defined parallel-operation phase. Dispatchers validated the new workflows on live volume before the old system was retired, which kept service continuity under the vendor deadline.",
      "Route optimisation was built in-house as a constraint-based engine that weighs delivery windows, vehicle capacity and zone density. Owning the engine kept its rules inspectable and adjustable, instead of depending on an external black-box service.",
    ],
    implementation: [
      {
        title: "Offline-tolerant driver application",
        body: "A React Native app keeps local state when connectivity drops and synchronises with the backend over WebSocket as soon as the connection returns, so no delivery event is lost in a dead zone.",
      },
      {
        title: "Real-time location in the command centre",
        body: "Driver positions are broadcast and aggregated in the dispatch dashboard, giving the operations team a single live picture of the fleet for the first time.",
      },
      {
        title: "Constraint-based route optimisation",
        body: "The optimisation engine runs as a background job triggered by new delivery assignments, recalculating routes against time windows, capacity and zone density without blocking dispatch.",
      },
      {
        title: "Customer tracking page",
        body: "Customers see an estimated arrival window derived from the driver’s live position and historical delivery patterns for the zone.",
      },
      {
        title: "Event-driven notifications",
        body: "SMS updates go out at dispatch, en route and on delivery, triggered by the same events that drive the dashboard, so customer messaging and operational state never diverge.",
      },
    ],
    outcomes: [
      { value: "+23%", label: "Vehicle utilisation within 60 days" },
      { value: "78% → 94%", label: "SLA compliance within 90 days" },
      { value: "About −40%", label: "Dispatch coordination time" },
      { value: "On schedule", label: "Legacy system decommissioned" },
    ],
    technologies: ["React Native", "Next.js", "Node.js", "PostgreSQL", "WebSocket"],
  },
  {
    slug: "compliance-saas-performance-remediation",
    title: "Performance and Architecture Remediation for a Compliance SaaS Platform",
    cardTitle: "Performance remediation for a compliance SaaS",
    keyword: "SaaS performance optimisation case study",
    metaDescription:
      "SaaS performance optimisation case study: targeted remediation cut p95 API latency from 1.8 s to 240 ms and moved tenant isolation into the database.",
    industryLabel: "SaaS · FinTech",
    industries: ["saas", "fintech"],
    practices: ["technology-consulting", "custom-software-development", "quality-engineering"],
    scale: "Multi-tenant compliance platform",
    summary:
      "A structured architecture review found three intervention points that restored performance, enforced tenant isolation in the database and shortened the release cycle, without a rewrite.",
    tone: "story-blue",
    headline: {
      figure: "240 ms",
      measure: "p95 API response time",
      before: ["1.8 s", 100],
      after: ["240 ms", 13],
    },
    challenge: [
      "A B2B compliance SaaS company serving mid-market financial services firms had outgrown the design of its original monolith. Under concurrent load, p95 API response times regularly passed 1.8 seconds, with reporting queries competing directly against transactional traffic.",
      "Tenant separation depended on application-layer convention rather than database constraints. Every query had to remember to filter correctly, which left a latent data-isolation risk in a product whose customers are regulated.",
      "Accumulated frontend debt meant new features needed a six-week release cycle, too slow for a product that has to keep pace with changing regulation.",
    ],
    approach: [
      "INX began with a structured architecture review and proposed nothing until it was complete. The review traced latency, isolation and delivery problems to their sources and ranked the options by impact against risk.",
      "It identified three high-impact intervention points in place of a full rewrite: separating the read and write paths for high-traffic reporting, enforcing tenant isolation at the database layer, and replacing the legacy frontend rendering layer with a component-based architecture.",
      "The monolith stayed in service throughout. Each change shipped incrementally against a written specification, so the client could verify every step in production before the next began.",
    ],
    implementation: [
      {
        title: "CQRS for the reporting subsystem",
        body: "Read models were separated from the transactional store, so dashboards and exports no longer contend with writes on the same path.",
      },
      {
        title: "Read replicas with query-optimised projections",
        body: "Dashboard and export workloads moved to replicas holding projections shaped for the queries they serve, taking reporting load off the primary database.",
      },
      {
        title: "Tenant isolation through row-level security",
        body: "PostgreSQL row-level security policies now enforce tenant boundaries in the database itself, so isolation no longer depends on every query being written correctly.",
      },
      {
        title: "Progressive React component library",
        body: "A component library was built alongside the legacy interface and replaced it page by page, avoiding a big-bang frontend cutover.",
      },
      {
        title: "Redis caching layer",
        body: "Session state and frequently read reference data are served from Redis, removing repeated round trips to the database on hot paths.",
      },
    ],
    outcomes: [
      { value: "1.8 s → 240 ms", label: "p95 API response time" },
      { value: "6 → 2 weeks", label: "Release cycle after the frontend restructure" },
      { value: "No findings", label: "On data isolation in a later security audit" },
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "Redis", "CQRS", "Row-Level Security"],
  },
  {
    slug: "document-intelligence-pipeline",
    title: "Document Intelligence Pipeline for a Professional Services Firm",
    cardTitle: "Document intelligence for a professional services firm",
    keyword: "document intelligence case study",
    metaDescription:
      "Document intelligence case study: an auditable AI pipeline cut document classification from 8 minutes to under 45 seconds for a professional services firm.",
    industryLabel: "Professional services",
    industries: ["professional-services"],
    practices: ["ai-intelligent-automation", "data-analytics"],
    scale: "2,000+ documents a week",
    summary:
      "Automated classification, structured extraction and a human-in-the-loop review queue, with every automated decision logged for audit, took routine document work off senior reviewers.",
    tone: "story-magenta",
    headline: {
      figure: "< 45 s",
      measure: "to classify a document",
      before: ["8 min", 100],
      after: ["< 45 s", 9],
    },
    challenge: [
      "A mid-sized professional services firm handled more than 2,000 structured documents a week through a largely manual review process.",
      "Senior staff spent a large share of their time on classification and first-pass extraction, work that did not call for expert judgement. The bottleneck could not be solved by hiring alone.",
      "Any automation had to meet a strict constraint: the firm is required to audit every document-processing decision in full, so an opaque model was not an option.",
    ],
    approach: [
      "INX divided the problem into three stages: automated classification with confidence scoring, structured data extraction, and a human-in-the-loop review interface that surfaces only low-confidence items and items flagged for senior review.",
      "Auditability was designed in from the first stage. Every automated decision is recorded with its model input, its output and its confidence score, so any result can be traced and explained after the fact.",
      "The review interface was modelled on how senior reviewers reason about a document, not on the visual layout of the source files, so their time goes to judgement rather than navigation.",
    ],
    implementation: [
      {
        title: "Document ingestion service",
        body: "PDF, Word and structured data inputs are normalised into one consistent format before any model sees them.",
      },
      {
        title: "Confidence-routed classification",
        body: "A classification model with defined confidence thresholds routes each document to the automated path or to a human queue.",
      },
      {
        title: "LLM-based structured extraction",
        body: "An extraction layer produces structured output that is validated against a field registry before it is accepted.",
      },
      {
        title: "Human review queue",
        body: "A PostgreSQL-backed queue handles assignment, escalation and approval workflows for the items that need a reviewer.",
      },
      {
        title: "Immutable audit log",
        body: "Decisions are written to an append-only log with cryptographic chaining, giving the firm a tamper-evident record for regulators.",
      },
      {
        title: "Independently scaled inference",
        body: "Inference runs as a stateless containerised service that scales separately from the application tier.",
      },
    ],
    outcomes: [
      { value: "8 min → < 45 s", label: "Average classification time per document" },
      { value: "About 40 → 110", label: "Documents per senior reviewer per day" },
      { value: "No findings", label: "In a regulatory audit six months after deployment" },
    ],
    technologies: ["Python", "OpenAI API", "Next.js", "PostgreSQL", "Docker"],
  },
  {
    slug: "multi-location-platform-consolidation",
    title: "Platform Consolidation for a Multi-Location F&B Group",
    cardTitle: "Platform consolidation for a multi-location F&B group",
    keyword: "restaurant platform consolidation case study",
    metaDescription:
      "Restaurant platform consolidation case study: one event-driven, multi-tenant platform cut new-location onboarding from 3 weeks to 4 days for a 40+ site group.",
    industryLabel: "Hospitality · F&B",
    industries: ["hospitality"],
    practices: ["custom-software-development", "enterprise-applications"],
    scale: "40+ locations",
    summary:
      "Separate POS systems, online ordering and spreadsheet reporting were consolidated onto one event-driven, multi-tenant platform, turning new-location onboarding into configuration.",
    tone: "story-blue",
    headline: {
      figure: "4 days",
      measure: "to onboard a new location",
      before: ["3 weeks", 100],
      after: ["4 days", 19],
    },
    challenge: [
      "A regional food and beverage group with more than 40 locations ran several separate POS systems and a disconnected online ordering tool, with no unified view of inventory, staffing or revenue.",
      "Management decisions relied on spreadsheet data that was already a day old by the time it was read.",
      "Every new location required weeks of manual setup and produced data that did not match the rest of the estate, which made growth itself a source of operational drag.",
    ],
    approach: [
      "INX designed a unified platform around a central event-driven data layer connecting POS integrations, kitchen display systems, inventory management and a customer-facing ordering interface.",
      "The platform is multi-tenant by design: each location is isolated and can operate independently, while feeding one central operations dashboard for the group.",
      "Onboarding a location was redesigned as a configuration workflow rather than an engineering task, so opening a new site no longer depends on the development team.",
    ],
    implementation: [
      {
        title: "Event-driven backend with an append-only ledger",
        body: "Transactions are recorded in an append-only ledger, preserving their integrity and giving every downstream view the same source of truth.",
      },
      {
        title: "Multi-tenant schema with row-level security",
        body: "A PostgreSQL schema with row-level security enforces location isolation at the database level.",
      },
      {
        title: "Real-time inventory synchronisation",
        body: "WebSocket connections to the kitchen display systems keep inventory current as orders are prepared.",
      },
      {
        title: "Consolidated management dashboard",
        body: "A React dashboard offers location switching and group-wide reporting from one interface.",
      },
      {
        title: "Marketplace payment flows",
        body: "Stripe Connect handles payments between the group entity and individual locations.",
      },
    ],
    outcomes: [
      { value: "3 weeks → 4 days", label: "New-location onboarding" },
      { value: "About −60%", label: "Inventory reporting overhead" },
      { value: "8 openings", label: "New locations launched without engineering work" },
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Stripe Connect", "WebSocket", "React"],
  },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);

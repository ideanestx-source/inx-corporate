import type { IndustryContent } from "./types";

/**
 * Industry pages, joined to config/industries.ts by slug and kept in the same order.
 * Use cases are Sai's portfolio entries (D51), each with its evidence status.
 */
export const INDUSTRY_CONTENT: IndustryContent[] = [
  {
    slug: "saas",
    keyword: "SaaS development company",
    metaTitle: "SaaS Development for Multi-Tenant Platforms",
    metaDescription:
      "INX is a SaaS development company building multi-tenant platforms, subscription billing and tenant isolation, with performance work that holds as usage grows.",
    headline: "SaaS platforms engineered to *stay fast as they grow*",
    intro:
      "INX designs and builds multi-tenant SaaS products, from tenant isolation and billing to the performance work that keeps response times flat as accounts and data accumulate.",
    challenges: [
      {
        title: "Tenant isolation that holds under audit",
        body: "Every query, cache key, file and background job must be scoped to a tenant. Isolation left to application code alone tends to fail quietly, and it surfaces in a customer’s security review.",
      },
      {
        title: "Performance that degrades with growth",
        body: "Schemas and queries designed for the first customers slow down as data volume and concurrency rise. Latency creeps upward until it becomes a churn and sales problem.",
      },
      {
        title: "Billing, plans and entitlements",
        body: "Pricing changes, trials, usage metering and plan limits have to be enforced consistently across the product, the billing provider and the support team’s view of each account.",
      },
      {
        title: "Shipping often without regressions",
        body: "A shared codebase serving every tenant raises the cost of a bad release. Slow, manual release cycles and thin test coverage hold the roadmap back.",
      },
    ],
    builds: [
      {
        title: "Multi-tenant platform architecture",
        body: "Tenant models, data partitioning and row-level security designed in from the first migration, with isolation enforced in the database as well as the application.",
      },
      {
        title: "Performance and architecture remediation",
        body: "Profiling, query and index work, caching and read/write separation for platforms that have outgrown their original design, delivered without a rewrite.",
      },
      {
        title: "Subscription billing and entitlements",
        body: "Plans, trials, metering and invoicing integrated with a billing provider, with entitlements checked in one place rather than scattered through the code.",
      },
      {
        title: "Tenant and operator consoles",
        body: "Self-service administration for customers, and internal tools for support and operations teams to manage accounts, impersonate safely and trace issues.",
      },
      {
        title: "Public APIs and integrations",
        body: "Versioned, documented APIs and webhooks with rate limiting and per-tenant credentials, so customers can build on the platform.",
      },
      {
        title: "Release pipelines and observability",
        body: "Automated test suites, continuous delivery and per-tenant monitoring that shorten release cycles and make production behaviour visible.",
      },
    ],
    practices: [
      "custom-software-development",
      "technology-consulting",
      "quality-engineering",
      "managed-services",
    ],
    caseStudies: ["compliance-saas-performance-remediation"],
    useCases: [
      {
        title: "B2B compliance SaaS platform remediation",
        status: "Client engineering",
        scope:
          "Performance and architecture remediation for a B2B compliance software platform, focused on system structure, maintainability and operational performance.",
      },
      {
        title: "INX Growth OS",
        status: "Internal product",
        scope:
          "An integrated internal platform that consolidates operational workflows, growth management, business intelligence and automation into one workspace.",
      },
      {
        title: "INX ONE business operations SaaS",
        status: "Internal product initiative",
        scope:
          "Productising an integrated business operations (ERP) platform as a subscription offering, with a defined commercial and payment model. No production deployment or customer adoption is claimed.",
      },
    ],
  },
  {
    slug: "logistics",
    keyword: "logistics software development",
    metaTitle: "Logistics Software Development for Fleets",
    metaDescription:
      "Logistics software development by INX: dispatch, live tracking, route planning and driver apps for fleets, warehouses and last-mile operators, built for scale.",
    headline: "Logistics software for operations that *run on time*",
    intro:
      "INX builds dispatch, tracking and route planning systems for fleets, warehouses and last-mile operators, designed around the real conditions drivers and dispatchers work in.",
    challenges: [
      {
        title: "Real-time visibility across the fleet",
        body: "Dispatchers need live positions, job status and exceptions in one view. Location data arrives at high frequency, out of order and from devices with unreliable connectivity.",
      },
      {
        title: "Dispatch decisions under time pressure",
        body: "Assigning jobs by phone and spreadsheet does not scale. Allocation has to account for capacity, time windows, driver hours and service levels at once.",
      },
      {
        title: "Drivers working offline",
        body: "Driver apps must capture proof of delivery, scans and status changes without signal, then reconcile cleanly when the device reconnects.",
      },
      {
        title: "Integration with shippers and legacy systems",
        body: "Orders arrive from customer portals, marketplaces and older dispatch or warehouse systems, each with its own formats, and the legacy platform often has to keep running during migration.",
      },
    ],
    builds: [
      {
        title: "Dispatch and job allocation platforms",
        body: "Web consoles for dispatchers with job queues, assignment rules and exception handling, built on an event model that keeps every screen consistent.",
      },
      {
        title: "Live tracking and customer notifications",
        body: "Streaming location pipelines over WebSocket, live maps, estimated arrival times and status updates sent to recipients at each stage.",
      },
      {
        title: "Driver mobile apps",
        body: "Cross-platform apps with offline-first job lists, navigation hand-off, barcode scanning, photo and signature proof of delivery.",
      },
      {
        title: "Route planning and optimisation",
        body: "Route construction against time windows, vehicle capacity and driver shifts, with planners able to review and adjust before routes go out.",
      },
      {
        title: "Operations dashboards and SLA reporting",
        body: "Utilisation, on-time performance and exception reporting drawn from the operational data, for daily management and customer reviews.",
      },
    ],
    practices: [
      "custom-software-development",
      "data-analytics",
      "technology-consulting",
      "managed-services",
    ],
    caseStudies: ["dispatch-tracking-platform"],
    useCases: [
      {
        title: "Last-mile dispatch and tracking platform",
        status: "Client engineering",
        scope:
          "An enterprise platform supporting dispatch and tracking workflows, real-time visibility and coordination across last-mile logistics operations.",
      },
      {
        title: "Voice-based inventory capture",
        status: "Discovery / proposal",
        scope:
          "Exploring a workflow that converts spoken inventory descriptions into structured records, with item identification and spreadsheet output. At discovery stage; not deployed.",
      },
      {
        title: "Inventory and asset data structuring",
        status: "Requirements workstream",
        scope:
          "Defining a consistent data model for item descriptions, quantities, departments, locations and dimensions, with validation rules and integration-ready exports. Part of the same discovery.",
      },
    ],
  },
  {
    slug: "retail-ecommerce",
    keyword: "ecommerce software development",
    metaTitle: "eCommerce Software Development and Order Systems",
    metaDescription:
      "INX provides ecommerce software development for storefronts, order management and inventory systems that stay consistent across web, marketplace and store.",
    headline: "Commerce systems that keep *every channel in step*",
    intro:
      "INX builds storefronts, order management and inventory systems for retailers that sell across their own site, marketplaces and physical stores, with one consistent view of stock and orders.",
    challenges: [
      {
        title: "Inventory accuracy across channels",
        body: "Stock is sold on the website, marketplaces and in store at the same time. Delayed or conflicting updates lead to overselling, cancellations and lost trust.",
      },
      {
        title: "Order flows that span many systems",
        body: "An order touches payments, fulfilment, carriers, returns and accounting. Each hand-off is a point where status can drift or an order can stall unnoticed.",
      },
      {
        title: "Traffic peaks and page speed",
        body: "Sales events and campaigns concentrate load into short windows. Slow pages and checkout failures at those moments cost the most.",
      },
      {
        title: "Catalogue and pricing complexity",
        body: "Variants, bundles, regional pricing and promotions have to be managed once and published correctly to every channel.",
      },
    ],
    builds: [
      {
        title: "Headless storefronts",
        body: "Fast, search-friendly storefronts on a modern web framework, decoupled from the commerce back end so content and checkout can change independently.",
      },
      {
        title: "Order management systems",
        body: "A single order record across channels, with orchestration for payment, allocation, fulfilment, returns and refunds, and a clear audit of every state change.",
      },
      {
        title: "Inventory synchronisation",
        body: "Event-driven stock updates between warehouses, stores and sales channels, with reservation logic that prevents overselling during peaks.",
      },
      {
        title: "Marketplace and ERP integrations",
        body: "Connectors that publish catalogue and pricing to marketplaces and keep orders, stock and financials aligned with the ERP.",
      },
      {
        title: "Commerce analytics",
        body: "Sales, margin, stock-cover and fulfilment reporting built on a clean data model rather than exports stitched together by hand.",
      },
    ],
    practices: [
      "custom-software-development",
      "enterprise-applications",
      "data-analytics",
      "ui-ux-design",
    ],
    caseStudies: [],
    useCases: [],
  },
  {
    slug: "hospitality",
    keyword: "restaurant management software development",
    metaTitle: "Restaurant and Hospitality Software Development",
    metaDescription:
      "INX offers restaurant management software development: ordering, kitchen and multi-location operations platforms that give one view of every site and brand.",
    headline: "Hospitality platforms with *one view of every site*",
    intro:
      "INX builds ordering, kitchen and multi-location operations platforms for restaurant and food and beverage groups, so each new site runs on the same system from its first day.",
    challenges: [
      {
        title: "Fragmented systems across locations",
        body: "Sites often run different point-of-sale, ordering and inventory tools. Head office then reconciles menus, prices and reports by hand.",
      },
      {
        title: "Onboarding new sites quickly",
        body: "Opening a location should be configuration, not an engineering project. Menus, staff, payment accounts and integrations have to be set up from templates.",
      },
      {
        title: "Kitchen operations at peak service",
        body: "Orders from dine-in, delivery platforms and online channels converge on the same kitchen. Tickets must route correctly and status must be visible in real time.",
      },
      {
        title: "Inventory and cost control",
        body: "Stock, wastage and supplier orders vary by site. Without consolidated data, cost and margin reporting lags behind what happens on the floor.",
      },
    ],
    builds: [
      {
        title: "Multi-location operations platforms",
        body: "A single platform for menus, pricing, staff and site configuration, with group, brand and site levels of control.",
      },
      {
        title: "Online ordering and payments",
        body: "Ordering for web and mobile with split payments and payouts across locations, integrated with delivery aggregators.",
      },
      {
        title: "Kitchen display and order routing",
        body: "Real-time kitchen screens that route items to stations, track preparation status and keep front of house informed over WebSocket.",
      },
      {
        title: "Inventory and procurement",
        body: "Stock counts, recipe costing, wastage logging and supplier ordering per site, rolled up into group-level reporting.",
      },
      {
        title: "Group reporting",
        body: "Sales, labour and inventory dashboards that compare sites on one data model, without spreadsheet consolidation.",
      },
    ],
    practices: [
      "custom-software-development",
      "data-analytics",
      "ui-ux-design",
      "managed-services",
    ],
    caseStudies: ["multi-location-platform-consolidation"],
    useCases: [
      {
        title: "Multi-location F&B operations platform",
        status: "Client engineering",
        scope:
          "Disconnected point-of-sale systems and spreadsheet reporting consolidated into a unified, multi-tenant, event-driven operations platform supporting 40+ locations.",
      },
      {
        title: "Operational reporting and data consolidation",
        status: "Client workstream",
        scope:
          "A consolidated information layer that standardises location-level operational data for consistent management reporting. A workstream of the platform above.",
      },
      {
        title: "Location onboarding workflow",
        status: "Client workstream",
        scope:
          "A standardised onboarding workflow on the unified platform that reduced new-location onboarding from three weeks to four days. A workstream of the platform above.",
      },
    ],
  },
  {
    slug: "healthcare-technology",
    keyword: "healthcare software development company",
    metaTitle: "Healthcare Software Development for Regulated Data",
    metaDescription:
      "INX is a healthcare software development company building clinical and administrative systems around audit trails, consent, interoperability and regulated data.",
    headline: "Healthcare systems built around *audit trails and consent*",
    intro:
      "INX designs clinical and administrative software where every access to patient data is recorded, consent is enforced in the system, and records move between systems through open standards.",
    challenges: [
      {
        title: "Complete, tamper-evident audit trails",
        body: "Who viewed or changed a record, when and why must be answerable for every access. Audit has to be designed into the data layer, not added as application logging later.",
      },
      {
        title: "Consent and access control",
        body: "Patient consent, role-based access and break-glass scenarios vary by data type and purpose. Rules must be enforced consistently across every screen, API and export.",
      },
      {
        title: "Interoperability with existing systems",
        body: "Hospital, laboratory and practice systems exchange data in formats such as HL7 and FHIR, with local variations. Integrations must map, validate and reconcile records reliably.",
      },
      {
        title: "Regulated data handling",
        body: "Health data carries legal obligations on storage location, retention, encryption and breach handling. Architecture decisions must reflect them from the start.",
      },
    ],
    builds: [
      {
        title: "Clinical and administrative applications",
        body: "Patient records, scheduling, referrals and care workflows designed with clinicians and administrators, with clear roles and minimal data exposure per screen.",
      },
      {
        title: "Audit and access logging",
        body: "Append-only audit stores that capture reads as well as writes, with reporting that answers access questions quickly during a review.",
      },
      {
        title: "Consent management",
        body: "Consent captured, versioned and enforced at the data access layer, so withdrawal or scope changes take effect everywhere at once.",
      },
      {
        title: "Interoperability and integration services",
        body: "HL7 and FHIR-based interfaces, mapping and validation layers that exchange records with hospital, laboratory and third-party systems.",
      },
      {
        title: "Patient-facing portals and apps",
        body: "Appointment, results and communication portals with strong authentication and accessible design.",
      },
      {
        title: "Document processing with human review",
        body: "Extraction from referrals, reports and forms, with every automated result routed to a reviewer before it reaches the record.",
      },
    ],
    practices: [
      "custom-software-development",
      "ai-intelligent-automation",
      "technology-consulting",
      "quality-engineering",
    ],
    caseStudies: [],
    useCases: [
      {
        title: "Healthcare workflow automation",
        status: "Solution concept",
        scope:
          "Standardising information intake, task routing and operational coordination for administrative workflows, with human oversight retained. A capability concept, not a completed engagement.",
      },
      {
        title: "Healthcare information management application",
        status: "Solution concept",
        scope:
          "A modular application for structured non-clinical records, user administration, dashboards and operational workflows. A capability concept, not a live product.",
      },
    ],
  },
  {
    slug: "fintech",
    keyword: "fintech software development",
    metaTitle: "FinTech Software Development with Tenant Isolation",
    metaDescription:
      "INX delivers fintech software development for compliance workflows, payments and reporting, with tenant isolation, audit trails and reconciliation designed in.",
    headline: "FinTech platforms with *isolation and audit designed in*",
    intro:
      "INX builds compliance workflows, payment flows and financial reporting systems where tenant isolation, audit trails and reconciliation are part of the architecture rather than afterthoughts.",
    challenges: [
      {
        title: "Tenant and data isolation",
        body: "Financial and compliance data from one customer must never be visible to another. Isolation has to be enforced in the database and proven to auditors and customers’ security teams.",
      },
      {
        title: "Auditability of every action",
        body: "Regulators and internal compliance teams need a reliable record of who did what and when, including approvals, overrides and configuration changes.",
      },
      {
        title: "Reconciliation across ledgers and providers",
        body: "Balances in the platform, payment gateways, banks and accounting systems must agree. Mismatches have to be detected, explained and resolved with a trail.",
      },
      {
        title: "Regulatory obligations as design constraints",
        body: "Requirements such as RBI guidelines on data and payments, or PCI DSS for card data, shape where data is stored, how it is encrypted and which components may touch it.",
      },
    ],
    builds: [
      {
        title: "Compliance workflow platforms",
        body: "Case management, approvals, evidence collection and reporting workflows, with role-based access and a full history of each decision.",
      },
      {
        title: "Payment integrations",
        body: "Gateway and bank integrations with idempotent processing, retries, webhook handling and clear failure states.",
      },
      {
        title: "Ledgers and reconciliation services",
        body: "Double-entry ledgers and automated matching against provider and bank statements, with exception queues for operations teams.",
      },
      {
        title: "Multi-tenant isolation and security architecture",
        body: "Row-level security, per-tenant keys and access policies designed so isolation holds in the database as well as the application.",
      },
      {
        title: "Regulatory and management reporting",
        body: "Reporting pipelines that produce consistent figures from a single source of truth, with lineage back to the underlying transactions.",
      },
    ],
    practices: [
      "custom-software-development",
      "technology-consulting",
      "quality-engineering",
      "data-analytics",
    ],
    caseStudies: ["compliance-saas-performance-remediation"],
    useCases: [
      {
        title: "Compliance platform remediation",
        status: "Client engineering",
        scope:
          "Architecture and performance remediation for a B2B compliance software platform, improving system structure, maintainability and operational stability.",
      },
    ],
  },
  {
    slug: "professional-services",
    keyword: "document automation software development",
    metaTitle: "Document Automation for Professional Services",
    metaDescription:
      "INX provides document automation software development for professional services firms: classification, extraction and review workflows with full audit trails.",
    headline: "Document intelligence for teams that *answer to auditors*",
    intro:
      "INX builds document intelligence and workflow automation for legal, accounting, consulting and advisory firms, with human review and an audit trail on every automated step.",
    challenges: [
      {
        title: "Document volume and variety",
        body: "Contracts, filings, statements and correspondence arrive in many formats and layouts. Manual triage consumes skilled time that should go to client work.",
      },
      {
        title: "Accuracy where errors carry liability",
        body: "Automated classification and extraction must be reviewable. A wrong field in a contract or filing is a professional risk, not a minor defect.",
      },
      {
        title: "Audit and regulatory scrutiny",
        body: "Firms must show how each document was handled, by whom and with what system involvement, often months after the work was done.",
      },
      {
        title: "Confidentiality of client data",
        body: "Client documents demand strict access control, data residency choices and clear rules on how any AI service processes and retains content.",
      },
    ],
    builds: [
      {
        title: "Document classification and extraction pipelines",
        body: "LLM-based pipelines that classify incoming documents and extract structured fields, with confidence scores and validation rules.",
      },
      {
        title: "Human review workflows",
        body: "Reviewer queues that present extracted data beside the source, capture corrections and feed them back to improve the pipeline.",
      },
      {
        title: "Retrieval over firm knowledge",
        body: "RAG systems over precedents, policies and past work, with answers that cite their sources and respect matter-level permissions.",
      },
      {
        title: "Matter and engagement workflow automation",
        body: "Intake, conflict checks, approvals and hand-offs automated across the tools the firm already uses.",
      },
      {
        title: "Audit trails and access control",
        body: "A complete record of each document’s path through the system, including every automated decision and every human change.",
      },
    ],
    practices: [
      "ai-intelligent-automation",
      "custom-software-development",
      "enterprise-applications",
      "technology-consulting",
    ],
    caseStudies: ["document-intelligence-pipeline"],
    useCases: [
      {
        title: "AI document intelligence pipeline",
        status: "Client engineering",
        scope:
          "A document intelligence workflow for a professional services organisation, using large language models and retrieval-augmented generation to extract information and support process workflows.",
      },
      {
        title: "AI sales intelligence and lead qualification",
        status: "Internal product",
        scope:
          "An automated pipeline that collects business leads, scores prospects with AI, recommends relevant services and drafts outreach for business development.",
      },
      {
        title: "INX AIOS multi-agent architecture",
        status: "Internal R&D",
        scope:
          "A multi-agent automation architecture with supervisory, managerial and shared-worker roles, 22 roles in all. Defined as an architecture; production operation is not claimed.",
      },
    ],
  },
  {
    slug: "manufacturing",
    keyword: "manufacturing ERP implementation",
    metaTitle: "Manufacturing ERP Implementation and Maintenance Ops",
    metaDescription:
      "INX handles manufacturing ERP implementation, supply chain integration and maintenance operations, including work orders on Infor MP2, aligned to the plant.",
    headline: "Manufacturing systems aligned to *how the plant runs*",
    intro:
      "INX implements and integrates ERP, supply chain and maintenance systems for manufacturers, and runs maintenance operations and work orders on Infor MP2.",
    challenges: [
      {
        title: "ERP that reflects real operations",
        body: "Standard ERP processes rarely match how a plant plans, produces and ships. Configuration and customisation have to follow the actual flow of materials and approvals.",
      },
      {
        title: "Supply chain visibility",
        body: "Purchasing, inventory and production data sit in separate systems. Planners lack a reliable view of materials, lead times and shortages.",
      },
      {
        title: "Maintenance and asset uptime",
        body: "Preventive schedules, breakdown work orders, spare parts and technician time must be tracked consistently, or maintenance becomes reactive and costly.",
      },
      {
        title: "Data migration and integration",
        body: "Legacy systems hold years of item, asset and transaction data. Moving it into a new ERP and connecting shop-floor systems has to happen without disrupting production.",
      },
    ],
    builds: [
      {
        title: "ERP implementation and customisation",
        body: "Process mapping, configuration and extensions for production, inventory, purchasing and finance, aligned to how each plant operates.",
      },
      {
        title: "Maintenance operations on Infor MP2",
        body: "Work order management, preventive maintenance schedules, asset registers and spare parts control run and supported on Infor MP2.",
      },
      {
        title: "Procurement and order-to-cash operations",
        body: "Procure to Pay and Order to Cash processes run on enterprise platforms, with approvals, matching and exceptions handled consistently.",
      },
      {
        title: "Supply chain integrations",
        body: "Interfaces between ERP, warehouse, supplier and shop-floor systems so material and production data stays consistent.",
      },
      {
        title: "Data migration",
        body: "Cleansing, mapping and staged migration of item, asset, vendor and open-transaction data, with reconciliation at each step.",
      },
      {
        title: "Operations and maintenance reporting",
        body: "Dashboards for production, inventory and maintenance performance built on the ERP and maintenance data.",
      },
    ],
    practices: [
      "enterprise-applications",
      "data-analytics",
      "managed-services",
      "training-technical-enablement",
    ],
    caseStudies: [],
    useCases: [],
  },
];

export const getIndustry = (slug: string) => INDUSTRY_CONTENT.find((i) => i.slug === slug);

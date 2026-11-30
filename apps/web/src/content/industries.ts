import type { IndustryContent } from "./types";

/**
 * Industry pages, joined to config/industries.ts by slug and kept in the same order.
 * Use cases are placeholders until Sai supplies real projects (D11): illustrative scope only.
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
        title: "Tenant isolation review for a B2B platform",
        scope:
          "Illustrative scope: assess how tenant boundaries are enforced across the database, caches and background jobs, then introduce row-level security and automated isolation tests.",
      },
      {
        title: "Usage-based billing for a subscription product",
        scope:
          "Illustrative scope: model plans and usage meters, integrate a billing provider, and centralise entitlement checks so pricing changes do not require code changes across the product.",
      },
      {
        title: "Performance remediation ahead of a growth phase",
        scope:
          "Illustrative scope: profile the slowest endpoints, restructure queries and indexes, add a caching layer and load tests, and set latency budgets for each critical path.",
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
        title: "Route optimisation for a regional fleet",
        scope:
          "Illustrative scope: model vehicles, depots, time windows and shift rules, generate daily routes for planner review, and feed planned routes to the driver app.",
      },
      {
        title: "Driver app with offline proof of delivery",
        scope:
          "Illustrative scope: a cross-platform driver app that captures scans, photos and signatures without connectivity and synchronises job status when the device reconnects.",
      },
      {
        title: "Shipper integration layer for a warehouse operator",
        scope:
          "Illustrative scope: a single integration API that normalises inbound orders from customer portals and files, validates them and routes them into warehouse and dispatch workflows.",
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
    useCases: [
      {
        title: "Unified inventory across store and online channels",
        scope:
          "Illustrative scope: consolidate stock positions from warehouse and store systems, publish availability to each channel through events, and add reservation rules for checkout.",
      },
      {
        title: "Order management for a multi-channel retailer",
        scope:
          "Illustrative scope: a central order service that receives orders from every channel, orchestrates payment, fulfilment and returns, and exposes order status to customer support.",
      },
      {
        title: "Headless storefront rebuild",
        scope:
          "Illustrative scope: replace a templated storefront with a headless front end, keep the existing commerce back end, and design checkout and product pages for speed and accessibility.",
      },
    ],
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
        title: "Kitchen display system for a restaurant group",
        scope:
          "Illustrative scope: route orders from every channel to kitchen stations, show preparation status to front of house, and record timings for service reporting.",
      },
      {
        title: "Template-based onboarding for new locations",
        scope:
          "Illustrative scope: define site templates for menus, staff roles, payment accounts and integrations so a new location is configured by operations rather than engineering.",
      },
      {
        title: "Recipe costing and stock control",
        scope:
          "Illustrative scope: link recipes to stock items, capture counts and wastage per site, and report theoretical against actual consumption at group level.",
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
        title: "Patient portal with consent controls",
        scope:
          "Illustrative scope: a portal for appointments, results and messaging, with consent recorded per data category and enforced across the portal, its APIs and staff tools.",
      },
      {
        title: "FHIR integration layer for a care provider",
        scope:
          "Illustrative scope: an integration service that maps records from existing systems to FHIR resources, validates them and logs every exchange for audit.",
      },
      {
        title: "Audit trail for an administrative system",
        scope:
          "Illustrative scope: introduce an append-only audit store that records every read and change to patient data, with access reports for compliance reviews.",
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
        title: "Automated reconciliation for a payments product",
        scope:
          "Illustrative scope: ingest gateway and bank settlement files, match them against the internal ledger, and route unmatched items to an exception queue with a full audit trail.",
      },
      {
        title: "Compliance case management workflow",
        scope:
          "Illustrative scope: a workflow for reviews, approvals and evidence capture, with role-based access, configurable rules and an immutable history of each case.",
      },
      {
        title: "Tenant isolation hardening for a financial platform",
        scope:
          "Illustrative scope: review data access paths, introduce row-level security and per-tenant encryption keys, and add automated tests that prove isolation on every release.",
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
        title: "Contract review assistant for a legal team",
        scope:
          "Illustrative scope: extract key clauses and obligations from incoming contracts, flag deviations from standard positions, and route every result to a lawyer for review.",
      },
      {
        title: "Client onboarding automation for an advisory firm",
        scope:
          "Illustrative scope: collect and classify onboarding documents, extract identity and entity details, and drive approvals and conflict checks through a tracked workflow.",
      },
      {
        title: "Knowledge retrieval over firm precedents",
        scope:
          "Illustrative scope: index precedents and internal guidance, answer questions with cited sources, and enforce matter-level permissions on every retrieval.",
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
    useCases: [
      {
        title: "Preventive maintenance programme on Infor MP2",
        scope:
          "Illustrative scope: build the asset register and preventive schedules, standardise work order types and closure codes, and link spare parts usage to each job.",
      },
      {
        title: "ERP rollout for a production plant",
        scope:
          "Illustrative scope: map production, inventory and purchasing processes, configure the ERP to match, migrate master data and train plant users before go-live.",
      },
      {
        title: "Supplier and inventory integration",
        scope:
          "Illustrative scope: connect purchasing, warehouse and supplier systems so planners see open orders, stock and expected receipts in one place.",
      },
    ],
  },
];

export const getIndustry = (slug: string) => INDUSTRY_CONTENT.find((i) => i.slug === slug);

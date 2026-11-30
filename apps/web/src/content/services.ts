import type { ServiceContent } from "./types";

/**
 * Service page content, one entry per practice in config/practices.ts (same order), joined by slug.
 * Rendered at /services/[slug]. Technology names match config/techstack.ts exactly.
 */
export const SERVICES: ServiceContent[] = [
  {
    slug: "technology-consulting",
    keyword: "technology consulting services",
    metaTitle: "Technology Consulting Services and the Architecture Sprint",
    metaDescription:
      "Technology consulting services from INX: an Architecture Sprint, technical due diligence, modernization roadmaps and build-versus-buy advice, all documented.",
    headline: "Technology consulting that settles the *architecture first*",
    intro:
      "We define the architecture, the risks and the delivery plan before a line of code is written. The Architecture Sprint: fixed scope, fixed price, two to three weeks.",
    problems: [
      {
        title: "A build decision with no architecture behind it",
        body: "Budget is committed to a stack and a vendor before anyone has written down how the system will scale, integrate with existing platforms or fail under load.",
      },
      {
        title: "Unknown risk in a codebase you are inheriting",
        body: "Before an acquisition, an investment or a vendor handover, you need an independent read of code quality, security posture, technical debt and the cost of fixing it.",
      },
      {
        title: "A legacy platform nobody wants to touch",
        body: "Modernization stalls because there is no sequenced plan that keeps the business running while components are replaced, data is moved and teams are retrained.",
      },
      {
        title: "Build or buy, argued on opinion",
        body: "Product, engineering and finance disagree on whether to build, buy or extend, and there are no shared criteria for total cost, lock-in and time to value.",
      },
    ],
    deliverables: [
      {
        title: "Architecture document",
        body: "System context, component boundaries, data flows, integration points and non-functional requirements, written for the engineers who will build and operate the system.",
      },
      {
        title: "Risk register",
        body: "Every technical, delivery and operational risk we identify, with likelihood, impact, an owner and a mitigation, so risk is managed rather than discovered.",
      },
      {
        title: "Stack decision record",
        body: "The languages, frameworks, data stores and hosting chosen, the alternatives considered, and the reasoning behind each decision, recorded for future teams.",
      },
      {
        title: "Delivery estimate",
        body: "Phased scope, team shape and timeline ranges derived from the architecture, with the assumptions behind each range stated explicitly.",
      },
      {
        title: "Proof of concept of the riskiest component",
        body: "Working code that tests the assumption most likely to break the plan, such as an integration, a performance target or a data model, before full build begins.",
      },
    ],
    engagement: [
      {
        title: "Scope call",
        body: "We agree the question the engagement must answer, the stakeholders involved and the systems in scope. For the Architecture Sprint, scope and price are fixed at this point.",
      },
      {
        title: "Discovery",
        body: "Stakeholder interviews and a review of existing code, infrastructure, data and contracts, along with the constraints of budget, compliance and timeline.",
      },
      {
        title: "Design and prove",
        body: "Architecture options are drafted and compared against the constraints, the stack is decided, and the proof of concept is built against the riskiest component.",
      },
      {
        title: "Readout and handover",
        body: "We walk your team and leadership through every artefact. You own them outright and can build with INX, with another vendor or with your own engineers.",
      },
    ],
    tech: ["Next.js", "Node.js", "Python", "Java", ".NET", "PostgreSQL", "AWS", "Azure", "Google Cloud"],
    caseStudies: ["compliance-saas-performance-remediation"],
    faqs: [
      {
        q: "What is the Architecture Sprint?",
        a: "Fixed scope. Fixed price. Two to three weeks. The Sprint produces an architecture document, a risk register, a stack decision record, a delivery estimate and a proof of concept of the riskiest component. It ends with a readout to your team and leadership.",
      },
      {
        q: "Do we have to build with INX after the Sprint?",
        a: "No. The artefacts are yours and are written so that any competent team can build from them. Many clients use them to brief internal engineers or to compare vendor proposals on equal terms.",
      },
      {
        q: "What does technical due diligence cover?",
        a: "We review the codebase, architecture, infrastructure, security practices, delivery process and documentation. The output is a written report that grades each area, lists the material risks and estimates the effort to remediate them.",
      },
      {
        q: "Can you review an architecture we already have?",
        a: "Yes. We assess the existing design against your scale, reliability and compliance requirements, then document what to keep, what to change and in what order. The recommendations are sequenced so the system stays in service throughout.",
      },
      {
        q: "Who leads a consulting engagement?",
        a: "Every engagement is senior-led. The architect who runs discovery also writes the architecture document and presents the readout, so there is no loss of context between analysis and recommendation.",
      },
    ],
  },
  {
    slug: "custom-software-development",
    keyword: "custom software development company",
    metaTitle: "Custom Software Development Company: Web, Mobile, SaaS",
    metaDescription:
      "INX is a custom software development company building web platforms, mobile apps, multi-tenant SaaS and APIs, engineered for production and fully documented.",
    headline: "Custom software development *engineered for production*",
    intro:
      "We design and build web platforms, mobile apps, multi-tenant SaaS products and APIs. Every release ships with tests, monitoring and documentation, and the source code is yours.",
    problems: [
      {
        title: "A first version that cannot carry the next stage",
        body: "The product that won early customers now buckles under load, takes weeks to change and has no automated tests, so every release carries risk.",
      },
      {
        title: "Web and mobile that drift apart",
        body: "Separate codebases, duplicated business logic and inconsistent behaviour across platforms slow every feature and confuse users.",
      },
      {
        title: "Multi-tenancy added as an afterthought",
        body: "Tenant isolation, per-tenant configuration and billing were bolted on late, leaving data-separation risk and a schema that resists change.",
      },
      {
        title: "Integrations that break without warning",
        body: "Undocumented APIs, point-to-point connections and no versioning mean a change in one system silently breaks another.",
      },
    ],
    deliverables: [
      {
        title: "Web platforms",
        body: "Customer-facing portals, internal tools and operational platforms built on React and Next.js, with server rendering, accessibility and performance budgets defined up front.",
      },
      {
        title: "Mobile apps",
        body: "React Native apps sharing logic across iOS and Android, or native builds where device capabilities or performance require them, through to store release.",
      },
      {
        title: "Multi-tenant SaaS",
        body: "Tenant isolation enforced at the data layer with row-level security, per-tenant configuration, role-based access and subscription billing.",
      },
      {
        title: "APIs and integrations",
        body: "Documented API contracts with versioning, authentication and rate limiting, plus integrations with payment, messaging and enterprise systems.",
      },
      {
        title: "Production readiness",
        body: "CI/CD pipelines, automated tests, structured logging, monitoring and alerting, configured before launch rather than after the first incident.",
      },
      {
        title: "Source code and handover pack",
        body: "Repository ownership, architecture notes, runbooks and environment documentation, so your team or any future vendor can take over.",
      },
    ],
    engagement: [
      {
        title: "Discovery and architecture",
        body: "We confirm scope, users and constraints, then document the architecture, data model and delivery plan before build begins.",
      },
      {
        title: "Build in increments",
        body: "Work is delivered in short iterations with a working demo at the end of each, so priorities can change based on what you see.",
      },
      {
        title: "Harden and release",
        body: "Performance, security and regression testing against agreed criteria, followed by a staged release with rollback prepared.",
      },
      {
        title: "Handover or ongoing support",
        body: "Your team receives the code, documentation and a walkthrough, or INX continues under a managed services retainer.",
      },
    ],
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "Java",
      ".NET",
      "React Native",
      "Flutter",
      "iOS",
      "Android",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Stripe",
      "AWS",
      "Vercel",
    ],
    caseStudies: [
      "multi-location-platform-consolidation",
      "dispatch-tracking-platform",
      "compliance-saas-performance-remediation",
    ],
    faqs: [
      {
        q: "Who owns the source code?",
        a: "You do. Intellectual property is assigned to you in the contract, and the repositories sit in your organisation’s account from the start of the engagement.",
      },
      {
        q: "Should we build cross-platform or native mobile apps?",
        a: "For most business apps, React Native gives one codebase for iOS and Android with near-native performance. We recommend native builds when an app depends heavily on device hardware, background processing or platform-specific interfaces, and we document the reasoning either way.",
      },
      {
        q: "How are projects estimated and billed?",
        a: "Estimates are derived from the documented architecture and scope, stated as ranges with their assumptions. Engagements run on time and materials or on milestones, agreed before build begins.",
      },
      {
        q: "Can you take over an existing codebase?",
        a: "Yes. We start with a code and architecture review, stabilise the build and release process, add test coverage around the areas that change most, and then continue feature work.",
      },
      {
        q: "What happens after launch?",
        a: "You can take the system in-house using the handover pack, or move it to a managed services retainer covering support, maintenance and monitoring.",
      },
    ],
  },
  {
    slug: "ai-intelligent-automation",
    keyword: "AI automation services",
    metaTitle: "AI Automation Services: LLM, RAG and Document Intelligence",
    metaDescription:
      "AI automation services from INX: LLM integration, RAG pipelines, document intelligence, workflow automation and AI agents, with human review and audit trails.",
    headline: "AI and intelligent automation with *human review built in*",
    intro:
      "We build AI systems for production: retrieval pipelines, document intelligence, workflow automation and agents. Each one is evaluated against your data, routes uncertain cases to people and records what it did.",
    problems: [
      {
        title: "A prototype that never reaches production",
        body: "A promising demo works on curated examples but has no evaluation, no error handling and no plan for cost, latency or data access at production volume.",
      },
      {
        title: "Answers nobody can trace",
        body: "Model output arrives without sources, so reviewers cannot check it and compliance teams cannot sign off on its use.",
      },
      {
        title: "Documents processed by hand",
        body: "Teams re-key data from contracts, invoices and forms into business systems, which is slow, inconsistent and hard to audit.",
      },
      {
        title: "Automation without guardrails",
        body: "Agents and scripts act on business systems with no approval steps, no limits on what they can change and no log of what they did.",
      },
    ],
    deliverables: [
      {
        title: "LLM integration",
        body: "Language models connected to your applications behind a service layer that handles prompts, model selection, cost controls, retries and fallbacks.",
      },
      {
        title: "RAG pipelines",
        body: "Ingestion, chunking, embedding and retrieval over your documents, with answers that cite their sources and retrieval quality measured against a test set.",
      },
      {
        title: "Document intelligence",
        body: "Extraction and classification of structured data from unstructured documents, with confidence thresholds that send uncertain fields to a human reviewer.",
      },
      {
        title: "Workflow automation",
        body: "Multi-step processes automated across email, documents and business systems, with exceptions surfaced to the right person instead of failing silently.",
      },
      {
        title: "AI agents with bounded tools",
        body: "Agents that act only through defined tools and permissions, with approval steps for consequential actions and a full record of each decision.",
      },
      {
        title: "Evaluation and audit trail",
        body: "An evaluation suite run on every change, plus logs of inputs, outputs, sources and reviewer decisions for quality monitoring and audit.",
      },
    ],
    engagement: [
      {
        title: "Use-case assessment",
        body: "We identify where AI is reliable enough to help, define what a correct output looks like and assemble a representative evaluation set from your data.",
      },
      {
        title: "Pilot against real data",
        body: "A working pipeline is built and measured against the evaluation set, with accuracy, cost and latency reported before any production commitment.",
      },
      {
        title: "Production build",
        body: "Review queues, permissions, monitoring, cost controls and audit logging are added, and the system is integrated with your applications.",
      },
      {
        title: "Monitor and improve",
        body: "Output quality, drift and reviewer corrections are tracked, and prompts, retrieval and models are tuned against the evaluation suite.",
      },
    ],
    tech: [
      "Python",
      "OpenAI",
      "Anthropic Claude",
      "LangChain",
      "Vector databases",
      "PostgreSQL",
      "Node.js",
      "Next.js",
      "AWS",
      "Azure",
    ],
    caseStudies: ["document-intelligence-pipeline"],
    faqs: [
      {
        q: "Which AI models do you work with?",
        a: "We work with models from OpenAI and Anthropic, among others, and select per use case based on accuracy on your evaluation set, cost, latency and data-handling terms. The service layer we build allows models to be changed without rewriting the application.",
      },
      {
        q: "Is our data used to train the models?",
        a: "We configure model access through enterprise API terms that exclude customer data from training, and we document where data is processed and stored. Where requirements are stricter, we design for redaction or for hosting options within your cloud environment.",
      },
      {
        q: "How do you measure whether the AI is accurate?",
        a: "We build an evaluation set from your real documents or queries with agreed correct answers, and score the system against it on every change. Results are reported per field or per question type, so weak areas are visible rather than averaged away.",
      },
      {
        q: "Where do people stay involved?",
        a: "Wherever a mistake would be costly. Low-confidence outputs go to a review queue, consequential agent actions need approval, and reviewer corrections feed back into evaluation.",
      },
      {
        q: "Where should we start?",
        a: "With one process that has clear inputs, a measurable definition of a correct result and enough volume to matter. Document-heavy back-office work is often a strong first candidate.",
      },
    ],
  },
  {
    slug: "enterprise-applications",
    keyword: "ERP and CRM implementation services",
    metaTitle: "ERP and CRM Implementation, Integration and Operations",
    metaDescription:
      "ERP and CRM implementation services from INX: SAP, Dynamics 365 and Salesforce rollouts, system integration, data migration, and P2P, O2C and R2R operations.",
    headline: "Enterprise applications aligned to *how you operate*",
    intro:
      "We implement, integrate and operate CRM, ERP and service platforms, configured around your processes rather than the other way round. That includes running day-to-day business process operations on those platforms.",
    problems: [
      {
        title: "A rollout that bends the business to the software",
        body: "Implementations follow vendor defaults or pile on customisation until upgrades become projects in their own right and users work around the system.",
      },
      {
        title: "Systems that do not talk to each other",
        body: "Orders, customers and inventory are re-keyed between CRM, ERP and custom applications, creating delays, errors and conflicting reports.",
      },
      {
        title: "A data migration nobody trusts",
        body: "Legacy data is incomplete and inconsistent, and a cutover without reconciliation risks opening balances, open orders and customer history.",
      },
      {
        title: "Back-office operations stretched thin",
        body: "Invoice backlogs, delayed collections, slow period close, overdue work orders and service desk queues grow faster than in-house teams can clear them.",
      },
    ],
    deliverables: [
      {
        title: "CRM and ERP implementation",
        body: "Implementation and customisation on SAP, Microsoft Dynamics 365, Salesforce, Zoho and Odoo: process design, configuration, roles, reports and user training.",
      },
      {
        title: "System integration",
        body: "Integrations between enterprise platforms and custom applications through APIs and middleware, with error handling, retry and monitoring on every interface.",
      },
      {
        title: "Data migration",
        body: "Source analysis, field mapping, cleansing, trial loads and reconciliation reports, with a rehearsed cutover plan and rollback criteria.",
      },
      {
        title: "P2P, O2C and R2R operations",
        body: "Procure to Pay, Order to Cash and Record to Report processes operated on SAP, Microsoft Dynamics 365 and Salesforce, against agreed service levels.",
      },
      {
        title: "Maintenance operations on Infor MP2",
        body: "Work order management, preventive maintenance schedules, asset records and spares tracking run and maintained on Infor MP2.",
      },
      {
        title: "IT service desk on ServiceNow",
        body: "Incident, request and ticket operations on ServiceNow, plus configuration of workflows, catalogues and service level tracking.",
      },
    ],
    engagement: [
      {
        title: "Process and system assessment",
        body: "We map current processes, systems and data, identify the gaps, and document the target process design and integration landscape.",
      },
      {
        title: "Configure and integrate",
        body: "The platform is configured to the agreed design, customisations are kept to what the process genuinely requires, and integrations are built and tested.",
      },
      {
        title: "Migrate and go live",
        body: "Trial migrations are reconciled with your finance and operations teams, users are trained, and cutover follows a rehearsed plan.",
      },
      {
        title: "Operate and support",
        body: "INX supports the platform after go-live and, where agreed, runs the business process operations with regular service reporting.",
      },
    ],
    tech: [
      "SAP",
      "Microsoft Dynamics 365",
      "Salesforce",
      "ServiceNow",
      "Infor MP2",
      "Zoho",
      "Odoo",
      "HubSpot",
      "Node.js",
      "Python",
      "PostgreSQL",
    ],
    caseStudies: ["multi-location-platform-consolidation"],
    faqs: [
      {
        q: "Which enterprise platforms do you work with?",
        a: "Our engineers and consultants work with SAP, Microsoft Dynamics 365, Salesforce, ServiceNow, Infor MP2, Zoho, Odoo and HubSpot. The choice of platform follows your processes, scale and existing landscape.",
      },
      {
        q: "Do you only implement, or do you also run operations?",
        a: "Both. Beyond implementation, we run P2P, O2C and R2R processes on SAP, Microsoft Dynamics 365 and Salesforce, maintenance operations and work orders on Infor MP2, and IT service desk operations on ServiceNow.",
      },
      {
        q: "How do you approach data migration?",
        a: "We profile and cleanse source data, map it field by field, and run trial loads that are reconciled against agreed control totals with your teams. Cutover happens only once reconciliation is signed off, with rollback criteria defined in advance.",
      },
      {
        q: "Can you connect our custom applications to the ERP or CRM?",
        a: "Yes. We build integrations through the platform’s APIs or middleware, with documented contracts, error queues and monitoring so failures are visible and recoverable.",
      },
      {
        q: "Do we need to replace our current system?",
        a: "Not necessarily. We often recommend extending or integrating an existing platform before replacing it, and we document the trade-offs so the decision rests on cost, risk and fit.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    keyword: "UI UX design company",
    metaTitle: "UI/UX Design Company: Product Design and Design Systems",
    metaDescription:
      "INX is a UI UX design company covering product discovery, UX research, design systems and accessibility, with designs specified for clean engineering handoff.",
    headline: "UI/UX and product design *engineered for handoff*",
    intro:
      "We design interfaces from evidence about real users and specify them so engineers can build exactly what was designed. Research, interaction design, design systems and accessibility sit in one practice alongside our engineering teams.",
    problems: [
      {
        title: "Designs that cannot be built as drawn",
        body: "Mock-ups ignore states, edge cases and technical constraints, so engineers improvise and the shipped product diverges from the design.",
      },
      {
        title: "Features built on assumption",
        body: "Roadmaps are driven by internal opinion, and features ship without evidence that users need them or can complete the task.",
      },
      {
        title: "An interface that grows inconsistent",
        body: "Each team builds its own buttons, forms and patterns, so the product feels stitched together and every screen costs more to build.",
      },
      {
        title: "Accessibility raised at the last minute",
        body: "Contrast, keyboard access and screen-reader support are flagged just before launch or by a customer, when fixes are most expensive.",
      },
    ],
    deliverables: [
      {
        title: "Product discovery",
        body: "Problem framing, user and stakeholder interviews, task-flow maps and a prioritised scope that ties features to user and business outcomes.",
      },
      {
        title: "UX research",
        body: "Usability testing, task analysis and research reports with findings ranked by severity and linked to specific design changes.",
      },
      {
        title: "Interaction design and prototypes",
        body: "Flows, wireframes and interactive prototypes covering empty, loading, error and edge states, tested with users before build.",
      },
      {
        title: "Design systems",
        body: "Tokens, components and usage guidance, aligned with a coded component library so design and production share one source of truth.",
      },
      {
        title: "Accessibility review",
        body: "Designs and builds reviewed against WCAG success criteria, with an issue log, remediation guidance and verification of fixes.",
      },
      {
        title: "Engineering handoff",
        body: "Annotated specifications, component mapping and design QA during build, so what ships matches what was approved.",
      },
    ],
    engagement: [
      {
        title: "Discover",
        body: "We interview users and stakeholders, review analytics and existing products, and agree the problems worth solving.",
      },
      {
        title: "Define and design",
        body: "Flows and wireframes are developed and iterated, then high-fidelity designs are built on the design system.",
      },
      {
        title: "Validate",
        body: "Prototypes are tested with representative users, and findings are folded back into the design before engineering begins.",
      },
      {
        title: "Hand off and support build",
        body: "Engineers receive annotated specifications, and designers stay involved through build to review implementation against the design.",
      },
    ],
    tech: ["React", "Next.js", "TypeScript", "React Native", "Flutter"],
    caseStudies: [],
    faqs: [
      {
        q: "Do you only design, or do you also build?",
        a: "Both are available. Our designers work alongside INX engineers, which keeps designs buildable, but we also hand off cleanly to your own engineering team or another vendor.",
      },
      {
        q: "Can you work with our existing brand and design system?",
        a: "Yes. We extend an existing system where it works and document any new components or tokens we add, so the system stays coherent.",
      },
      {
        q: "How do you test designs with users?",
        a: "We run moderated or unmoderated usability sessions with participants who match your user profile, using prototypes or the live product. Findings are reported with severity and a recommended change for each.",
      },
      {
        q: "How do you handle accessibility?",
        a: "Accessibility is part of the design brief rather than an audit at the end. Colour, typography, focus states and component behaviour are specified against WCAG success criteria, and builds are verified with keyboard and screen-reader testing.",
      },
    ],
  },
  {
    slug: "data-analytics",
    keyword: "data analytics services",
    metaTitle: "Data Analytics Services: Pipelines, Warehousing, Dashboards",
    metaDescription:
      "Data analytics services from INX: data pipelines, warehousing, dashboards and automated reporting that turn operational data into decision-ready insight.",
    headline: "Data and analytics that deliver *decision-ready insight*",
    intro:
      "We move data out of operational systems into a governed warehouse and build the dashboards and reports your teams decide with. Every metric has one definition, one owner and a traceable source.",
    problems: [
      {
        title: "Reports that disagree",
        body: "Finance, sales and operations each produce a different number for the same metric, and meetings are spent reconciling rather than deciding.",
      },
      {
        title: "Reporting assembled by hand",
        body: "Analysts export spreadsheets from several systems every week, so reports are late, error-prone and dependent on one person.",
      },
      {
        title: "Data locked in operational systems",
        body: "Valuable data sits in ERP, CRM, mobile and custom applications, with no practical way to join it for analysis.",
      },
      {
        title: "Dashboards nobody opens",
        body: "Dashboards were built without agreed questions or definitions, so users distrust them and fall back to their own spreadsheets.",
      },
    ],
    deliverables: [
      {
        title: "Data pipelines",
        body: "Scheduled and event-driven pipelines that extract data from operational systems, with validation, retry and alerting on failure.",
      },
      {
        title: "Data warehouse and modelling",
        body: "A warehouse with modelled, documented tables designed around how the business asks questions, not around source-system structure.",
      },
      {
        title: "Dashboards",
        body: "Dashboards in Power BI or embedded in your applications, designed around specific decisions, with role-based access to sensitive data.",
      },
      {
        title: "Automated reporting",
        body: "Recurring operational and management reports generated and distributed on schedule, replacing manual spreadsheet assembly.",
      },
      {
        title: "Metric definitions and data quality",
        body: "A catalogue of agreed metric definitions, owners and lineage, with automated quality checks that flag missing or inconsistent data.",
      },
    ],
    engagement: [
      {
        title: "Questions and sources",
        body: "We agree the decisions the data must support, define the metrics with their owners and inventory the source systems.",
      },
      {
        title: "Pipelines and warehouse",
        body: "Data is extracted, validated and modelled into the warehouse, with each metric traceable to its source.",
      },
      {
        title: "Dashboards and reports",
        body: "Dashboards and reports are built iteratively with the people who will use them, then reconciled against existing figures.",
      },
      {
        title: "Adoption and operation",
        body: "Users are trained, pipelines are monitored, and new sources and metrics are added as the business asks new questions.",
      },
    ],
    tech: ["Python", "PostgreSQL", "MySQL", "MongoDB", "Power BI", "AWS", "Azure", "Google Cloud"],
    caseStudies: ["dispatch-tracking-platform", "document-intelligence-pipeline"],
    faqs: [
      {
        q: "Do we need a data warehouse?",
        a: "If you report across more than one system, or if reporting queries slow down your operational database, a warehouse usually pays for itself. We recommend the simplest architecture that meets your volume and latency requirements.",
      },
      {
        q: "Which BI tools do you work with?",
        a: "We build dashboards in Power BI and also embed analytics directly in web applications. If you already use a BI tool, we work with it rather than introducing another.",
      },
      {
        q: "How do you make sure the numbers are right?",
        a: "Each metric is defined in writing with an owner, and new dashboards are reconciled against existing trusted figures before release. Automated quality checks then flag missing, late or inconsistent data.",
      },
      {
        q: "Can you work with data from our ERP and CRM?",
        a: "Yes. We extract data from enterprise platforms such as SAP, Microsoft Dynamics 365 and Salesforce through their APIs or export mechanisms, alongside custom application databases.",
      },
    ],
  },
  {
    slug: "quality-engineering",
    keyword: "software testing services",
    metaTitle: "Software Testing Services and Quality Engineering",
    metaDescription:
      "Software testing services from INX: test strategy, automation, performance testing and security testing, so every release is backed by measurable evidence.",
    headline: "Quality engineering that backs releases with *measurable evidence*",
    intro:
      "We design test strategies, automate regression testing and measure performance and security before release. Every release decision rests on a test report, not on confidence alone.",
    problems: [
      {
        title: "Customers find the regressions",
        body: "Defects reach production because nobody knows which parts of the system a change affects, and test coverage is thin where change is frequent.",
      },
      {
        title: "Manual regression slows every release",
        body: "Each release waits on days of manual testing, so teams either release less often or skip tests under pressure.",
      },
      {
        title: "Performance discovered in production",
        body: "Response times degrade under real load, and nobody knows the system’s limits or where the bottleneck sits until users complain.",
      },
      {
        title: "Security tested rarely, if at all",
        body: "Vulnerabilities in code and dependencies go unnoticed between occasional reviews, and findings are hard to trace back to fixes.",
      },
    ],
    deliverables: [
      {
        title: "Test strategy",
        body: "A documented strategy defining what is tested at unit, API and end-to-end levels, the environments and data required, and the release criteria.",
      },
      {
        title: "Test automation",
        body: "Automated regression suites wired into CI/CD, focused on critical user flows and high-change areas, with stable test data and readable reports.",
      },
      {
        title: "Performance testing",
        body: "Load, stress and soak tests against realistic traffic profiles, reporting latency percentiles and throughput, with bottlenecks traced to code or infrastructure.",
      },
      {
        title: "Security testing",
        body: "Application security testing against OWASP guidance, dependency and configuration scanning, and tracked remediation of every finding.",
      },
      {
        title: "Release quality reports",
        body: "A report for each release covering test results, open defects by severity, performance against targets and residual risk.",
      },
    ],
    engagement: [
      {
        title: "Assess",
        body: "We review the current test approach, defect history and release process, and identify where failures are most likely and most costly.",
      },
      {
        title: "Define the strategy",
        body: "Coverage targets, tooling, environments and release criteria are agreed and documented with your engineering leads.",
      },
      {
        title: "Automate and test",
        body: "Automated suites are built and integrated into CI/CD, and performance and security testing are run against agreed targets.",
      },
      {
        title: "Report and sustain",
        body: "Each release gets a quality report, and suites are maintained alongside the product so they stay reliable.",
      },
    ],
    tech: ["TypeScript", "React", "Node.js", "Python", "Java", "PostgreSQL", "AWS"],
    caseStudies: ["compliance-saas-performance-remediation"],
    faqs: [
      {
        q: "Can you test software another team built?",
        a: "Yes. Independent testing is a common engagement. We start by reviewing the architecture and defect history, then build a test strategy around the highest-risk areas.",
      },
      {
        q: "Do you replace our QA team or work with it?",
        a: "Either. We can extend an existing QA function with automation and performance capability, or run quality engineering end to end for a product.",
      },
      {
        q: "What does performance testing tell us?",
        a: "It shows how the system behaves at expected and peak load, where response times degrade and which component is the bottleneck. The report traces each bottleneck to a specific query, service or configuration with a recommended fix.",
      },
      {
        q: "How is security testing scoped?",
        a: "Scope is agreed in writing before testing starts, covering the applications, environments and techniques in bounds. Findings are reported by severity with reproduction steps, and fixes are verified by retesting.",
      },
    ],
  },
  {
    slug: "managed-services",
    keyword: "application support and maintenance services",
    metaTitle: "Application Support and Maintenance Managed Services",
    metaDescription:
      "Application support and maintenance services from INX: monitoring, incident response, patching and SLA-based retainers that keep production systems healthy.",
    headline: "Managed services that keep production *healthy after launch*",
    intro:
      "We support, maintain and monitor production applications under SLA-based retainers. Incidents are triaged against agreed severities, systems stay patched, and you receive a regular account of what was done.",
    problems: [
      {
        title: "No owner once the build team moves on",
        body: "The engineers who built the system have moved to other work or left, and nobody is accountable for keeping it running.",
      },
      {
        title: "Users report incidents before the team does",
        body: "There is no monitoring or alerting worth the name, so outages and slowdowns are discovered by customers.",
      },
      {
        title: "Patches and upgrades fall behind",
        body: "Framework, runtime and dependency versions drift out of support, accumulating security exposure and making every later upgrade harder.",
      },
      {
        title: "Support costs that are hard to predict",
        body: "Ad hoc fixes are billed unpredictably, and there is no agreed response target or record of what was done.",
      },
    ],
    deliverables: [
      {
        title: "Application support",
        body: "Incident intake, triage and resolution against defined severity levels, with response and resolution targets written into the service agreement.",
      },
      {
        title: "Maintenance",
        body: "Security patching, framework and dependency upgrades, defect fixes and minor enhancements, planned and released under change control.",
      },
      {
        title: "Monitoring and alerting",
        body: "Uptime, error-rate, latency and infrastructure monitoring with alerts routed to the support team, so issues are caught before users report them.",
      },
      {
        title: "SLA-based retainers",
        body: "A monthly retainer sized to your system and support hours, with service levels, escalation paths and exclusions agreed in writing.",
      },
      {
        title: "Performance tuning",
        body: "Ongoing analysis of slow queries, endpoints and infrastructure costs, with improvements scheduled into the maintenance plan.",
      },
      {
        title: "Runbooks and service reports",
        body: "Documented runbooks for common incidents and a regular report of tickets, incidents, changes, system health and recommendations.",
      },
    ],
    engagement: [
      {
        title: "Onboarding assessment",
        body: "We review the application, infrastructure, monitoring and documentation, and record the risks and gaps to address first.",
      },
      {
        title: "Transition",
        body: "Access, environments and knowledge are transferred, monitoring is configured and runbooks are written before the service level starts.",
      },
      {
        title: "Steady-state operations",
        body: "Tickets, incidents, maintenance and monitoring run against the agreed service levels, with escalation to your team where required.",
      },
      {
        title: "Review and improve",
        body: "Regular service reviews cover performance against the SLA, recurring issues and a prioritised plan to reduce them.",
      },
    ],
    tech: [
      "Node.js",
      "Python",
      "Java",
      ".NET",
      "PHP",
      "React",
      "Next.js",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "AWS",
      "Azure",
      "Google Cloud",
      "Vercel",
    ],
    caseStudies: ["compliance-saas-performance-remediation"],
    faqs: [
      {
        q: "Can you support a system INX did not build?",
        a: "Yes. Every engagement begins with an onboarding assessment and a transition period in which we review the code, infrastructure and documentation. The service level starts once access, monitoring and runbooks are in place.",
      },
      {
        q: "What does the SLA cover?",
        a: "The agreement defines severity levels, response and resolution targets for each, support hours, escalation contacts and what is out of scope. Targets are set per engagement to match how critical the system is to your business.",
      },
      {
        q: "How is a retainer priced?",
        a: "Retainers are priced monthly based on the size and complexity of the system, the support hours required and the service levels agreed. Work beyond the retainer’s scope is estimated and approved before it starts.",
      },
      {
        q: "We are an existing client. How do we raise a support request?",
        a: "Email support@ideanestx.com with the system, a description of the issue and its business impact. Requests are logged, triaged against your agreed severity levels and tracked to resolution. New enquiries should go to contact@ideanestx.com.",
      },
      {
        q: "What happens if we want to bring support in-house?",
        a: "We hand over the runbooks, monitoring configuration, documentation and ticket history, and walk your team through the system. The documentation is maintained throughout the engagement so a transition does not depend on any one person.",
      },
    ],
  },
  {
    slug: "staff-augmentation",
    keyword: "staff augmentation company in Chennai",
    metaTitle: "Staff Augmentation Company in Chennai: Hire Engineers",
    metaDescription:
      "INX is a staff augmentation company in Chennai providing vetted engineers on hourly, monthly or contract-to-hire terms, with NDA, IP assignment and replacement.",
    headline: "Staff augmentation with vetted engineers *at short notice*",
    intro:
      "Vetted engineers and consultants join your team, work in your tools and follow your processes. Screening is senior-led, commercial models are clear, and commitments on confidentiality, IP and replacement are written into the contract.",
    problems: [
      {
        title: "Hiring is slower than the roadmap",
        body: "Permanent recruitment takes months, while delivery commitments are measured in weeks and the backlog keeps growing.",
      },
      {
        title: "Niche skills are hard to find",
        body: "Enterprise platform consultants for SAP, ServiceNow, Salesforce or Microsoft Dynamics 365, and specialists in mobile, AI or DevOps, are scarce in most local markets.",
      },
      {
        title: "A temporary peak does not justify permanent headcount",
        body: "A migration, a launch or a backlog needs extra capacity for a defined period, not a long-term addition to payroll.",
      },
      {
        title: "Contractors who never integrated",
        body: "Previous contractors worked in isolation, with little timezone overlap, unclear IP terms and no recourse when the fit was wrong.",
      },
    ],
    deliverables: [
      {
        title: "Engineering roles",
        body: "React, Node.js, Java, Python, .NET, React Native, iOS and Android developers, DevOps engineers, QA automation engineers, data engineers, AI/ML engineers and UI/UX designers.",
      },
      {
        title: "Enterprise platform consultants",
        body: "SAP functional and technical consultants, Salesforce developers and admins, ServiceNow developers and admins, and Microsoft Dynamics 365 consultants.",
      },
      {
        title: "Games and 3D specialists",
        body: "3D artists and game developers for gameplay, tools, art pipelines and game back-end services.",
      },
      {
        title: "Flexible commercial models",
        body: "Hourly, monthly or contract-to-hire engagements, chosen to match how long you need the role and whether you may want to hire permanently.",
      },
      {
        title: "Contractual commitments",
        body: "Replacement if a placement does not work out, NDA and IP assignment in every contract, and agreed working-hour overlap with your timezone.",
      },
    ],
    engagement: [
      {
        title: "Share the requirement",
        body: "Tell us the role, seniority, number of people, start date, duration and timezone. We confirm the skills and context that matter before searching.",
      },
      {
        title: "Receive shortlisted profiles",
        body: "Screened profiles are typically shared within days for common roles. Niche and enterprise platform roles can take longer, and we tell you so at the start.",
      },
      {
        title: "Interview",
        body: "You interview the shortlisted candidates directly, using your own technical assessment if you have one, and choose who joins.",
      },
      {
        title: "Onboard",
        body: "Contracts, NDA and IP assignment are signed, access is set up, and the engineer joins your stand-ups, tools and sprint cadence.",
      },
    ],
    tech: [
      "React",
      "Node.js",
      "Java",
      "Python",
      ".NET",
      "React Native",
      "iOS",
      "Android",
      "SAP",
      "Salesforce",
      "ServiceNow",
      "Microsoft Dynamics 365",
    ],
    caseStudies: [],
    faqs: [
      {
        q: "How quickly can you share profiles?",
        a: "For common roles, screened profiles are typically shared within days of a confirmed requirement. Niche skills and senior enterprise platform consultants can take longer, and we give you a realistic estimate once we understand the role.",
      },
      {
        q: "Which engagement models do you offer?",
        a: "Hourly, monthly and contract-to-hire. Hourly suits variable or part-time needs, monthly suits full-time embedded roles, and contract-to-hire lets you convert the engineer to a permanent employee on agreed terms.",
      },
      {
        q: "What happens if a placement does not work out?",
        a: "Tell us and we will arrange a replacement, with a handover to protect continuity. The replacement terms are written into the contract before the engagement starts.",
      },
      {
        q: "Who owns the work and how is confidentiality protected?",
        a: "Every engineer works under an NDA, and all intellectual property created during the engagement is assigned to you. We can also sign your own NDA and IP terms where you prefer.",
      },
      {
        q: "Will engineers work in our timezone?",
        a: "We agree a daily overlap window with your working hours at the start, so engineers can join stand-ups, reviews and calls. The overlap is part of the engagement terms, not an informal promise.",
      },
    ],
  },
  {
    slug: "dedicated-teams",
    keyword: "offshore dedicated development team",
    metaTitle: "Offshore Dedicated Development Team and ODC Setup",
    metaDescription:
      "Build an offshore dedicated development team with INX: cross-functional pods and offshore development centre setup, operating as an extension of your own team.",
    headline: "Dedicated teams that operate as *an extension of yours*",
    intro:
      "We assemble a complete, cross-functional delivery team that works on your product, in your processes and to your priorities. Leadership is senior-led, the team stays stable, and delivery is reported transparently.",
    problems: [
      {
        title: "You need a team, not a set of individuals",
        body: "A product needs engineering, QA, design and DevOps working together, and hiring each role separately takes too long and leaves gaps.",
      },
      {
        title: "Coordinating several vendors and freelancers",
        body: "Work split across freelancers and agencies creates handoff overhead, inconsistent standards and no single point of accountability.",
      },
      {
        title: "Setting up offshore alone is slow and risky",
        body: "Establishing your own development centre means hiring, facilities, payroll, compliance and retention, all before a line of product code is written.",
      },
      {
        title: "Knowledge lost to vendor rotation",
        body: "Previous vendors moved people between clients, so context walked out of the door and every new face needed onboarding again.",
      },
    ],
    deliverables: [
      {
        title: "Cross-functional pods",
        body: "A team shaped to your product, combining an engineering lead, developers, QA, design and DevOps as the work requires, under one accountable lead.",
      },
      {
        title: "Offshore development centre setup",
        body: "Hiring, workspace, tooling, security controls and operating processes for a dedicated centre run by INX on your behalf, with transfer options agreed up front.",
      },
      {
        title: "Delivery governance",
        body: "Sprint planning, demos, retrospectives and regular delivery reports covering progress, velocity, risks and decisions needed.",
      },
      {
        title: "Your tools and processes",
        body: "The team works in your repositories, issue tracker and communication channels, following your coding standards and release process.",
      },
      {
        title: "Continuity and knowledge retention",
        body: "Stable team membership, documented architecture and decisions, and planned handovers if anyone leaves the team.",
      },
    ],
    engagement: [
      {
        title: "Define scope and team shape",
        body: "We agree the product goals, roles, seniority mix and working model, and document the governance and reporting cadence.",
      },
      {
        title: "Assemble and onboard",
        body: "Team members are selected with your involvement, onboarded to your product, tools and standards, and given access under your security policies.",
      },
      {
        title: "Deliver in sprints",
        body: "The team plans and delivers in sprints alongside your product owners, with demos and delivery reports at a fixed cadence.",
      },
      {
        title: "Review and scale",
        body: "Regular reviews cover delivery, quality and team fit, and the team is adjusted as the roadmap changes.",
      },
    ],
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "Java",
      ".NET",
      "React Native",
      "PostgreSQL",
      "AWS",
      "Azure",
    ],
    caseStudies: [],
    faqs: [
      {
        q: "How is a dedicated team different from staff augmentation?",
        a: "Staff augmentation adds individuals to a team you manage. A dedicated team is a complete unit with its own lead, accountable to you for delivery outcomes, while still working in your processes and tools.",
      },
      {
        q: "Do we choose the team members?",
        a: "Yes. We shortlist candidates for each role and you take part in interviews and final selection, so the team reflects your standards from the start.",
      },
      {
        q: "What does offshore development centre setup involve?",
        a: "INX handles hiring, workspace, equipment, security controls, payroll and day-to-day operations for a team dedicated to your organisation. Options for transferring the team to your own entity can be agreed at the outset.",
      },
      {
        q: "How do we keep visibility of the work?",
        a: "The team works in your tools, joins your ceremonies and issues regular delivery reports covering progress, risks and decisions needed. You have direct access to every team member, not only to the lead.",
      },
      {
        q: "Who owns the code and intellectual property?",
        a: "You do. All work is produced under NDA with intellectual property assigned to you, and code lives in your repositories throughout.",
      },
    ],
  },
  {
    slug: "recruitment-talent-solutions",
    keyword: "IT recruitment services in Chennai",
    metaTitle: "IT Recruitment Services in Chennai: Technical Hiring",
    metaDescription:
      "IT recruitment services in Chennai from INX: permanent hiring, engineer-led technical screening, and leadership and niche-skill search for technology roles.",
    headline: "Recruitment and talent solutions for *technical hires*",
    intro:
      "We source, screen and place permanent technical hires, from engineers to technology leaders. Candidates are assessed by working engineers, so your interviewers meet people who can already do the job.",
    problems: [
      {
        title: "CVs that do not match the role",
        body: "Generalist recruiters forward candidates on keyword matches, and your team spends hours rejecting people who were never suitable.",
      },
      {
        title: "Engineering time lost to screening",
        body: "Senior engineers run first-round interviews that a qualified screener could have handled, taking them away from delivery.",
      },
      {
        title: "Leadership and niche roles stay open",
        body: "Technology leaders and specialists in enterprise platforms or emerging fields rarely apply to job posts and need to be approached directly.",
      },
      {
        title: "The cost of a mis-hire",
        body: "A wrong hire costs months of salary, onboarding and team disruption, and often surfaces only after probation.",
      },
    ],
    deliverables: [
      {
        title: "Permanent hiring",
        body: "End-to-end recruitment for permanent technical roles: role definition, sourcing, screening, interview coordination and offer support.",
      },
      {
        title: "Technical screening",
        body: "Engineer-led assessments covering coding, system design and platform knowledge, with a written evaluation for each candidate.",
      },
      {
        title: "Leadership search",
        body: "Direct search for engineering managers, architects and technology heads, assessed on technical judgement and leadership record.",
      },
      {
        title: "Niche-skill search",
        body: "Targeted search for scarce skills, including SAP, ServiceNow, Salesforce and Microsoft Dynamics 365 consultants, AI/ML engineers and mobile specialists.",
      },
      {
        title: "Candidate reports",
        body: "A structured profile for each shortlisted candidate covering skills evidence, assessment results, notice period and expectations.",
      },
    ],
    engagement: [
      {
        title: "Define the role",
        body: "We agree the responsibilities, must-have skills, seniority, compensation range and interview process with your hiring manager.",
      },
      {
        title: "Source and screen",
        body: "Candidates are sourced through direct search and networks, then assessed technically by our engineers before they reach you.",
      },
      {
        title: "Shortlist and interview",
        body: "You receive a short, evidenced shortlist and interview only candidates who have already passed technical screening.",
      },
      {
        title: "Offer and onboarding",
        body: "We support offer negotiation and stay in contact with the candidate through notice period to joining.",
      },
    ],
    tech: [],
    caseStudies: [],
    faqs: [
      {
        q: "How is this different from staff augmentation?",
        a: "Recruitment places permanent employees on your own payroll. Staff augmentation provides engineers employed by INX who work in your team for a defined period.",
      },
      {
        q: "Who carries out the technical screening?",
        a: "Working engineers from INX’s delivery teams assess candidates against the role’s technical requirements. Each candidate you see comes with a written evaluation.",
      },
      {
        q: "Which roles do you recruit for?",
        a: "Software engineers across web, mobile, backend and data, QA and DevOps engineers, enterprise platform consultants, and technology leadership roles such as engineering managers and architects.",
      },
      {
        q: "Can you recruit for roles outside Chennai?",
        a: "Yes. We recruit for roles across India and for remote positions, and we tailor sourcing to the location and working model of the role.",
      },
    ],
  },
  {
    slug: "training-technical-enablement",
    keyword: "corporate technical training",
    metaTitle: "Corporate Technical Training and Platform Enablement",
    metaDescription:
      "Corporate technical training from INX: platform training on SAP, ServiceNow and Salesforce, engineering upskilling, internships and hackathons for your teams.",
    headline: "Training and technical enablement for *the platforms you run*",
    intro:
      "We train teams on the technologies and enterprise platforms they operate, using material built around your systems. Sessions are delivered by practitioners who build on these platforms in client work.",
    problems: [
      {
        title: "A new platform, an untrained team",
        body: "A platform went live, but the people running it learned by trial and error, so tickets pile up and the system is under-used.",
      },
      {
        title: "Generic courses that miss your stack",
        body: "Off-the-shelf training covers features you do not use and skips the configuration, integrations and workflows your teams actually work with.",
      },
      {
        title: "Graduates who need a long ramp-up",
        body: "New hires arrive with theory but little experience of production codebases, version control, testing or team delivery.",
      },
      {
        title: "Ideas that never get explored",
        body: "Teams are absorbed in delivery and have no structured way to test new ideas or technologies against real problems.",
      },
    ],
    deliverables: [
      {
        title: "Corporate technical training",
        body: "Instructor-led programmes on web, mobile, backend, cloud, testing and AI engineering, built around your codebase and standards.",
      },
      {
        title: "Platform training",
        body: "Role-based training on SAP, ServiceNow, Salesforce, Microsoft Dynamics 365 and other platforms for end users, administrators and developers.",
      },
      {
        title: "Internships",
        body: "Structured internships in which students work on real engineering tasks under mentorship, with defined learning goals and reviews.",
      },
      {
        title: "Hackathons",
        body: "Hackathons designed around your business problems, with problem statements, mentors, judging criteria and a written summary of outcomes.",
      },
      {
        title: "Training materials and assessments",
        body: "Exercises, reference guides and practical assessments that participants keep, so learning continues after the sessions end.",
      },
    ],
    engagement: [
      {
        title: "Skills assessment",
        body: "We assess the team’s current skills against the systems they operate and agree the learning outcomes the programme must achieve.",
      },
      {
        title: "Curriculum design",
        body: "A curriculum and hands-on exercises are built around your platforms, configurations and real workflows.",
      },
      {
        title: "Delivery",
        body: "Sessions run on site or remotely, combining instruction with practical labs and reviews of participants’ work.",
      },
      {
        title: "Assessment and follow-up",
        body: "Participants complete practical assessments, and you receive a report on progress with recommendations for further development.",
      },
    ],
    tech: [
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "Java",
      "SAP",
      "ServiceNow",
      "Salesforce",
      "Microsoft Dynamics 365",
      "AWS",
    ],
    caseStudies: [],
    faqs: [
      {
        q: "Is training tailored to our systems?",
        a: "Yes. We review your platforms, configuration and workflows before designing the curriculum, so exercises reflect the work your teams do every day.",
      },
      {
        q: "Who delivers the training?",
        a: "Practitioners who build on these technologies in client engagements. That keeps the material grounded in how systems are configured and operated in production.",
      },
      {
        q: "Can training run on site or remotely?",
        a: "Both. Sessions can run at your premises, at our Chennai office or remotely, and programmes can combine formats.",
      },
      {
        q: "How do internships and hackathons work?",
        a: "Internships pair students with mentors on real engineering tasks against defined learning goals. Hackathons are built around problem statements you provide, with mentors, judging criteria and a summary of the ideas worth taking forward.",
      },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

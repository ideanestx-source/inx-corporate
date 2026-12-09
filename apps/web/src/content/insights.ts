import { CORPORATE_INSIGHTS } from "./insightsCorporate";
import type { Insight } from "./types";

/** Migrated from the live site and rewritten; approved by Sai (D55). */
const MIGRATED: Insight[] = [
  {
    slug: "saas-multi-tenancy-architecture-decisions",
    legacySlug: "saas-multi-tenancy-architecture-decisions",
    title: "SaaS multi-tenancy: the architecture decisions that compound",
    description:
      "Tenant isolation, configuration, noisy neighbours and migration paths: the early multi-tenancy decisions that set a SaaS platform’s cost and ceiling.",
    keyword: "SaaS multi-tenancy architecture",
    category: "Architecture",
    published: "2025-05-01",
    readMinutes: 3,
    practices: ["technology-consulting", "custom-software-development"],
    body: [
      {
        type: "p",
        text: "Multi-tenancy is the defining architectural problem of a SaaS product. The way a platform isolates tenant data, models tenant configuration and contains tenant load determines its operating cost, its compliance posture and the point at which it stops scaling. Those decisions are usually made early, under delivery pressure, before anyone knows how customers will actually use the product. Every tenant added afterwards builds on them, so a weak choice does not stay small. It compounds.",
      },
      { type: "h2", text: "Tenant isolation: three strategies, three sets of trade-offs" },
      {
        type: "p",
        text: "There are three established ways to separate tenants, and each moves cost and risk to a different place.",
      },
      {
        type: "ul",
        items: [
          "Shared database, shared schema. Every row carries a tenant identifier. This is the cheapest model while tenant numbers are low, but proving that one tenant can never read another’s data depends on application-level controls that must be maintained and audited across the entire codebase.",
          "Shared database, schema per tenant. Logical isolation is stronger and infrastructure cost stays moderate. The price is migration complexity: a change that runs once on a shared schema has to run against every tenant schema, and that work grows with the customer base. The migration strategy should exist before the first tenant schema does.",
          "Database per tenant. Infrastructure cost is highest, isolation is strongest, and the compliance story is the simplest to tell an auditor.",
        ],
      },
      {
        type: "p",
        text: "Many mature platforms end up with a hybrid: dedicated infrastructure for enterprise customers who require it, shared infrastructure for smaller accounts. It adds operational complexity, but it aligns the architecture with how the product is sold. The important point is that the choice should be deliberate and documented, with the conditions that would trigger a change written down alongside it.",
      },
      { type: "h2", text: "Tenant configuration is a system, not a list of flags" },
      {
        type: "p",
        text: "Configuration tends to begin as a handful of switches and grow until it needs its own engineering attention. Feature flags, usage limits, custom domains, branding, integration credentials and notification preferences accumulate one at a time. Values migrate from environment variables to database columns, and from database columns to an admin screen, with no model constraining what can be configured or how settings interact.",
      },
      {
        type: "p",
        text: "The more durable approach is to treat configuration as a first-class subsystem from the start. Define its categories, how it is versioned, how it relates to feature flags and how it is observed in production. Every change should be traceable to the tenant, the person who made it and the time it was made, because a configuration error changes what a customer sees as directly as a code defect does.",
      },
      { type: "h2", text: "Contain the noisy neighbour by design" },
      {
        type: "p",
        text: "On shared infrastructure, one tenant generating unusual load can degrade service for everyone else. The cause may be legitimate growth, a runaway automated process or a misconfigured integration; the effect on other customers is the same. Containment therefore belongs in the design, not in the incident runbook.",
      },
      {
        type: "ul",
        items: [
          "Per-tenant rate limits on API endpoints.",
          "Per-tenant prioritisation in background job queues.",
          "Per-tenant query timeouts and resource limits in the database.",
        ],
      },
      {
        type: "p",
        text: "These controls look like premature optimisation until the first incident. Teams that skip them end up adding them reactively, under pressure, while customers are already affected. Building them in early costs little and turns a platform-wide outage into a contained problem with one tenant.",
      },
      { type: "h2", text: "Design the migration path before you need it" },
      {
        type: "p",
        text: "Tenancy models change as the business changes, and the movement runs in both directions. A shared-schema product may need to move enterprise customers onto dedicated infrastructure to satisfy their compliance requirements. A database-per-tenant product may need to consolidate when per-tenant infrastructure no longer fits the price the market will pay.",
      },
      {
        type: "p",
        text: "Either migration means moving production data, changing application code and keeping the service available throughout. How expensive it is depends on choices made long before: how data is structured, how tenant identifiers are referenced across the codebase, and whether the move can run incrementally, tenant by tenant, rather than as a single high-risk batch. Keeping tenant context explicit and centralised, rather than scattered through queries and services, is what makes an incremental migration possible later.",
      },
      {
        type: "p",
        text: "Designing for migration at the outset is a modest, bounded cost. Deferring it does not remove the cost; it postpones the discovery of how large it has become.",
      },
      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "Multi-tenancy decisions are architecture decisions with a long tail. Choose an isolation model deliberately and record why, model configuration as a subsystem with an audit trail, build tenant-level load controls before the first incident, and keep a migration path open. Each of these is inexpensive when the platform is young and costly to retrofit once it carries real customers.",
      },
    ],
  },
  {
    slug: "mvp-to-production-the-transition-no-one-plans-for",
    legacySlug: "mvp-to-production-the-transition-no-one-plans-for",
    title: "MVP to production: the transition no one plans for",
    description:
      "An MVP tests a hypothesis; a production system serves customers. Why the move between them needs its own architectural review and plan.",
    keyword: "MVP to production",
    category: "Product",
    published: "2025-06-01",
    readMinutes: 3,
    practices: ["custom-software-development", "technology-consulting", "quality-engineering"],
    body: [
      {
        type: "p",
        text: "The move from MVP to production is the most underestimated phase in product development. Teams plan the MVP carefully and plan the features that will follow launch, but they rarely plan the transition between the two. It is assumed to happen on its own. It does not. An MVP exists to test a hypothesis under forgiving conditions: few users, light operational demands, modest reliability expectations. A production system has to meet very different requirements, and the architecture that served the experiment may or may not serve the business.",
      },
      { type: "h2", text: "Why MVP architecture rarely carries production load" },
      {
        type: "p",
        text: "An MVP is optimised for the speed of learning, and that is the correct goal at that stage. The shortcuts that make it fast to build are also what make it expensive to carry forward. A data model shaped around a small group of test users may not hold up under a real customer base. A deployment in a single region may not serve users spread across several continents. Neither was a mistake when it was made; each becomes a constraint once the product succeeds.",
      },
      {
        type: "p",
        text: "The cost is not spread evenly. Some MVP decisions are perfectly sound for production; others are foundational constraints that everything else will sit on. Telling the two apart is the job of a deliberate review, held before the first post-MVP feature sprint begins, that classifies each major component as keep, extend or replace.",
      },
      { type: "h2", text: "The MVP decisions that become production constraints" },
      {
        type: "p",
        text: "The same areas tend to surface in every transition review.",
      },
      {
        type: "ul",
        items: [
          "Data model: a schema built for validation may not represent the complexity of production data.",
          "Authentication: a simplified sign-in flow may not support the single sign-on that enterprise customers require.",
          "Tenancy: single-tenant assumptions can require significant restructuring once the product must serve many customers from one platform.",
          "Infrastructure: what runs comfortably at MVP scale may need re-architecture for production load, and retrofitting scale is harder than designing for it.",
          "Third-party dependencies: integrations that were adequate for validation may not meet production service levels.",
        ],
      },
      {
        type: "p",
        text: "Every one of these grows more expensive with the amount of work built on top of it. A schema problem found at the transition is a schema migration. The same problem found after years of feature development can touch every data access path in the codebase.",
      },
      { type: "h2", text: "Plan the transition as its own engineering phase" },
      {
        type: "p",
        text: "The governing principle is to treat the MVP and the production product as separate engineering efforts. The MVP produces evidence about what production must do; it is not a first draft of the production system. The transition is therefore a structured phase in its own right, not one more sprint in the MVP cadence. It should produce:",
      },
      {
        type: "ul",
        items: [
          "An architectural review of each major MVP decision against production requirements.",
          "A transition plan that sequences the required architectural changes ahead of new production features.",
          "A migration strategy for existing MVP data and users.",
          "A reliability plan for the production system.",
          "A testing approach that validates the production architecture before it serves the full customer base.",
        ],
      },
      {
        type: "p",
        text: "This phase delivers no visible features and delays capabilities the business is asking for, which is why it is so often skipped. Skipping it does not save the cost. It converts a bounded, one-time transition cost into structural debt that compounds with every feature added on top of the unexamined foundation.",
      },
      { type: "h2", text: "Rewrite or extend: decide per component, on technical grounds" },
      {
        type: "p",
        text: "Whether to rewrite or extend is one of the most consequential decisions in the transition, and one of the most emotional. The team that built the MVP is invested in it, so a rewrite can feel like a verdict on their work, while extending can feel pragmatic even when the foundation cannot support what comes next.",
      },
      {
        type: "p",
        text: "The decision should rest on engineering evidence. When the effort of working around a component’s constraints approaches the effort of replacing it, replacement is the cheaper path. When the foundation suits production and the constraints are at the edges, extension is right. The review should make an explicit recommendation for each major component rather than one blanket ruling for the whole codebase, and record the reasoning so it can be revisited.",
      },
      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "An MVP that succeeds has done its job; it has not become a production system. Schedule the transition, review every foundational decision against production requirements, sequence architectural work ahead of new features, and make rewrite-or-extend calls component by component. The phase is bounded and plannable. The debt that accumulates without it is neither.",
      },
    ],
  },
  {
    slug: "technical-debt-compounds-faster-than-growth",
    legacySlug: "technical-debt-compounds-faster-than-growth",
    title: "Technical debt compounds faster than growth",
    description:
      "Why technical debt multiplies the cost of every change, why it hides from the people closest to it, and how to make reducing it planned work.",
    keyword: "managing technical debt",
    category: "Engineering",
    published: "2024-11-01",
    readMinutes: 3,
    practices: ["technology-consulting", "quality-engineering", "managed-services"],
    body: [
      {
        type: "p",
        text: "Technical debt does not accumulate in a static system. It compounds against a codebase that keeps growing, so each new feature in a debt-laden system costs more than the one before it. Engineering teams experience this as falling velocity; the business reads it as an execution problem. Both are describing a symptom. The underlying cause is an unmanaged debt load whose carrying cost has come to dominate delivery capacity.",
      },
      { type: "h2", text: "How the compounding works" },
      {
        type: "p",
        text: "Each instance of debt, whether an unrefactored function, a missing abstraction or deferred test coverage, is a small source of friction on its own. In a large, interconnected system it does not stay on its own. It interacts with every component around it and acts as a multiplier on the cost of every change made nearby.",
      },
      {
        type: "p",
        text: "Consider a poorly abstracted module. Any engineer changing adjacent functionality must first understand it completely. As the product grows, more engineers spend more time inside it, and each visit carries a risk of error. The debt has not changed, but its cost has grown with the system around it.",
      },
      { type: "h2", text: "Where debt comes from, and why location matters more" },
      {
        type: "p",
        text: "Most debt is not the product of negligence. It comes from decisions that were correct when they were made and stopped being correct as the system grew: a schema designed for the data volumes of its day, an abstraction built for a few use cases that is now stretched across many. Common sources include:",
      },
      {
        type: "ul",
        items: [
          "Early optimisation that hard-codes assumptions growth later breaks.",
          "Abstractions deferred until the duplication became structural.",
          "Workarounds whose original constraints have gone while their effects remain.",
          "Dependency upgrades postponed until they became security or compatibility problems.",
          "Gaps in test coverage that make refactoring too risky to attempt.",
        ],
      },
      {
        type: "p",
        text: "Where debt sits matters more than how it arrived. Debt in heavily trafficked code compounds quickly; debt in code that is rarely touched may never compound at all. Triage should therefore be positional, ordered by how often the surrounding code changes, not by the age of the problem.",
      },
      { type: "h2", text: "Why debt becomes invisible" },
      {
        type: "p",
        text: "Familiarity hides debt. Engineers who have worked in a codebase for years adapt around it. They know which functions are dangerous, which tests can be ignored and which areas need an extra reviewer, and they stop registering the cost of those habits.",
      },
      {
        type: "p",
        text: "New engineers feel the debt most clearly, but they are the least positioned to argue for change. That makes onboarding a useful instrument: when time to productivity for new engineers is longer than the size of the codebase would suggest, the gap is a reliable signal of aggregate debt load.",
      },
      { type: "h2", text: "The velocity tax and how to measure it" },
      {
        type: "p",
        text: "The cost of debt is displaced in time. A shortcut taken in this sprint is paid for in later sprints, as slower delivery, more defects and longer reviews. Planning that looks only one sprint ahead never sees the bill, so the cost is always someone else’s problem. It shows up as longer code review cycles, higher defect rates from changes made without full understanding of the system, and rising incident rates as accumulated edge cases reach production.",
      },
      {
        type: "p",
        text: "These effects are measurable; most teams simply do not connect them to their cause. Making debt visible begins with turning the tacit knowledge of experienced engineers into a structured record. The aim is a prioritised map of debt by impact, not exhaustive documentation.",
      },
      {
        type: "ul",
        items: [
          "Track code review time by module.",
          "Map defect origins to source modules over rolling quarters.",
          "Record the areas engineers avoid or treat with extra caution.",
          "Compare time to change for representative tasks in debt-heavy and clean areas.",
          "Identify the dependencies that block refactoring, since they often dictate the order of reduction.",
        ],
      },
      { type: "h2", text: "Make debt reduction planned work" },
      {
        type: "p",
        text: "Opportunistic refactoring is inconsistent. It gravitates to debt engineers find interesting rather than debt whose removal most improves delivery, and it loses to feature work every time, because its cost is visible today while the cost of inaction is deferred. Debt reduction that is not scheduled is not planned; it is hoped for.",
      },
      {
        type: "p",
        text: "The structural answer is a protected share of engineering capacity in every sprint, allocated to debt by measured impact rather than preference. Without that protection, feature demand will always displace reduction work, and the multiplier keeps growing.",
      },
      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "Technical debt is a multiplier, not a backlog item. Locate it by where it costs the most, measure it through review time, defect origins and onboarding, and reduce it through capacity that is reserved and prioritised. Teams that do this keep delivery speed proportional to the size of the system. Teams that do not watch each feature cost more than the last.",
      },
    ],
  },
  {
    slug: "staff-augmentation-vs-outsourcing",
    legacySlug: "staff-augmentation-vs-outsourcing",
    title: "Staff augmentation vs outsourcing: which model fits",
    description:
      "Augmentation adds capacity under your management; outsourcing transfers a defined scope. How to choose by locating the real gap in your team.",
    keyword: "staff augmentation vs outsourcing",
    category: "Teams",
    published: "2025-03-01",
    readMinutes: 3,
    practices: ["staff-augmentation", "dedicated-teams"],
    body: [
      {
        type: "p",
        text: "Staff augmentation and outsourcing both add engineering capacity from outside the organisation, but they solve different problems. Augmentation places external engineers inside your team, working under your management. Outsourcing hands responsibility for delivering a defined scope to an external team. Choosing between them should start with a question that is often skipped: where, exactly, is the gap in your engineering capability?",
      },
      { type: "h2", text: "What each model actually provides" },
      {
        type: "p",
        text: "Augmentation provides engineering capacity without management capability. You keep control of architecture, priorities and standards, and the added engineers work to them. It suits organisations with strong technical direction and too few hands to execute it. It fails when the real shortage is management.",
      },
      {
        type: "p",
        text: "Outsourcing provides delivery capability for a defined scope. You specify the outcome, and the external team is accountable for achieving it. It works when requirements are clear and the external team is capable. It struggles when requirements are vague, when internal stakeholders are slow to decide, or when the scope is so entangled with internal systems that it needs constant coordination.",
      },
      {
        type: "p",
        text: "The diagnostic is straightforward. If management is the bottleneck, more engineers will not relieve it. If direction and requirements are sound and only execution capacity is short, augmentation will help.",
      },
      { type: "h2", text: "When augmentation fails" },
      {
        type: "p",
        text: "Augmentation tends to fail for structural reasons rather than because of the engineers involved.",
      },
      {
        type: "ul",
        items: [
          "Internal leads are already at capacity, so new engineers add management load without adding management capability.",
          "Ramp-up on the codebase draws on the time of the very engineers whose work the augmentation was meant to accelerate.",
          "Processes and tooling were never set up to include remote or external team members.",
          "The need is really a discrete deliverable with an end date, not ongoing capacity.",
        ],
      },
      {
        type: "p",
        text: "When an augmentation engagement disappoints, the cause is often attributed to the quality of the engineers. More often it lies in management overhead, onboarding cost or process friction that existed before anyone joined.",
      },
      { type: "h2", text: "When outsourcing fails" },
      {
        type: "p",
        text: "Outsourcing transfers responsibility for delivery. It does not transfer responsibility for decisions, which stays with the client. Two failure patterns follow from forgetting that.",
      },
      {
        type: "p",
        text: "The first is starting delivery before requirements are specified. The result is either a product that misses the real need or a timeline that stretches as requirements settle mid-build. The second is slow decision-making on the client side. When answers do not arrive, the external team must either stall or proceed on assumptions. Wrong assumptions mean rework, and rework costs more the further development has gone. Outsourcing succeeds when the client can make decisions at the pace delivery requires.",
      },
      { type: "h2", text: "What to settle before either engagement starts" },
      {
        type: "p",
        text: "Most of the failures above can be predicted, and prevented, before a contract is signed. A short readiness check, written down and agreed by both sides, removes much of the ambiguity that later turns into friction.",
      },
      {
        type: "ul",
        items: [
          "Who owns architecture and technical standards, and who can change them.",
          "Who makes product decisions, and how quickly answers are expected.",
          "How external engineers are onboarded: access, documentation, environments and a named point of contact.",
          "What done means for each piece of work, and how it is reviewed and accepted.",
          "How knowledge is captured and handed back when the engagement ends.",
        ],
      },
      {
        type: "p",
        text: "If these questions cannot be answered yet, that is itself useful information. It usually points to a management or requirements gap that neither model will close on its own.",
      },
      { type: "h2", text: "Choosing the right model" },
      {
        type: "p",
        text: "Locate the gap, then match the model to it.",
      },
      {
        type: "ul",
        items: [
          "A capacity gap under capable existing management: choose augmentation.",
          "A delivery gap for a defined scope with defined outcomes: choose outsourcing.",
          "A gap in both capacity and management: neither model solves it on its own, and the engagement design should say so plainly.",
        ],
      },
      {
        type: "p",
        text: "Hybrid arrangements are often the honest answer. An external team takes delivery responsibility for a clearly bounded scope while working closely enough with internal engineers to transfer knowledge as it goes, so the organisation ends the engagement more capable than it began. Whatever the structure, it should be designed around the organisation’s actual situation, documented in terms of who decides what, and not inherited from a standard contract template.",
      },
      { type: "h2", text: "Conclusion" },
      {
        type: "p",
        text: "The choice between augmentation and outsourcing is not a question of cost or preference. It is a diagnosis. Identify whether you are short of capacity, of delivery ownership or of management, be candid about decision speed on your side, and choose the model, or combination, that addresses the gap you actually have.",
      },
    ],
  },
];

/** All articles; pages sort by `published` where order matters. */
export const INSIGHTS: Insight[] = [...CORPORATE_INSIGHTS, ...MIGRATED];

export const getInsight = (slug: string) => INSIGHTS.find((p) => p.slug === slug);

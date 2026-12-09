import type { Block, Insight } from "./types";

/**
 * "IDEANEST X Insights: 10 Corporate Articles", supplied and approved by Sai on 2026-12-09 (D55).
 * Text as supplied; each article's closing takeaway is shown as a pull quote.
 */
const p = (text: string): Block => ({ type: "p", text });
const h = (text: string): Block => ({ type: "h2", text });
const takeaway = (text: string): Block[] => [h("The takeaway"), { type: "quote", text }];

const words = (b: Block[]) =>
  b.reduce((n, x) => n + ("text" in x ? x.text : x.items.join(" ")).split(/\s+/).length, 0);

type Draft = Omit<Insight, "legacySlug" | "readMinutes" | "published">;
const article = (a: Draft): Insight => ({
  ...a,
  legacySlug: a.slug,
  published: "2026-12-09",
  readMinutes: Math.max(2, Math.round(words(a.body) / 220)),
});

export const CORPORATE_INSIGHTS: Insight[] = [
  article({
    slug: "software-architecture-before-development",
    title: "Why software architecture should come before development",
    description:
      "Why software architecture is a business decision, and how a well-designed technical foundation supports scalability, performance and long-term product growth.",
    keyword: "software architecture before development",
    category: "Architecture",
    practices: ["technology-consulting", "custom-software-development"],
    body: [
      p("Software development is often measured by how quickly a product can be delivered. However, speed without direction can create technical decisions that become expensive to reverse. One of the most overlooked aspects of software development is architecture. Before development begins, businesses need to understand how their systems will operate, how information will move, how components will interact and how the platform will evolve as requirements change."),
      h("Architecture is a business decision"),
      p("Software architecture is not simply a technical diagram. It defines the structural foundation of a digital product. It influences development costs, performance, security, maintainability, integration capabilities and the ability to introduce new functionality. A poorly structured application may perform adequately during its initial launch but encounter difficulties when user volumes increase, business processes become more complex or additional integrations are introduced. These challenges often result in redevelopment, operational disruption and increased maintenance expenditure."),
      h("Start with business requirements"),
      p("An effective architecture begins with understanding the business rather than selecting a technology stack. Important considerations include the business problem the platform must solve; expected users, workloads and transaction volumes; data ownership, access and security requirements; integration with existing applications; expected product expansion; and operational and maintenance requirements. These considerations help determine whether a modular monolith, microservices architecture, cloud-native platform or another approach is appropriate."),
      h("Avoid unnecessary complexity"),
      p("Scalable architecture does not automatically mean adopting the most sophisticated technology. Microservices, distributed infrastructure and complex cloud environments can introduce operational overhead when the product does not require them. The objective should be to build an architecture that meets current requirements while providing a practical path for future growth."),
      h("Engineering for long-term value"),
      p("A well-designed system should be understandable, maintainable and adaptable. It should allow development teams to introduce improvements without repeatedly rebuilding foundational components. Architecture decisions made early can influence the economics of a software product for years."),
      ...takeaway("Good software engineering is not about writing more code. It is about making the right decisions before the code is written."),
    ],
  }),
  article({
    slug: "building-ai-into-business-operations",
    title: "Moving beyond AI experiments: building AI into business operations",
    metaTitle: "Building AI into business operations, beyond experiments",
    description:
      "How businesses can move beyond AI experiments and build artificial intelligence into real operational workflows with measurable business objectives.",
    keyword: "AI in business operations",
    category: "AI & Automation",
    practices: ["ai-intelligent-automation"],
    body: [
      p("Artificial intelligence has moved from experimental technology into mainstream business discussions. Organisations are exploring AI for customer support, document processing, research, sales operations, reporting and internal productivity. Yet adopting an AI tool and transforming a business process are two different things. The real opportunity lies in integrating AI into workflows where it can produce useful, repeatable outcomes."),
      h("The problem with disconnected AI adoption"),
      p("Many organisations introduce AI through isolated tools. Employees use separate applications to generate content, analyse documents or automate individual tasks. Although these tools may improve personal productivity, they do not necessarily create an integrated business capability. Information remains distributed. Teams continue performing manual handovers. Decisions still depend on fragmented data. The result is AI adoption without meaningful operational transformation."),
      h("Start with the workflow"),
      p("A successful AI initiative begins by identifying a process that is repetitive, information-intensive or dependent on manual interpretation. Potential applications include extracting information from business documents, classifying incoming enquiries, supporting customer service operations, summarising internal reports, enriching and qualifying sales leads, and routing requests to the appropriate teams. The workflow should be mapped before introducing AI."),
      h("AI requires more than a model"),
      p("A production-ready AI system typically involves data collection and preparation; model selection and configuration; context retrieval and business knowledge integration; workflow orchestration; human review and approval; and monitoring, evaluation and exception handling. Technologies such as large language models, retrieval-augmented generation, APIs and automation platforms can work together to deliver these capabilities. However, sensitive decisions should retain appropriate human oversight."),
      h("Measure operational impact"),
      p("AI performance should be evaluated through business metrics rather than model demonstrations. Useful measurements include processing time, manual intervention, accuracy, exception rates, cost per transaction and employee productivity. The objective is not to automate everything. It is to identify where intelligent systems can improve consistency, efficiency and decision-making."),
      ...takeaway("AI becomes valuable when it is embedded into the way an organisation operates, not when it exists as another disconnected application."),
    ],
  }),
  article({
    slug: "hidden-cost-of-disconnected-business-systems",
    title: "The hidden cost of disconnected business systems",
    description:
      "How disconnected business applications create operational inefficiency, and why system integration is essential for reliable information flow and visibility.",
    keyword: "disconnected business systems",
    category: "Engineering",
    practices: ["enterprise-applications", "custom-software-development"],
    body: [
      p("As organisations grow, they naturally adopt more software. One application manages customer relationships. Another handles finance. A separate platform manages inventory, operations, communication or reporting. Individually, these applications may perform their intended functions. Collectively, they can create a fragmented technology environment."),
      h("When systems do not communicate"),
      p("Disconnected systems force employees to transfer information manually. Customer details are copied between platforms. Reports are assembled using spreadsheets. Teams maintain separate records of the same business activity. This creates several operational risks: duplicate and inconsistent information; delayed reporting; repeated manual work; limited management visibility; increased dependency on individual employees; and greater difficulty maintaining accurate records. The problem is not necessarily the number of applications. It is the absence of reliable information exchange between them."),
      h("Integration is an operational capability"),
      p("Application integration connects systems so that information can move between business functions. Depending on requirements, this may involve APIs, webhooks, middleware, event-driven architecture, scheduled synchronisation or dedicated integration services. For example, when a customer places an order, the relevant information may need to reach inventory, payment processing, fulfilment and reporting systems. Without integration, each department may maintain a separate version of the transaction. With a properly designed integration layer, information can move through defined workflows with appropriate validation and monitoring."),
      h("Design for reliability"),
      p("Integrations should account for more than successful data transfer. Important engineering considerations include authentication and access control; data validation and transformation; retry mechanisms and failure handling; duplicate event prevention; logging and monitoring; and API versioning and compatibility. These controls help ensure that connected systems remain reliable as business requirements evolve."),
      h("Create a connected operating environment"),
      p("The objective is not to replace every existing application. In many cases, the more practical approach is to connect the tools an organisation already uses. This can protect existing investments while improving information accessibility and operational coordination."),
      ...takeaway("A business does not need more software simply because it is growing. It needs its existing systems to work together."),
    ],
  }),
  article({
    slug: "building-saas-products-that-scale",
    title: "Building SaaS products that can scale beyond their first customers",
    metaTitle: "Building SaaS products that scale beyond the first customers",
    description:
      "The engineering and product considerations in building SaaS platforms that support multiple customers, evolving requirements and sustainable growth.",
    keyword: "scalable SaaS product engineering",
    category: "Product",
    practices: ["custom-software-development", "technology-consulting"],
    body: [
      p("Launching a SaaS product is only the beginning of its engineering journey. An application that works for its first customers may encounter new challenges as the customer base expands. Data volumes increase, usage patterns change, integrations multiply and operational expectations become more demanding. Building for growth requires decisions that go beyond the initial feature set."),
      h("Think beyond the first release"),
      p("Early product development often prioritises functionality. Teams focus on delivering the features required to validate the business proposition. That is necessary, but the underlying system must also support future requirements. Important considerations include multi-tenant data architecture; customer-specific configuration; role-based access control; subscription and billing management; usage tracking; audit trails; integration capabilities; and backup and recovery strategies. These capabilities should be considered according to the product's business model and risk profile."),
      h("Multi-tenancy requires careful design"),
      p("A multi-tenant SaaS platform serves multiple organisations through a shared application environment. Its architecture must ensure that each customer can access only the information and resources they are authorised to use. Tenant isolation, permissions, configuration management and data access controls are essential. The implementation may use shared databases with tenant-level separation, separate schemas or dedicated databases depending on security, compliance and operational requirements."),
      h("Performance is not just infrastructure"),
      p("Scaling is frequently misunderstood as increasing server capacity. Infrastructure is only one part of the equation. Database queries, background processing, caching, API design, external dependencies and inefficient business logic can all affect performance. A platform should be monitored and tested against realistic workloads."),
      h("Build a sustainable product foundation"),
      p("A scalable SaaS platform should support ongoing improvements without making every new feature a major engineering exercise. Modular components, automated testing, clear deployment practices and observability help reduce operational friction. Product architecture should also align with pricing, customer onboarding and support processes."),
      ...takeaway("A successful SaaS product is not simply an application with subscription billing. It is a continuously evolving service supported by reliable engineering and operational design."),
    ],
  }),
  article({
    slug: "digital-transformation-operating-model-change",
    title: "Digital transformation is an operating model change, not a software purchase",
    metaTitle: "Digital transformation is an operating model change",
    description:
      "Why successful digital transformation changes business processes, information flow and operational decisions rather than simply buying new technology.",
    keyword: "digital transformation operating model",
    category: "Strategy",
    practices: ["technology-consulting", "enterprise-applications"],
    body: [
      p("Digital transformation is frequently described as the adoption of modern software, cloud platforms or automation tools. However, purchasing technology does not automatically transform an organisation. A business can invest in several advanced applications and continue operating through the same manual processes, disconnected departments and fragmented information. The real transformation occurs when technology changes how work is performed."),
      h("Understand the existing operating model"),
      p("Before introducing new systems, organisations need to understand their current processes. This includes identifying how information enters the organisation; how work moves between departments; where manual intervention occurs; which decisions depend on delayed information; where duplication and operational bottlenecks exist; and which processes create the greatest business risk. Without this understanding, technology projects can simply digitise existing inefficiencies."),
      h("Redesign before automating"),
      p("Consider an approval process that requires several departments to exchange spreadsheets and emails. Introducing automation without reviewing the approval structure may reproduce the same inefficient process in a digital interface. A better approach is to examine the purpose of each approval, establish responsibility, define decision rules and then design an appropriate workflow. Technology should support a better process rather than preserve unnecessary complexity."),
      h("Integration creates operational visibility"),
      p("Transformation becomes more effective when systems share reliable information. Connected applications can help management understand business activity across sales, operations, finance and customer service. This enables more consistent reporting and reduces dependency on manual information collection."),
      h("Transformation should be incremental"),
      p("Large technology programmes can introduce significant cost and organisational disruption. A phased approach often provides better control. Start with a clearly defined business problem, establish measurable objectives, implement the relevant capability and evaluate the result before expanding."),
      h("Measure what changes"),
      p("Successful transformation should be evaluated through outcomes such as reduced process completion time, fewer manual handovers, improved data consistency, better operational visibility, lower administrative effort and improved customer experience."),
      ...takeaway("Digital transformation is not defined by the number of tools an organisation adopts. It is defined by how effectively technology improves the way the organisation works."),
    ],
  }),
  article({
    slug: "product-discovery-before-building",
    title: "Why product discovery is essential before building a digital product",
    metaTitle: "Why product discovery comes before building a digital product",
    description:
      "How product discovery helps businesses validate requirements, reduce development uncertainty and build a stronger foundation for software investment.",
    keyword: "product discovery",
    category: "Product",
    practices: ["ui-ux-design", "technology-consulting"],
    body: [
      p("A software product can be technically successful and still fail to solve the problem it was intended to address. This often happens when development begins before the business has sufficiently understood its users, requirements and commercial objectives. Product discovery helps reduce this uncertainty."),
      h("The difference between an idea and a product requirement"),
      p("An idea describes a desired outcome. A product requirement explains what needs to happen, who needs it, why it matters and how success will be evaluated. For example, a business may request a customer portal. However, the actual requirement may involve reducing support enquiries, improving document access or providing customers with real-time transaction visibility. These objectives lead to different product decisions."),
      h("Establish the problem first"),
      p("Effective discovery should investigate target users and their responsibilities; existing workflows and pain points; business objectives; functional requirements; integration dependencies; data and security considerations; operational constraints; and commercial expectations. Stakeholder discussions, process mapping and requirement analysis help establish a shared understanding."),
      h("Define the solution before committing to development"),
      p("Once the problem is understood, teams can evaluate potential solutions. This may include user journeys, wireframes, system architecture, technical feasibility assessments and implementation planning. The purpose is not to create unnecessary documentation. It is to make important decisions before they become expensive development changes."),
      h("Reduce uncertainty, not ambition"),
      p("Discovery does not eliminate every risk. New requirements may emerge, assumptions may change and technical constraints may become apparent. However, a structured discovery process creates a stronger starting point and makes trade-offs more transparent."),
      h("Connect discovery to measurable outcomes"),
      p("Every product initiative should have a clear definition of success. That may involve reducing processing time, improving conversion, increasing customer adoption, replacing manual work or enabling a new revenue model."),
      ...takeaway("The most important work in software development often happens before development begins. Understanding the problem is the first step towards building the right solution."),
    ],
  }),
  article({
    slug: "technical-debt-cost-of-short-term-decisions",
    title: "Technical debt: the long-term cost of short-term engineering decisions",
    metaTitle: "Technical debt: the cost of short-term engineering decisions",
    description:
      "Learn how technical debt develops, why it affects business performance and how organisations can manage engineering quality without slowing product development.",
    keyword: "technical debt",
    category: "Engineering",
    practices: ["quality-engineering", "custom-software-development"],
    body: [
      p("Technical debt is often treated as an internal engineering concern. In reality, it can directly affect business performance. When software is developed under pressure, teams may introduce shortcuts, duplicate logic, weak documentation or tightly coupled components. These decisions may accelerate initial delivery but create additional work in the future."),
      h("How technical debt accumulates"),
      p("Technical debt can emerge through repeatedly postponing necessary refactoring; building features without understanding existing dependencies; maintaining inconsistent coding standards; introducing temporary workarounds that become permanent; using unsupported or outdated dependencies; lacking automated testing; and accumulating undocumented business logic. Not every shortcut is bad. Some trade-offs are reasonable when they are understood and deliberately managed. The problem arises when the organisation loses visibility into those trade-offs."),
      h("Why businesses should care"),
      p("Technical debt can increase the time required to introduce new functionality. It may also make defects harder to identify, increase maintenance costs and create dependency on a small number of developers who understand undocumented systems. Over time, the organisation can spend more effort maintaining existing software and less effort improving its products."),
      h("Managing debt requires prioritisation"),
      p("Not every technical issue requires immediate correction. Engineering teams should assess technical debt based on its impact. High-priority issues may include security vulnerabilities, data integrity risks, recurring production failures and components that block critical business improvements. Lower-priority refactoring can be scheduled alongside planned feature development."),
      h("Establish engineering discipline"),
      p("Practical measures include code reviews, automated testing, dependency management, technical documentation, monitoring and error tracking, regular architecture reviews and dedicated time for maintenance. These practices make software easier to maintain without requiring constant redevelopment."),
      ...takeaway("Technical debt is not simply messy code. It is a business liability when it limits the organisation's ability to change, operate and grow."),
    ],
  }),
  article({
    slug: "business-process-automation-opportunities",
    title: "Business process automation: identifying the right opportunities",
    description:
      "Learn how to identify suitable business automation opportunities, design reliable workflows and measure the operational value of automation initiatives.",
    keyword: "business process automation",
    category: "AI & Automation",
    practices: ["ai-intelligent-automation", "enterprise-applications"],
    body: [
      p("Automation is frequently introduced as a way to reduce repetitive work. However, effective automation requires more than connecting applications or writing scripts. It requires a clear understanding of the process being automated."),
      h("Not every manual process should be automated"),
      p("Some processes are manual because they involve complex judgement, exceptions or human relationships. Automating these processes without understanding their purpose can introduce new risks. The first step should be to identify activities that are repetitive, rules-based, high-volume or dependent on predictable information exchange. Examples include lead distribution, document classification, internal approval routing, data synchronisation, scheduled reporting, customer notifications and routine record updates."),
      h("Map the workflow"),
      p("Before implementation, document the process from beginning to end. Identify the trigger, input data, business rules, responsible parties, expected output and possible exceptions. This helps determine which tasks can be automated and where human review remains necessary."),
      h("Choose the right automation approach"),
      p("Depending on the workflow, implementation may involve API-based integrations, workflow automation platforms, event-driven systems, robotic process automation, AI-assisted classification and extraction, or custom business applications. The right solution depends on complexity, reliability requirements, integration availability and expected volume."),
      h("Design for failure"),
      p("A reliable automation system should not assume that every operation will succeed. External APIs may become unavailable. Data may be incomplete. Authentication may expire. A workflow may encounter unexpected input. Appropriate error handling, retries, logging, alerts and manual recovery paths are essential."),
      h("Measure the outcome"),
      p("Automation should be assessed against the process it replaces or improves. Relevant indicators include processing time, manual steps removed, exception rates, operational cost and consistency. A successful automation initiative should produce measurable operational improvement without creating additional maintenance complexity."),
      ...takeaway("Good automation does not simply make a process faster. It makes the process more consistent, observable and manageable."),
    ],
  }),
  article({
    slug: "security-by-design-digital-products",
    title: "Security by design: building trust into digital products",
    description:
      "Understand how security by design strengthens digital products through access control, data protection, secure architecture and continuous monitoring.",
    keyword: "security by design",
    category: "Security",
    practices: ["quality-engineering", "managed-services"],
    body: [
      p("Security should not be treated as a final checklist before a software product goes live. It is a foundational consideration that influences architecture, development practices, infrastructure and daily operations. As digital products handle increasing amounts of business and customer information, security decisions become closely connected to organisational trust."),
      h("Security starts with understanding risk"),
      p("Different products have different security requirements. A public information website does not have the same risk profile as a financial application, healthcare platform or enterprise system containing confidential business records. Security planning should consider information being collected and stored; user roles and access permissions; external integrations; sensitive business operations; infrastructure exposure; data retention requirements; and applicable legal and regulatory obligations."),
      h("Build protection into the architecture"),
      p("Security controls should be integrated into the system design. Common practices include strong authentication, role-based access control, secure session management, encryption in transit and appropriate encryption at rest, input validation, secure API authentication, secrets management, audit logging, and backup and recovery planning. These controls should be selected according to the application's actual risk profile."),
      h("Security is a continuous process"),
      p("A product's security requirements do not end at launch. Dependencies change, vulnerabilities are discovered and new integrations introduce additional attack surfaces. Regular updates, vulnerability assessments, monitoring and incident response procedures help maintain security over time."),
      h("Balance security and usability"),
      p("Security controls should protect systems without unnecessarily obstructing legitimate users. The objective is to establish appropriate safeguards while maintaining a practical user experience."),
      ...takeaway("Trust is part of product quality. Security must be considered throughout the software lifecycle, not added after the product has been built."),
    ],
  }),
  article({
    slug: "build-vs-buy-technology-investment",
    title: "Build vs buy: making the right technology investment decision",
    description:
      "How to decide whether to build custom software, buy an existing platform or combine both, based on operational requirements and long-term value.",
    keyword: "build vs buy software",
    category: "Strategy",
    practices: ["technology-consulting", "enterprise-applications"],
    body: [
      p("Every organisation eventually faces a technology investment decision: should it purchase an existing platform, develop a custom solution or integrate several tools? There is no universal answer. The right decision depends on the business process, competitive differentiation, available products, integration requirements and long-term ownership costs."),
      h("When buying makes sense"),
      p("Commercial software is often appropriate when the requirement is standard and well supported by established platforms. Examples may include accounting, email, basic CRM, collaboration and common administrative functions. Purchasing an existing solution can reduce initial development effort and provide access to maintained functionality. However, subscription costs, licensing restrictions, customisation limitations and vendor dependency should be evaluated."),
      h("When custom development makes sense"),
      p("Custom software becomes relevant when the business has specific workflows that existing products cannot support effectively. It may also be justified when the software itself is part of the organisation's competitive advantage or commercial offering. Custom development provides greater control over functionality, architecture, integrations and product direction. However, it introduces responsibility for development, maintenance, security and ongoing investment."),
      h("Consider the total cost of ownership"),
      p("Initial pricing rarely tells the complete story. A proper evaluation should include licensing and subscription expenditure; implementation costs; integration requirements; data migration; training and operational changes; maintenance and support; infrastructure expenditure; future customisation; and vendor dependency and exit costs."),
      h("Hybrid solutions are often practical"),
      p("Many businesses do not need to build everything from scratch. An organisation may use an established CRM, develop a custom customer portal and connect both through an integration layer. This approach can preserve the benefits of existing platforms while supporting unique business requirements."),
      h("Make the decision strategically"),
      p("The objective should not be to maximise custom development or minimise software expenditure. It should be to identify which capabilities are strategically important, which can be purchased efficiently and where integration creates the greatest value."),
      ...takeaway("The best technology investment is not necessarily the most advanced or the least expensive. It is the solution that supports the business effectively over its expected lifecycle."),
    ],
  }),
];

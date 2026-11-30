export type Industry = { slug: string; name: string; blurb: string; icon: string };

/**
 * Eight industries from the brief. Each line says what INX builds there, not who it built it for.
 * Sai keeps all eight (D11); per-industry use cases are still to come.
 */
export const INDUSTRIES: Industry[] = [
  {
    slug: "saas",
    icon: "cloud",
    name: "SaaS",
    blurb:
      "Multi-tenant platforms, billing and the performance work that keeps them fast as they grow.",
  },
  {
    slug: "logistics",
    icon: "truck",
    name: "Logistics",
    blurb:
      "Dispatch, live tracking and route planning for fleets, warehouses and last-mile operators.",
  },
  {
    slug: "retail-ecommerce",
    icon: "shopping-cart",
    name: "Retail & eCommerce",
    blurb: "Storefronts, order management and inventory that stays in step across every channel.",
  },
  {
    slug: "hospitality",
    icon: "utensils",
    name: "Hospitality",
    blurb: "Ordering, kitchen and multi-location operations, with one view of every site.",
  },
  {
    slug: "healthcare-technology",
    icon: "stethoscope",
    name: "Healthcare Technology",
    blurb: "Clinical and administrative systems built around audit trails and regulated data.",
  },
  {
    slug: "fintech",
    icon: "landmark",
    name: "FinTech",
    blurb: "Compliance workflows, payments and reporting, with tenant isolation designed in.",
  },
  {
    slug: "professional-services",
    icon: "briefcase",
    name: "Professional Services",
    blurb: "Document intelligence and workflow automation for document-heavy, audit-bound teams.",
  },
  {
    slug: "manufacturing",
    icon: "factory",
    name: "Manufacturing",
    blurb: "ERP, supply chain and maintenance operations, including work orders on Infor MP2.",
  },
];

/** Licensed stand-in photographs per industry (D26, credited at /credits). */
export const INDUSTRY_PHOTO: Record<string, { id: string; alt: string }> = {
  saas: { id: "f120800147", alt: "Server racks in a data centre" },
  logistics: { id: "f202328617", alt: "Container cranes over stacked containers at a port" },
  "retail-ecommerce": { id: "f180612733", alt: "A grocery store aisle with stocked shelves" },
  hospitality: { id: "f116065686", alt: "An open restaurant kitchen with a chef at work" },
  "healthcare-technology": { id: "f67761836", alt: "A hospital ward with beds along the windows" },
  fintech: { id: "f101209626", alt: "A trading screen full of market data" },
  "professional-services": { id: "f55666535", alt: "A contract being signed at a desk" },
  manufacturing: { id: "f116381370", alt: "A car assembly line in a factory" },
};

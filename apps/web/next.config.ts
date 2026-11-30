import type { NextConfig } from "next";

/*
 * 301 redirects for every old URL on the live site (BRIEF.md section 11a). Paths that keep the same
 * address (/services, /case-studies and its four slugs, /insights, the four migrated articles, /about,
 * /industries, /careers, /contact, the legal pages, and two service slugs) need no redirect.
 * Games moved to their own subdomain (brief section 10); the store lives at store.ideanestx.com.
 */
const GAMES = "https://games.ideanestx.com";
const STORE = "https://store.ideanestx.com";

const MOVED: [from: string, to: string][] = [
  ["/work", "/case-studies"],
  ["/products", "/services"],
  ["/games", GAMES],
  ["/labs", "/insights"],
  ["/store", STORE],
  ["/technologies", "/#technology"],
  ["/partnerships", "/about"],
  ["/expertise", "/services"],
  ["/our-process", "/how-we-work"],
  ["/engagement-models", "/how-we-work#models"],
  ["/why-inx", "/about"],
  // Old service slugs.
  ["/services/web-development", "/services/custom-software-development"],
  ["/services/mobile-app-development", "/services/custom-software-development"],
  ["/services/saas-custom-software", "/services/custom-software-development"],
  ["/services/ai-automation", "/services/ai-intelligent-automation"],
  ["/services/game-development", GAMES],
  ["/services/ui-ux-product-design", "/services/ui-ux-design"],
  ["/services/system-integrations", "/services/enterprise-applications"],
  ["/services/dedicated-development-teams", "/services/dedicated-teams"],
  // Old industry slugs.
  ["/industries/saas-development", "/industries/saas"],
  ["/industries/healthcare-software-development", "/industries/healthcare-technology"],
  ["/industries/fintech-software-development", "/industries/fintech"],
  ["/industries/ecommerce-development", "/industries/retail-ecommerce"],
  ["/industries/gaming-software-development", GAMES],
  // Articles not yet migrated go to the Insights index until they are (four are migrated as-is).
  ...[
    "why-operational-context-matters",
    "engineering-discipline-at-scale",
    "deployment-systems-not-release-events",
    "why-internal-tools-fail-adoption",
    "what-to-look-for-custom-software-development-company",
    "when-to-build-custom-software",
    "mvp-development-what-it-actually-means",
    "product-engineering-what-it-means",
    "staff-augmentation-when-it-works",
    "how-to-choose-saas-development-partner",
    "software-development-outsourcing-what-goes-wrong",
  ].map((s): [string, string] => ["/insights/" + s, "/insights"]),
];

const nextConfig: NextConfig = {
  async redirects() {
    return MOVED.map(([source, destination]) => ({ source, destination, statusCode: 301 }));
  },
  cacheComponents: true,
  partialPrefetching: true,
  transpilePackages: ["@inx/brand"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

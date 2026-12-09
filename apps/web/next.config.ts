import type { NextConfig } from "next";

/*
 * 301 redirects for every old URL on the live site (BRIEF.md section 11a). Paths that keep the same
 * address (/services, /case-studies and its four slugs, /insights, the four migrated articles, /about,
 * /industries, /careers, /contact, the legal pages, and two service slugs) need no redirect.
 * Games will move to their own subdomain (brief section 10); the store lives at store.ideanestx.com.
 */
const STORE = "https://store.ideanestx.com";
// games.ideanestx.com is not live yet (D62): old game URLs go to the game-development case study.
const GAME_WORK = "/case-studies/unity-mobile-game-development";

const MOVED: [from: string, to: string][] = [
  ["/work", "/case-studies"],
  ["/products", "/services"],
  ["/games", GAME_WORK],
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
  ["/services/game-development", GAME_WORK],
  ["/services/ui-ux-product-design", "/services/ui-ux-design"],
  ["/services/system-integrations", "/services/enterprise-applications"],
  ["/services/dedicated-development-teams", "/services/dedicated-teams"],
  // Old industry slugs.
  ["/industries/saas-development", "/industries/saas"],
  ["/industries/healthcare-software-development", "/industries/healthcare-technology"],
  ["/industries/fintech-software-development", "/industries/fintech"],
  ["/industries/ecommerce-development", "/industries/retail-ecommerce"],
  ["/industries/gaming-software-development", GAME_WORK],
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

/*
 * Security headers (docs/reference-notes.md section 11). Pages are prerendered, so the CSP cannot carry
 * per-request nonces; it follows the Next.js "without nonces" pattern (inline scripts allowed, every other
 * source allow-listed). Third parties are limited to what consent or configuration switches on:
 * Google Analytics (after Analytics consent), Cloudflare Turnstile (when keys are set) and the
 * OpenStreetMap embed (after Functional consent).
 */
const isDev = process.env.NODE_ENV === "development";
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src https://challenges.cloudflare.com https://www.openstreetmap.org",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
  experimental: {
    // CV uploads: 5 MB file plus multipart overhead (lib/upload.ts enforces the 5 MB limit itself).
    serverActions: { bodySizeLimit: "6mb" },
  },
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

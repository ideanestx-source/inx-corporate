/**
 * PREVIEW SAFETY: only Vercel production builds are indexable (owner approved go-live, D61); previews and
 * local builds stay noindex with robots.txt closed (layout.tsx and robots.ts read it).
 */
export const ALLOW_INDEXING = process.env.VERCEL_ENV === "production";

/** Company facts — single source. Values come from Sai (BRIEF.md decisions log). No phone number by decision D9. */
export const SITE = {
  name: "INX",
  legalName: "IDEANEST X PRIVATE LIMITED",
  cin: "U62011TN2026PTC191093",
  tagline: "Make It Perform.",
  title: "INX — Make It Perform.",
  description:
    "INX is a technology consulting and engineering firm. We design the architecture first, then deliver software, AI and enterprise systems.",
  url: "https://www.ideanestx.com", // canonical host: the apex redirects to www (D62)
  emails: {
    general: "contact@ideanestx.com",
    partnerships: "reach_us@ideanestx.com",
    support: "support@ideanestx.com",
    privacy: "privacy@ideanestx.com",
  },
  offices: [
    {
      label: "Registered office, Chennai",
      /** OpenStreetMap pin: Spencer Plaza building. */
      pin: { lat: 13.0615837, lon: 80.2609416 },
      lines: [
        "S101, 769, Suite No. 429, Spencer Plaza, 2nd Floor",
        "Anna Road, Chennai, Tamil Nadu 600002, India",
      ],
    },
    {
      label: "Operational office, Avadi",
      /** OpenStreetMap pin: Thirumullaivoyal locality (the building itself is not mapped in OpenStreetMap). */
      pin: { lat: 13.1327622, lon: 80.1315317 },
      lines: [
        "60A, 1st Floor, CTH Road, Thirumullaivoyal, Ambattur",
        "Avadi, Tamil Nadu 600062, India",
      ],
    },
  ],
  /** Real numbers only (D6). */
  proof: [
    { value: 8, suffix: "+", label: "Projects delivered" },
    { value: 5, suffix: "", label: "Mobile titles on Google Play" },
    { value: 4, suffix: "+", label: "Industries served" },
  ],
  /** 30-minute discovery call on Zoho Bookings (brief section 14). Opens in a new tab: no third-party script. */
  bookingUrl: "https://ideanestxprivatelimited.zohobookings.in/#/ProjectDiscovery",
  // Footer shows a sister site only when live: true. Games stays hidden until games.ideanestx.com is
  // publicly live (D63; restore steps in docs/games-launch-handoff.md).
  sister: {
    games: { label: "INX Games", href: "https://games.ideanestx.com", live: false },
    store: { label: "INX Store", href: "https://store.ideanestx.com", live: true },
  },
} as const;

/**
 * PREVIEW SAFETY: false keeps every page noindex and robots.txt closed (layout.tsx and robots.ts read it).
 * Flip to true only when Sai says go live (brief phase 9).
 */
export const ALLOW_INDEXING = false;

/** Company facts — single source. Values come from Sai (BRIEF.md decisions log). No phone number by decision D9. */
export const SITE = {
  name: "INX",
  legalName: "IDEANEST X PRIVATE LIMITED",
  cin: "U62011TN2026PTC191093",
  tagline: "Make It Perform.",
  title: "INX — Make It Perform.",
  description:
    "INX is a technology consulting and engineering firm. We design the architecture first, then deliver software, AI and enterprise systems.",
  url: "https://ideanestx.com", // metadata base only; this repo makes no DNS or live-site changes
  emails: {
    general: "contact@ideanestx.com",
    partnerships: "reach_us@ideanestx.com",
    support: "support@ideanestx.com",
    privacy: "privacy@ideanestx.com",
  },
  offices: [
    {
      label: "Chennai office",
      lines: [
        "S101, 769, Suite No. 429, Spencer Plaza, 2nd Floor",
        "Anna Road, Chennai, Tamil Nadu 600002, India",
      ],
    },
    {
      label: "Avadi office",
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
  /**
   * 30-minute discovery call (Zoho Bookings, brief section 14). PLACEHOLDER: null until Sai supplies the
   * URL; /contact shows a visible placeholder while this is null.
   */
  bookingUrl: null as string | null,
  sister: {
    games: { label: "INX Games", href: "https://games.ideanestx.com" },
    store: { label: "INX Store", href: "https://store.ideanestx.com" },
  },
} as const;

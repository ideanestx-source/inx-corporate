/**
 * Cookie consent record (docs/reference-notes.md section 5). One first-party cookie, versioned so a change
 * to the categories asks again: inx_consent=v1.<analytics><functional><marketing>.<unix seconds>
 * Necessary is always on and is not stored.
 */

export const CONSENT_COOKIE = "inx_consent";
export const CONSENT_VERSION = 1;
const MAX_AGE = 60 * 60 * 24 * 180;

export type Category = "analytics" | "functional" | "marketing";
export type Consent = Record<Category, boolean> & { ts: number };

export const CATEGORIES: { id: "necessary" | Category; name: string; body: string }[] = [
  {
    id: "necessary",
    name: "Necessary",
    body: "Keep the site working and secure, and remember your cookie choices. These cannot be switched off.",
  },
  {
    id: "analytics",
    name: "Analytics",
    body: "Help us understand how the site is used (Google Analytics 4), so we can improve it. Off unless you allow it.",
  },
  {
    id: "functional",
    name: "Functional",
    body: "Enable embedded features from third parties, such as the office map from OpenStreetMap.",
  },
  {
    id: "marketing",
    name: "Marketing",
    body: "Not used at present. Listed so you can see every category we might ask about.",
  },
];

export function parseConsent(cookie: string): Consent | null {
  const raw = cookie
    .split(/;\s*/)
    .find((c) => c.startsWith(CONSENT_COOKIE + "="))
    ?.slice(CONSENT_COOKIE.length + 1);
  const m = raw && /^v(\d+)\.([01])([01])([01])\.(\d{1,12})$/.exec(raw);
  if (!m || Number(m[1]) !== CONSENT_VERSION) return null;
  return { analytics: m[2] === "1", functional: m[3] === "1", marketing: m[4] === "1", ts: Number(m[5]) };
}

export function writeConsent(c: Omit<Consent, "ts">): Consent {
  const ts = Math.floor(Date.now() / 1000);
  const b = (v: boolean) => (v ? "1" : "0");
  const value = `v${CONSENT_VERSION}.${b(c.analytics)}${b(c.functional)}${b(c.marketing)}.${ts}`;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  return { ...c, ts };
}

export const ALL: Omit<Consent, "ts"> = { analytics: true, functional: true, marketing: true };
export const NONE: Omit<Consent, "ts"> = { analytics: false, functional: false, marketing: false };

/**
 * Inline <head> script: Google Consent Mode v2 defaults, all denied, set before any tag could load.
 * Static text with no interpolation, so it carries no injection risk.
 */
export const CONSENT_DEFAULTS_SCRIPT =
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}" +
  "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'," +
  "analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied'," +
  "security_storage:'granted',wait_for_update:500});" +
  // Visitors who have already chosen get the server-rendered banner hidden before first paint.
  String.raw`if(/(?:^|; )${CONSENT_COOKIE}=v${CONSENT_VERSION}\.[01]{3}\.\d/.test(document.cookie))` +
  "document.documentElement.classList.add('inx-c');";

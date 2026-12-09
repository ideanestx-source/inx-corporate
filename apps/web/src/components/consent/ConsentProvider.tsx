"use client";

import Link from "next/link";
import { createContext, type ReactNode, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useDialog } from "@/components/shell/useDialog";
import { useUiEvent } from "@/lib/uiEvents";
import { ALL, type Consent, NONE, parseConsent, writeConsent } from "./consent";
import { PreferenceForm } from "./PreferenceCentre";

/**
 * Cookie consent (docs/reference-notes.md section 5): a banner with three equally weighted choices, a
 * preference centre (here as a dialog, and inline on /cookies), Consent Mode v2 updates and Google
 * Analytics 4 loaded only after Analytics consent. Choices apply live, without a reload.
 */

type Ctx = { consent: Consent | null; known: boolean; save: (c: Omit<Consent, "ts">) => void; manage: () => void };
const ConsentCtx = createContext<Ctx>({ consent: null, known: false, save: () => {}, manage: () => {} });
export const useConsent = () => useContext(ConsentCtx);

const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
/** "" means no valid choice yet; null (server only) means unknown. */
const snapshot = () => {
  const c = parseConsent(document.cookie);
  return c ? `${+c.analytics}${+c.functional}${+c.marketing}.${c.ts}` : "";
};
const serverSnapshot = () => null;

type Gtag = (...args: unknown[]) => void;
const gtag: Gtag = (...args) => {
  const w = window as unknown as { gtag?: Gtag };
  w.gtag?.(...args);
};

function applyConsent(c: Consent, gaId: string | undefined) {
  gtag("consent", "update", {
    analytics_storage: c.analytics ? "granted" : "denied",
    functionality_storage: c.functional ? "granted" : "denied",
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied",
  });
  if (!gaId || !/^G-[A-Z0-9]{4,16}$/.test(gaId)) return;
  if (c.analytics && !document.getElementById("ga4")) {
    const s = document.createElement("script");
    s.id = "ga4";
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", gaId, { anonymize_ip: true });
  }
  if (!c.analytics) {
    // Withdrawn: remove any analytics cookies already set on this domain.
    for (const name of document.cookie.split(/;\s*/).map((p) => p.split("=")[0])) {
      if (name === "_ga" || name.startsWith("_ga_")) {
        document.cookie = `${name}=; Max-Age=0; Path=/`;
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.${location.hostname.replace(/^www\./, "")}`;
      }
    }
  }
}

export function ConsentProvider({ children, gaId }: { children: ReactNode; gaId?: string }) {
  const raw = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const consent = raw ? parseConsent(document.cookie) : null;
  const [centre, setCentre] = useState(false);

  useEffect(() => {
    const c = raw ? parseConsent(document.cookie) : null;
    if (c) applyConsent(c, gaId);
  }, [raw, gaId]);

  const save = (c: Omit<Consent, "ts">) => {
    writeConsent(c);
    listeners.forEach((l) => l());
    setCentre(false);
  };
  const manage = () => setCentre(true);
  useUiEvent("inx:consent", manage);

  return (
    <ConsentCtx.Provider value={{ consent, known: raw !== null, save, manage }}>
      {children}
      {/* Rendered on the server too (raw === null), so the banner paints with the page instead of after
          hydration; the head script hides it for visitors who already chose. */}
      {raw !== null && raw !== "" ? null : !centre && <CookieBanner live={raw === ""} onSave={save} onManage={manage} />}
      {centre && <CentreDialog consent={consent} onSave={save} onClose={() => setCentre(false)} />}
    </ConsentCtx.Provider>
  );
}

function CookieBanner({
  live,
  onSave,
  onManage,
}: {
  live: boolean;
  onSave: (c: Omit<Consent, "ts">) => void;
  onManage: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  // Escape is treated as "Reject non-essential": nothing optional is ever set without a positive choice.
  // Focus moves in only once the cookie is known to be unset (not during hydration).
  useDialog(live, ref, () => onSave(NONE), { lockScroll: false, initial: head });
  return (
    <div
      ref={ref}
      className="cookie"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-h"
      aria-describedby="cookie-d"
    >
      <h2 id="cookie-h" ref={head} tabIndex={-1} className="cookie-h">
        Your privacy choices
      </h2>
      <p id="cookie-d" className="cookie-d">
        We use necessary cookies to run this site. With your permission we would also use analytics
        cookies to understand how it is used, and functional cookies for embedded maps. Nothing optional
        is set until you choose. See our <Link href="/cookies">cookie policy</Link>.
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn btn-choice" onClick={() => onSave(ALL)}>
          Accept all
        </button>
        <button type="button" className="btn btn-choice" onClick={() => onSave(NONE)}>
          Reject non-essential
        </button>
        <button type="button" className="btn btn-choice" onClick={onManage}>
          Manage preferences
        </button>
      </div>
    </div>
  );
}

function CentreDialog({
  consent,
  onSave,
  onClose,
}: {
  consent: Consent | null;
  onSave: (c: Omit<Consent, "ts">) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(true, ref, onClose);
  return (
    <div className="modal-scrim" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} className="modal pref-modal" role="dialog" aria-modal="true" aria-labelledby="pref-h">
        <div className="modal-head">
          <h2 id="pref-h" className="modal-title">
            Cookie preferences
          </h2>
          <button type="button" className="icon-btn" aria-label="Close cookie preferences" onClick={onClose}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <PreferenceForm initial={consent} onSave={onSave} />
      </div>
    </div>
  );
}

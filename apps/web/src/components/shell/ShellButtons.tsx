"use client";

import type { ReactNode } from "react";
import { openChat, openConsent, openSearch } from "@/lib/uiEvents";

/** Client buttons that server components can drop in anywhere to open a shell dialog. */

export function CookiePrefsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={openConsent}>
      Cookie preferences
    </button>
  );
}

export function SearchButton({ className = "", children, q }: { className?: string; children: ReactNode; q?: string }) {
  return (
    <button type="button" className={className} onClick={() => openSearch(q)}>
      {children}
    </button>
  );
}

export function AskButton({
  className = "",
  children,
  prompt,
}: {
  className?: string;
  children: ReactNode;
  prompt?: string;
}) {
  return (
    <button type="button" className={className} onClick={() => openChat(prompt)}>
      {children}
    </button>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      className="to-top"
      onClick={() => {
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
    >
      Back to top <span aria-hidden="true">↑</span>
    </button>
  );
}

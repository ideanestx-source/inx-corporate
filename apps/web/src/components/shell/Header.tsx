"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { NAV, PRIMARY } from "@/config/nav";
import { openChat, openSearch } from "@/lib/uiEvents";
import { MegaMenu } from "./MegaMenu";
import { SearchOverlay } from "./SearchOverlay";

/**
 * Floating header (docs/reference-notes.md section 2): three clusters that stay put while the page scrolls.
 * Left: menu and logo. Centre (wide screens): the primary sections, each opening the full-screen menu at
 * its group. Right: search, Ask INX and Contact. INX surfaces only: opaque paper pills, no frosted glass.
 */
export function Header() {
  const [menu, setMenu] = useState<string | null>(null);
  const path = usePathname();
  const primary = PRIMARY.map((id) => NAV.find((n) => n.id === id)!);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="hdr">
        <div className="hdr-row">
          <div className="hdr-pill hdr-start">
            <button
              type="button"
              className="hdr-menu"
              aria-label="Menu"
              aria-expanded={menu !== null}
              aria-controls="site-menu"
              onClick={() => setMenu((m) => (m ? null : "services"))}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="hdr-menu-label">Menu</span>
            </button>
            <Link href="/" aria-label="INX home" className="hdr-logo">
              <Logo height={22} />
            </Link>
          </div>

          <nav className="hdr-pill hdr-mid" aria-label="Primary">
            <ul>
              {primary.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    className="hdr-link"
                    aria-expanded={menu === n.id}
                    aria-controls="site-menu"
                    data-current={path === n.href || path.startsWith(n.href + "/") || undefined}
                    onClick={() => setMenu((m) => (m === n.id ? null : n.id))}
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hdr-pill hdr-end">
            <button type="button" className="hdr-icon" onClick={() => openSearch()}>
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="sr-only">Search</span>
              <kbd className="hdr-kbd" aria-hidden="true">
                Ctrl K
              </kbd>
            </button>
            <button
              type="button"
              className="hdr-ask"
              aria-label="Ask INX"
              onClick={() => openChat()}
            >
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                <path
                  d="M12 3l1.8 4.9L19 9.7l-5.2 1.8L12 16.5l-1.8-5L5 9.7l5.2-1.8z M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"
                  fill="currentColor"
                />
              </svg>
              <span className="hdr-ask-label">Ask INX</span>
            </button>
            <Link className="btn btn-primary btn-sm hdr-cta" href="/contact">
              Contact
            </Link>
          </div>
        </div>
      </header>
      {menu && <MegaMenu group={menu} setGroup={setMenu} onClose={() => setMenu(null)} />}
      <SearchOverlay />
    </>
  );
}

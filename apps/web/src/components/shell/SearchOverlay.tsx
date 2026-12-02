"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { POPULAR_SEARCHES } from "@/config/nav";
import { loadIndex, plural, SEARCH_ORDER, type SearchDoc, searchDocs } from "@/lib/searchCore";
import { useUiEvent } from "@/lib/uiEvents";
import { useDialog } from "./useDialog";

const QUICK = [
  { label: "Services", href: "/services" },
  { label: "Case studies", href: "/case-studies" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Contact", href: "/contact" },
];

/**
 * Search dialog (docs/reference-notes.md section 2): opens from the header, "/" or Ctrl/Cmd+K. Results are
 * grouped by type and navigable with the arrow keys (combobox pattern). Empty state: popular searches.
 */
export function SearchOverlay() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [docs, setDocs] = useState<SearchDoc[] | null>(null);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const listId = useId();

  const show = (initial = "") => {
    setQ(initial);
    setActive(0);
    setOpen(true);
    loadIndex().then(setDocs);
  };
  useUiEvent("inx:search", (d) => show(d.q ?? ""));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as Element | null;
      const typing = t?.closest?.("input, textarea, select, [contenteditable='true']");
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        show();
      } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        show();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useDialog(open, ref, () => setOpen(false), { initial: input });

  const results = useMemo(() => (docs && q.trim() ? searchDocs(docs, q).slice(0, 12) : []), [docs, q]);
  const groups = useMemo(
    () =>
      SEARCH_ORDER.map((t) => ({ t, items: results.filter((r) => r.type === t) })).filter((g) => g.items.length),
    [results],
  );
  const flat = groups.flatMap((g) => g.items);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };
  const submit = () => {
    const pick = flat[active];
    if (pick) go(pick.href);
    else if (q.trim()) go("/search?q=" + encodeURIComponent(q.trim()));
  };

  if (!open) return null;
  let n = -1;
  return (
    <div className="modal-scrim search-scrim" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div ref={ref} className="search" role="dialog" aria-modal="true" aria-label="Search the site">
        <form
          className="search-bar"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <svg className="search-ico" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            ref={input}
            className="search-input"
            type="search"
            role="combobox"
            aria-label="Search INX"
            aria-expanded={flat.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={flat.length ? listId + "-" + active : undefined}
            placeholder="Search services, industries, case studies…"
            autoComplete="off"
            maxLength={120}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(flat.length - 1, a + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(0, a - 1));
              }
            }}
          />
          <button type="button" className="search-close" onClick={() => setOpen(false)}>
            <span className="sr-only">Close search</span>
            <kbd aria-hidden="true">Esc</kbd>
          </button>
        </form>

        <div className="search-body">
          {!q.trim() ? (
            <div className="search-empty">
              <p className="search-k">Popular searches</p>
              <ul className="search-pills">
                {POPULAR_SEARCHES.map((s) => (
                  <li key={s}>
                    <button type="button" className="pill" onClick={() => setQ(s)}>
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="search-k">Quick links</p>
              <ul className="search-quick">
                {QUICK.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} onClick={(e) => (e.preventDefault(), go(l.href))}>
                      {l.label} <span aria-hidden="true">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <ul id={listId} role="listbox" aria-label="Search results" className="search-results">
                {groups.map((g) => (
                  <li key={g.t} role="presentation">
                    <p className="search-k" role="presentation">
                      {plural(g.t)}
                    </p>
                    <ul role="presentation">
                      {g.items.map((r) => {
                        n++;
                        const i = n;
                        return (
                          <li
                            key={r.href}
                            id={listId + "-" + i}
                            role="option"
                            aria-selected={i === active}
                            className="search-opt"
                            onMouseEnter={() => setActive(i)}
                            onClick={() => go(r.href)}
                          >
                            <span className="search-opt-title">{r.title}</span>
                            <span className="search-opt-text">{r.text.slice(0, 110)}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ul>
              <p className="search-foot" role="status">
                {docs === null
                  ? "Loading…"
                  : flat.length
                    ? `${flat.length} result${flat.length === 1 ? "" : "s"}. `
                    : `No results for “${q.trim()}”. `}
                {docs !== null && (
                  <a
                    href={"/search?q=" + encodeURIComponent(q.trim())}
                    onClick={(e) => (e.preventDefault(), go("/search?q=" + encodeURIComponent(q.trim())))}
                  >
                    See all results
                  </a>
                )}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

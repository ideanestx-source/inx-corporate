"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { POPULAR_SEARCHES } from "@/config/nav";
import { loadIndex, plural, SEARCH_ORDER, type SearchDoc, searchDocs, type SearchType } from "@/lib/searchCore";

/** Results page (docs/reference-notes.md section 3.11): the same client-side index as the overlay, grouped by type with a type filter. */
export function SearchPage() {
  const params = useSearchParams();
  const router = useRouter();
  const q = (params.get("q") ?? "").slice(0, 120);
  const type = (params.get("type") ?? "") as SearchType | "";
  const [docs, setDocs] = useState<SearchDoc[] | null>(null);

  useEffect(() => {
    loadIndex().then(setDocs);
  }, []);

  const results = useMemo(() => (docs && q.trim() ? searchDocs(docs, q) : []), [docs, q]);
  const counts = SEARCH_ORDER.map((t) => ({ t, n: results.filter((r) => r.type === t).length })).filter((c) => c.n);
  const shown = type ? results.filter((r) => r.type === type) : results;
  const go = (next: { q?: string; type?: string }) => {
    const p = new URLSearchParams();
    const nq = next.q ?? q;
    if (nq.trim()) p.set("q", nq.trim());
    const nt = next.type ?? type;
    if (nt) p.set("type", nt);
    const qs = p.toString();
    router.replace("/search" + (qs ? "?" + qs : ""));
  };

  return (
    <>
      <SearchForm key={q} initial={q} onSubmit={(v) => go({ q: v, type: "" })} />

      {!q.trim() ? (
        <div className="sp-empty">
          <p className="search-k">Popular searches</p>
          <ul className="search-pills">
            {POPULAR_SEARCHES.map((s) => (
              <li key={s}>
                <Link className="pill" href={"/search?q=" + encodeURIComponent(s)}>
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          <div className="sp-filter" role="group" aria-label="Filter by type">
            <button type="button" className="cf-chip" aria-pressed={!type} onClick={() => go({ type: "" })}>
              All ({results.length})
            </button>
            {counts.map((c) => (
              <button
                key={c.t}
                type="button"
                className="cf-chip"
                aria-pressed={type === c.t}
                onClick={() => go({ type: type === c.t ? "" : c.t })}
              >
                {plural(c.t)} ({c.n})
              </button>
            ))}
          </div>
          <p className="sp-count" role="status">
            {docs === null
              ? "Loading…"
              : shown.length
                ? `${shown.length} result${shown.length === 1 ? "" : "s"} for “${q}”`
                : `No results for “${q}”. Try a broader word, or browse the services and industries.`}
          </p>
          <ul className="sp-list">
            {shown.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="sp-item">
                  <span className="sp-type">{r.type}</span>
                  <span className="sp-title">{r.title}</span>
                  <span className="sp-text">{r.text.slice(0, 160)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

/** Keyed by the query in the URL, so back/forward navigation resets the field without an effect. */
function SearchForm({ initial, onSubmit }: { initial: string; onSubmit: (v: string) => void }) {
  const [draft, setDraft] = useState(initial);
  return (
    <form
      role="search"
      className="sp-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(draft);
      }}
    >
      <label htmlFor="sp-q" className="sr-only">
        Search INX
      </label>
      <input
        id="sp-q"
        type="search"
        className="sp-input"
        maxLength={120}
        placeholder="Search services, industries, case studies…"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        Search
      </button>
    </form>
  );
}

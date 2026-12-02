"use client";

import { type ReactNode, useState, useSyncExternalStore } from "react";

/**
 * Faceted filter grid (docs/reference-notes.md sections 3.4, 3.6 and 3.9). Every card is server-rendered
 * and visible without JS. Filters are native selects synced to the URL (?practice=…), so a filtered view
 * can be bookmarked and shared; the result count is announced; "Show more" reveals the next page.
 */
export type Facet = { key: string; label: string; options: { slug: string; name: string }[] };
export type GridItem = { id: string; tags: Record<string, string[]>; node: ReactNode };

const subscribe = (cb: () => void) => {
  addEventListener("popstate", cb);
  addEventListener("inx:qs", cb);
  return () => {
    removeEventListener("popstate", cb);
    removeEventListener("inx:qs", cb);
  };
};

export function FilterGrid({
  facets,
  items,
  noun,
  pageSize = 9,
  listClass = "posts",
  search,
}: {
  facets: Facet[];
  items: GridItem[];
  noun: [singular: string, plural: string];
  pageSize?: number;
  listClass?: string;
  /** Optional keyword field over each item's `text` tag. */
  search?: string;
}) {
  const qs = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => "",
  );
  const params = new URLSearchParams(qs);
  const [limit, setLimit] = useState(pageSize);

  const set = (key: string, value: string) => {
    const p = new URLSearchParams(location.search);
    if (value) p.set(key, value);
    else p.delete(key);
    const q = p.toString();
    history.replaceState(history.state, "", q ? "?" + q : location.pathname);
    dispatchEvent(new Event("inx:qs"));
    setLimit(pageSize);
  };

  const keyword = (params.get("q") ?? "").trim().toLowerCase();
  const active = facets.map((f) => {
    const v = params.get(f.key) ?? "";
    return f.options.some((o) => o.slug === v) ? v : "";
  });
  const shown = items.filter(
    (it) =>
      facets.every((f, i) => !active[i] || it.tags[f.key]?.includes(active[i])) &&
      (!keyword || (it.tags.text?.[0] ?? "").toLowerCase().includes(keyword)),
  );
  const filtered = active.some(Boolean) || Boolean(keyword);

  return (
    <>
      <div className="fbar">
        {search && (
          <label className="fbar-field fbar-field--search">
            <span className="fbar-label">{search}</span>
            <input
              type="search"
              className="fbar-input"
              defaultValue={params.get("q") ?? ""}
              maxLength={80}
              onChange={(e) => set("q", e.target.value.trim())}
            />
          </label>
        )}
        {facets.map((f, i) => (
          <label key={f.key} className="fbar-field">
            <span className="fbar-label">{f.label}</span>
            <select className="fbar-select" value={active[i]} onChange={(e) => set(f.key, e.target.value)}>
              <option value="">All</option>
              {f.options.map((o) => {
                const n = items.filter((it) => it.tags[f.key]?.includes(o.slug)).length;
                return (
                  <option key={o.slug} value={o.slug} disabled={n === 0}>
                    {o.name} ({n})
                  </option>
                );
              })}
            </select>
          </label>
        ))}
        <p className="fbar-count" aria-live="polite">
          {shown.length} {shown.length === 1 ? noun[0] : noun[1]}
          {filtered && (
            <button
              type="button"
              className="fbar-clear"
              onClick={() => {
                history.replaceState(history.state, "", location.pathname);
                dispatchEvent(new Event("inx:qs"));
              }}
            >
              Clear filters
            </button>
          )}
        </p>
      </div>
      {shown.length > 0 ? (
        <ul className={listClass}>
          {shown.slice(0, limit).map((it) => (
            <li key={it.id}>{it.node}</li>
          ))}
        </ul>
      ) : (
        <div className="empty-note">
          <p>Nothing matches this combination yet. Clear the filters to see everything.</p>
        </div>
      )}
      {shown.length > limit && (
        <div className="fbar-more">
          <button type="button" className="btn btn-ghost-ink" onClick={() => setLimit((l) => l + pageSize)}>
            Show more <span aria-hidden="true">↓</span>
          </button>
        </div>
      )}
    </>
  );
}

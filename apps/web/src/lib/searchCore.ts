/**
 * Search types and ranking, with no content imports so client components stay small. The index itself
 * is built on the server (lib/searchIndex.ts) and fetched from /search-index.json.
 */

export type SearchType = "Service" | "Industry" | "Case study" | "Insight" | "Role" | "Page";
export type SearchDoc = { type: SearchType; title: string; href: string; text: string };

export const SEARCH_ORDER: SearchType[] = ["Service", "Industry", "Case study", "Insight", "Role", "Page"];

export const plural = (t: SearchType) =>
  t === "Case study" ? "Case studies" : t === "Industry" ? "Industries" : t + "s";

/** Ranks documents for a query: every term must match; title hits weigh more. */
export function searchDocs(docs: SearchDoc[], query: string): SearchDoc[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean).slice(0, 8);
  if (!terms.length) return [];
  const scored: { d: SearchDoc; s: number }[] = [];
  for (const d of docs) {
    const title = d.title.toLowerCase();
    const text = d.text.toLowerCase();
    let s = 0;
    for (const t of terms) {
      if (title.startsWith(t)) s += 12;
      else if (title.includes(t)) s += 8;
      else if (text.includes(t)) s += 2;
      else {
        s = 0;
        break;
      }
    }
    if (s) scored.push({ d, s });
  }
  return scored.sort((a, b) => b.s - a.s).map((x) => x.d);
}

let cache: Promise<SearchDoc[]> | null = null;
/** Same-origin static file, loaded on first use only. */
export const loadIndex = () =>
  (cache ??= fetch("/search-index.json")
    .then((r) => (r.ok ? (r.json() as Promise<SearchDoc[]>) : []))
    .catch(() => {
      cache = null;
      return [] as SearchDoc[];
    }));

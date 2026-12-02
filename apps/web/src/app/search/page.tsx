import { Suspense } from "react";
import { PageHero } from "@/components/page/Page";
import { SearchPage } from "@/components/search/SearchPage";
import { pageMeta } from "@/lib/seo";

/* Results are built from the visitor's own query in the browser; the page itself is not for search engines. */
export const metadata = {
  ...pageMeta({
    title: "Search INX",
    description: "Search the INX website: services, industries, case studies, insights and company pages.",
    path: "/search",
  }),
  robots: { index: false, follow: true },
};

export default function Search() {
  return (
    <>
      <PageHero crumbs={[{ name: "Search", href: "/search" }]} kicker="Search" title="Search *INX*" compact />
      <section className="section" aria-label="Search results">
        <div className="wrap sp">
          <Suspense fallback={<p className="muted">Loading search…</p>}>
            <SearchPage />
          </Suspense>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PageHero } from "@/components/page/Page";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Credits and licences for the stand-in photographs used on the INX website.",
  alternates: { canonical: "/credits" },
  robots: { index: false, follow: false },
};

type Photo = {
  id: string;
  alt: string;
  by: string;
  licence: string;
  licenceUrl?: string;
  page: string;
  source: string;
};

/** Reads the credits file written by the taste skill's photos.mjs fetch (public/assets/img/credits.json). */
async function loadCredits(): Promise<Photo[]> {
  "use cache";
  const file = path.join(process.cwd(), "public", "assets", "img", "credits.json");
  const raw = JSON.parse(await readFile(file, "utf8")) as { photos?: Photo[] };
  return raw.photos ?? [];
}

export default async function Credits() {
  const photos = await loadCredits();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Photo credits", href: "/credits" }]}
        kicker="Credits"
        title="Photo *credits*"
        lead={
          <p>
            These photographs stand in until INX&rsquo;s own are ready. They show the industries INX
            works in, not INX&rsquo;s clients or team.
          </p>
        }
        compact
      />
      <section className="section" aria-label="Photograph credits">
        <div className="wrap">
          <ul className="credits">
            {photos.map((p) => (
              <li key={p.id}>
                <b>{p.alt}</b>
                <p>
                  {p.by} &middot;{" "}
                  {p.licenceUrl ? (
                    <a className="link" href={p.licenceUrl} rel="noopener noreferrer">
                      {p.licence}
                    </a>
                  ) : (
                    p.licence
                  )}{" "}
                  &middot;{" "}
                  <a className="link" href={p.page} rel="noopener noreferrer">
                    {p.source}
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

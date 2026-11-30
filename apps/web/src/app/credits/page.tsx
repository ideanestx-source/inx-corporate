import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const metadata: Metadata = {
  title: "Photo credits",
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
    <section className="section" aria-labelledby="credits-h">
      <div className="wrap">
        <div className="section-head">
          <h1 id="credits-h">Photo credits</h1>
          <p>
            These photographs stand in until INX&rsquo;s own are ready. They show the industries INX
            works in, not INX&rsquo;s clients or team.
          </p>
        </div>
        <ul className="rows">
          {photos.map((p) => (
            <li key={p.id}>
              <span className="rows__name">{p.alt}</span>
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
  );
}

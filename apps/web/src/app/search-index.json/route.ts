import { buildSearchIndex } from "@/lib/searchIndex";

/** Static search index, prerendered at build time (no runtime data) and fetched only when search opens. */
export function GET() {
  return Response.json(buildSearchIndex());
}

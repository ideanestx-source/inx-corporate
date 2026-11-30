import type { MetadataRoute } from "next";
import { ALLOW_INDEXING } from "@/config/site";
import { abs } from "@/lib/seo";

/** Closed to all crawlers while the site is on preview (ALLOW_INDEXING = false). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: ALLOW_INDEXING ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: abs("/sitemap.xml"),
  };
}

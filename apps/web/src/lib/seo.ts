import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { SOCIALS } from "@/config/socials";

/**
 * Per-page metadata and JSON-LD builders (brief section 11). Every page passes its own title, description
 * and path, so each has a unique title, a canonical URL and Open Graph tags. Indexing stays off while the
 * site is on preview: the root layout's robots setting is inherited and never overridden here.
 */

export const abs = (path: string) => new URL(path, SITE.url).toString();

// A page's own openGraph object replaces the root one, so the site-wide share image is restated here.
const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "INX: Make It Perform." };

export function pageMeta(input: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  return {
    // Long titles drop the " | INX" suffix so the full title stays within about 65 characters.
    title: input.title.length > 59 ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: input.path },
    openGraph: {
      type: input.type ?? "website",
      siteName: SITE.name,
      title: input.title,
      description: input.description,
      url: input.path,
      images: [OG_IMAGE],
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: input.title, description: input.description, images: [OG_IMAGE.url] },
  };
}

export const ORG_ID = abs("/#organization");

export const HOME_TITLE = "INX: technology consulting and engineering, architecture first";
export const HOME_DESCRIPTION =
  "INX is a Chennai technology consulting and engineering firm. We design the architecture first, then deliver senior-led software, AI and enterprise systems.";

/** Homepage only: gives search engines the site name (INX) and its longer form. */
export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    name: SITE.name,
    alternateName: "IDEANEST X",
    url: SITE.url,
    publisher: { "@id": ORG_ID },
  };
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: abs("/icon.svg"),
    slogan: SITE.tagline,
    email: SITE.emails.general,
    contactPoint: [
      { "@type": "ContactPoint", contactType: "sales", email: SITE.emails.general },
      { "@type": "ContactPoint", contactType: "customer support", email: SITE.emails.support },
    ],
    identifier: { "@type": "PropertyValue", propertyID: "CIN", value: SITE.cin },
    address: SITE.offices.map((o) => ({
      "@type": "PostalAddress",
      streetAddress: o.lines[0],
      addressLocality: o.lines[1].split(",")[0],
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    })),
    sameAs: SOCIALS.map((s) => s.href),
  };
}

export function serviceLd(input: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: abs(input.path),
    serviceType: input.name,
    areaServed: "Worldwide",
    provider: { "@id": ORG_ID, "@type": "Organization", name: SITE.name },
  };
}

export function articleLd(input: {
  title: string;
  description: string;
  path: string;
  published: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: abs(input.path),
    mainEntityOfPage: abs(input.path),
    datePublished: input.published,
    author: { "@type": "Organization", name: SITE.name, "@id": ORG_ID },
    publisher: { "@type": "Organization", name: SITE.name, "@id": ORG_ID, logo: abs("/icon.svg") },
  };
}

/** JobPosting structured data for the openings in content/roles.ts. */
export function jobPostingLd(r: {
  slug: string;
  title: string;
  summary: string;
  type: string;
  location: string;
  posted: string;
  validThrough?: string;
  sections: { heading: string; items: string[] }[];
}) {
  const employmentType =
    r.type === "Full-time" ? "FULL_TIME" : r.type === "Contract" ? "CONTRACTOR" : "INTERN";
  const office = SITE.offices.find((o) => o.label.includes(r.location.split(" ")[0])) ?? SITE.offices[0];
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: r.title,
    description:
      r.summary + " " + r.sections.map((s) => s.heading + ": " + s.items.join("; ")).join(" "),
    datePosted: r.posted,
    ...(r.validThrough ? { validThrough: r.validThrough } : {}),
    employmentType,
    directApply: true,
    identifier: { "@type": "PropertyValue", name: SITE.name, value: r.slug },
    hiringOrganization: { "@type": "Organization", "@id": ORG_ID, name: SITE.name, sameAs: SITE.url },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: office.lines[0],
        addressLocality: office.lines[1].split(",")[0],
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
    },
    url: abs("/careers/" + r.slug),
  };
}

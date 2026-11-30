import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Newsreader } from "next/font/google";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { JsonLd } from "@/components/page/Page";
import { ALLOW_INDEXING, SITE } from "@/config/site";
import { organizationLd } from "@/lib/seo";
import "./globals.css";

/*
 * Design direction (BRIEF.md D27): an editorial, Freshworks-class layout in INX's own language.
 * Newsreader (serif display with italics), Manrope (text), JetBrains Mono (labels), all self-hosted.
 */
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "600"],
  variable: "--font-newsreader",
  display: "swap",
});
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono", display: "swap" });

const TITLE = "INX: technology consulting and engineering, architecture first";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: "%s | INX" },
  description:
    "INX is a Chennai technology consulting and engineering firm. We design the architecture first, then deliver software, AI and enterprise systems, led by senior engineers.",
  // PREVIEW SAFETY: keep the preview out of search engines until Sai says go live (phase 9).
  robots: { index: ALLOW_INDEXING, follow: ALLOW_INDEXING },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: TITLE,
    description: "Make It Perform.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f6f5f1", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={serif.variable + " " + sans.variable + " " + mono.variable}>
      <body>
        <JsonLd data={organizationLd()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

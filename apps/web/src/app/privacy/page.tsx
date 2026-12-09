import { LegalPage, legalMeta } from "@/components/page/LegalPage";

/* Legal page: text in content/legal.ts. */
export const metadata = legalMeta("privacy");

export default function Page() {
  return <LegalPage slug="privacy" />;
}

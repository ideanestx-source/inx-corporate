import { LegalPage, legalMeta } from "@/components/page/LegalPage";

/* Legal page: draft text in content/legal.ts, pending legal review. */
export const metadata = legalMeta("terms");

export default function Page() {
  return <LegalPage slug="terms" />;
}

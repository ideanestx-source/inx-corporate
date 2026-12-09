import { LegalPage, legalMeta } from "@/components/page/LegalPage";

/* Legal page: text in content/legal.ts. */
export const metadata = legalMeta("security");

export default function Page() {
  return <LegalPage slug="security" />;
}

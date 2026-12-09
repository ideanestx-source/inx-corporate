import { LegalPage, legalMeta } from "@/components/page/LegalPage";

/* Legal page: text in content/legal.ts. */
export const metadata = legalMeta("confidentiality");

export default function Page() {
  return <LegalPage slug="confidentiality" />;
}

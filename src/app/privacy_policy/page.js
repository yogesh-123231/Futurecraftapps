import { LegalPage, getLegalMetadata } from "@/features/legal";

export const metadata = getLegalMetadata("company-privacy");

export default function Page() {
  return <LegalPage id="company-privacy" />;
}

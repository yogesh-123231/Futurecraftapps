import { LegalPage, getLegalMetadata } from "@/features/legal";

export const metadata = getLegalMetadata("markeasy-terms");

export default function Page() {
  return <LegalPage id="markeasy-terms" />;
}

import { LegalPage, getLegalMetadata } from "@/features/legal";

export const metadata = getLegalMetadata("markeasy-privacy");

export default function Page() {
  return <LegalPage id="markeasy-privacy" />;
}

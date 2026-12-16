import { LegalPage, getLegalMetadata } from "@/features/legal";

export const metadata = getLegalMetadata("easytable-terms");

export default function Page() {
  return <LegalPage id="easytable-terms" />;
}

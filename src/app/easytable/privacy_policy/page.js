import { LegalPage, getLegalMetadata } from "@/features/legal";

export const metadata = getLegalMetadata("easytable-privacy");

export default function Page() {
  return <LegalPage id="easytable-privacy" />;
}

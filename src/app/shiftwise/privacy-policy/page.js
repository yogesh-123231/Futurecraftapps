import { LegalPage, getLegalMetadata } from "@/features/legal";

export const metadata = getLegalMetadata("shiftwise-privacy");

export default function Page() {
  return <LegalPage id="shiftwise-privacy" />;
}

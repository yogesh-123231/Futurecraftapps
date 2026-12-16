import { LegalPage, getLegalMetadata } from "@/features/legal";

export const metadata = getLegalMetadata("shiftwise-terms");

export default function Page() {
  return <LegalPage id="shiftwise-terms" />;
}

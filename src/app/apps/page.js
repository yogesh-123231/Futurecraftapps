import { Navbar } from "@/components/layout";
import { Section, SectionTitle } from "@/components/ui";
import { AppsGrid } from "@/features/apps";

export const metadata = { title: "Apps" };

export default function AppsPage() {
  return (
    <>
      <div className="bg-lilac"><Navbar /></div>
      <Section>
        <SectionTitle className="text-[clamp(48px,7vw,96px)]">OUR APPS</SectionTitle>
        <AppsGrid />
      </Section>
    </>
  );
}

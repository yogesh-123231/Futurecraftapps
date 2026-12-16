import { Navbar } from "@/components/layout";
import { Section, SectionTitle } from "@/components/ui";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <div className="bg-lilac"><Navbar /></div>
      <Section>
        <SectionTitle className="text-[clamp(40px,5vw,72px)]">PRIVACY POLICY</SectionTitle>
        <p className="text-muted">Add your privacy policy content here.</p>
      </Section>
    </>
  );
}

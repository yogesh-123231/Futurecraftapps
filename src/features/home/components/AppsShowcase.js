import { Section, SectionTitle } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { AppsStack } from "@/features/apps";
import { appsSection } from "../data/home.content";

export default function AppsShowcase() {
  return (
    <Section id="apps" className="bg-ink pb-[140px] text-white">
      <Reveal>
        <SectionTitle className="mb-5 text-[clamp(48px,7vw,96px)]">
          {appsSection.titleTop}
          <br />
          <span className="text-lime">{appsSection.titleAccent}</span>
        </SectionTitle>
        <p className="mb-10 flex items-center gap-3 text-lg text-white/70">
          Scroll to explore
          <span className="inline-block animate-bob text-lime" aria-hidden="true">↓</span>
        </p>
      </Reveal>
      <AppsStack />
    </Section>
  );
}

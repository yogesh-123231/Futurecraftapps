import { Section, SectionTitle } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { AppsStack, AppsCarousel } from "@/features/apps";
import { appsSection } from "../data/home.content";

export default function AppsShowcase() {
  return (
    <Section id="apps" className="bg-ink pb-[140px] text-white max-[900px]:pb-10">
      <Reveal>
        <SectionTitle className="mb-5 text-[clamp(44px,7vw,96px)] max-[900px]:mb-3">
          {appsSection.titleTop}
          <br />
          <span className="text-lime">{appsSection.titleAccent}</span>
        </SectionTitle>
        <p className="mb-10 flex items-center gap-3 text-lg text-white/70 max-[900px]:mb-5 max-[900px]:text-base">
          Scroll to explore
          <span className="inline-block animate-bob text-lime" aria-hidden="true">↓</span>
        </p>
      </Reveal>
      <AppsStack />
      <AppsCarousel />
    </Section>
  );
}

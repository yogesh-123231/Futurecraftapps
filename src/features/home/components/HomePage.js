import { AboutSection } from "@/features/about";
import { ContactSection } from "@/features/contact";
import { TestimonialsStage } from "@/features/testimonials";
import Hero from "./Hero";
import MarqueeStrip from "./MarqueeStrip";
import AppsShowcase from "./AppsShowcase";
import StatsBand from "./StatsBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <AppsShowcase />
      <StatsBand />
      <AboutSection />
      <TestimonialsStage />
      <ContactSection />
    </>
  );
}

import { Sparkle } from "@/components/ui";
import { siteConfig } from "@/config/site";
import ContactForm from "./ContactForm";
import { contact } from "../data/contact.content";

function Info({ title, children }) {
  return (
    <div className="text-right">
      <div className="mb-2.5 text-[11px] tracking-[2px] text-lime">{title}</div>
      <div className="text-sm leading-[1.7] tracking-[1px] text-[#e8eef0]">{children}</div>
    </div>
  );
}

export default function ContactSection() {
  const [l1, l2, l3] = contact.titleLines;
  return (
    <section id="talk" className="relative flex h-[calc(100svh-88px)] min-h-[560px] items-center overflow-hidden bg-ink px-8 py-10 text-white max-[900px]:h-auto max-[900px]:min-h-0 max-[900px]:px-5 max-[900px]:py-16">
      <Sparkle size={40} color="#5b3fc4" className="bottom-[100px] left-[46%] max-[900px]:hidden" />
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-2 items-center gap-20 max-[900px]:grid-cols-1 max-[900px]:gap-12">
        <div className="relative">
          <h2 className="m-0 font-display text-[clamp(72px,min(13vw,20svh),200px)] font-normal leading-[.92] max-[900px]:text-[clamp(72px,22vw,140px)]">
            <span className="relative inline-block">
              {l1}
              {/* inspiration's circle + half-disc, in our palette (sized in em so they follow the title) */}
              <span aria-hidden="true" className="absolute left-full top-[.08em] ml-[.22em] h-[.45em] w-[.45em] animate-bob rounded-full bg-lime" />
              <span
                aria-hidden="true"
                className="absolute left-full top-[.5em] ml-[.05em] h-[.6em] w-[1.2em] origin-bottom rotate-[28deg] animate-bob rounded-t-full border-[1.5px] border-b-0 border-white/45 [animation-delay:1s]"
              />
            </span>
            <br />
            <span className="pl-[18%]">{l2}</span>
            <br />
            <span className="text-lime">{l3}</span>
          </h2>
        </div>
        <div>
          <ContactForm />
          <div className="mt-[clamp(12px,2.5svh,28px)] flex justify-between gap-6 max-[480px]:flex-col max-[480px]:items-end">
            <Info title="EMAIL">
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </Info>
            <Info title="FIND OUR APPS">
              <a href={siteConfig.playStoreUrl} target="_blank" rel="noopener noreferrer">Google Play</a>
              <br />
              {contact.appNames}
            </Info>
          </div>
        </div>
      </div>
    </section>
  );
}

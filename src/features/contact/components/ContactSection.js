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
    <section id="talk" className="relative overflow-hidden bg-ink px-8 pb-[60px] pt-[100px] text-white">
      <Sparkle size={40} color="#5b3fc4" className="bottom-[170px] left-[46%] max-[900px]:hidden" />
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-20 max-[900px]:grid-cols-1 max-[900px]:gap-12">
        <div className="relative">
          <h2 className="m-0 font-display text-[clamp(84px,12vw,190px)] font-normal leading-[.95]">
            {l1}
            <br />
            <span className="pl-[18%]">{l2}</span>
            <br />
            <span className="text-lime">{l3}</span>
          </h2>
          {/* inspiration's circle + half-disc, in our palette */}
          <div aria-hidden="true" className="absolute left-[78%] top-[22px] h-[60px] w-[60px] animate-bob rounded-full bg-lime max-[900px]:left-[70%]" />
          <div
            aria-hidden="true"
            className="absolute left-[74%] top-[70px] h-[85px] w-[170px] origin-bottom rotate-[28deg] animate-bob rounded-t-full border-[1.5px] border-b-0 border-white/45 [animation-delay:1s] max-[900px]:hidden"
          />
        </div>
        <div>
          <ContactForm />
          <div className="mt-5 flex justify-between gap-6">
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

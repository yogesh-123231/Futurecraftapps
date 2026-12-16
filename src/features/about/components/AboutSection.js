import { Reveal } from "@/components/motion";
import { Sparkle } from "@/components/ui";
import { about } from "../data/about.content";

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-lime px-8 py-[90px] max-[900px]:px-5 max-[900px]:py-16">
      {/* drifting colour orbs replace the photo in the reference */}
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-[560px] w-[560px] animate-drift rounded-full bg-violet opacity-60 blur-[90px]" />
      <div aria-hidden="true" className="absolute -bottom-32 left-[8%] h-[520px] w-[520px] animate-drift rounded-full bg-coral opacity-70 blur-[90px] [animation-delay:-5s]" />
      <div aria-hidden="true" className="absolute left-[38%] top-[30%] h-[420px] w-[420px] animate-drift rounded-full bg-white opacity-60 blur-[100px] [animation-delay:-9s]" />
      <Sparkle size={34} color="#0b1b1f" className="right-[14%] top-[34%]" />
      <Sparkle size={22} color="#5b3fc4" className="bottom-[14%] left-[48%]" />

      <div className="relative mx-auto min-h-[900px] max-w-[1280px] max-[900px]:min-h-0">
        <div className="flex items-start justify-between gap-6">
          <div className="text-[13px] font-bold tracking-[3px] text-ink max-[640px]:text-[11px] max-[640px]:tracking-[2px]">{about.eyebrow}</div>
          <div
            aria-hidden="true"
            className="h-10 w-[220px] shrink-0 max-[640px]:h-8 max-[640px]:w-[100px] bg-[repeating-linear-gradient(90deg,#0b1b1f_0_2px,transparent_2px_5px,#0b1b1f_5px_6px,transparent_6px_10px,#0b1b1f_10px_13px,transparent_13px_16px)]"
          />
        </div>

        <Reveal>
          <h2 className="m-0 mt-8 font-sans text-[clamp(84px,21vw,330px)] font-bold lowercase leading-[.82] tracking-[-0.07em] text-ink">
            {about.titleLines[0]}
            <br />
            {about.titleLines[1]}
            <span className="text-violet">.</span>
          </h2>
        </Reveal>

        <Reveal
          delay={150}
          className="absolute bottom-0 right-0 w-[560px] rounded-[32px] border border-white/60 bg-white/35 p-8 shadow-[0_30px_80px_rgba(11,27,31,.18)] max-[900px]:p-6 backdrop-blur-xl max-[900px]:static max-[900px]:mt-10 max-[900px]:w-auto"
        >
          <h3 className="m-0 mb-4 text-[32px] font-bold leading-[1.1] tracking-tight text-ink max-[900px]:text-[24px]">{about.heading}</h3>
          <p className="m-0 text-justify text-[15px] leading-[1.7] text-ink">{about.body}</p>
        </Reveal>

        <div className="absolute bottom-0 left-0 flex w-[44%] flex-wrap gap-3 max-[900px]:static max-[900px]:mt-8 max-[900px]:w-auto">
          {about.values.map((v, i) => (
            <span
              key={v}
              className="animate-bob rounded-full bg-white px-5 py-2.5 text-[15px] font-bold text-ink max-[640px]:px-4 max-[640px]:py-2 max-[640px]:text-sm shadow-[0_12px_28px_rgba(11,27,31,.15)]"
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              {v}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

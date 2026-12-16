"use client";

import { useInView } from "@/hooks/useInView";
import TestimonialCard from "./TestimonialCard";
import { testimonials, testimonialCopy } from "../data/testimonials";

const spots = [
  { pos: "left-[5%] top-[8%]", from: "-translate-x-[100vw] -rotate-[9deg]" },
  { pos: "right-[5%] top-[6%]", from: "-translate-y-[100svh] rotate-6" },
  { pos: "bottom-[6%] right-[14%]", from: "translate-x-[100vw] rotate-[9deg]" },
  { pos: "bottom-[6%] left-[14%]", from: "translate-y-[100svh] -rotate-6" },
];

export default function TestimonialsStage() {
  const [stage, visible] = useInView();

  return (
    <section id="testimonials" className="bg-white text-ink">
      <div ref={stage} className="relative h-svh overflow-hidden max-[900px]:hidden">
        <h2 className="absolute inset-0 flex select-none items-center justify-center whitespace-nowrap font-sans text-[clamp(80px,15vw,230px)] font-semibold leading-none tracking-[-0.05em]">
          {testimonialCopy.title}
        </h2>
        {testimonials.map((item, i) => (
          <div
            key={item.name}
            className={`absolute w-[min(340px,35vw)] transition-transform duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none ${spots[i].pos} ${visible ? "" : spots[i].from}`}
            style={{ transitionDelay: `${i * 350}ms` }}
          >
            <div className="motion-safe:animate-bob" style={{ animationDelay: `${i * 1.1}s` }}>
              <TestimonialCard item={item} />
            </div>
          </div>
        ))}
      </div>

      <div className="hidden py-14 max-[900px]:block">
        <div className="px-5">
          <span aria-hidden="true" className="block h-14 font-serif text-9xl font-bold leading-none text-teal">&ldquo;</span>
          <h2 className="max-w-md text-[clamp(32px,8vw,44px)] font-bold leading-[1.08] tracking-[-0.05em]">
            {testimonialCopy.mobileTitle}
          </h2>
        </div>
        <div className="overflow-hidden py-8 motion-reduce:overflow-x-auto">
          {/* Like Marquee, include the spacing in each half so -50% lands exactly on the next group. */}
          <div
            className="flex w-max motion-safe:animate-mq"
            style={{ animationDuration: "48s" }}
            onTouchStart={(event) => { event.currentTarget.style.animationPlayState = "paused"; }}
            onTouchEnd={(event) => {
              if (!event.touches.length) event.currentTarget.style.animationPlayState = "running";
            }}
            onTouchCancel={(event) => { event.currentTarget.style.animationPlayState = "running"; }}
          >
            {[false, true].map((duplicate) => (
              <div
                key={String(duplicate)}
                aria-hidden={duplicate || undefined}
                className={`flex shrink-0 gap-5 pl-5 ${duplicate ? "motion-reduce:hidden" : "motion-reduce:pr-5"}`}
              >
                {testimonials.map((item) => <TestimonialCard key={item.name} item={item} mobile />)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

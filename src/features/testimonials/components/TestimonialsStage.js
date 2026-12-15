"use client";

import { useCallback, useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import TestimonialCard from "./TestimonialCard";
import TestimonialsGrid from "./TestimonialsGrid";
import { testimonials } from "../data/testimonials";

/**
 * "Testimonials" stays fixed in the background while the cards fly in from the sides
 * as you scroll, float gently, and fly back out when you scroll up again.
 * side: -1 = from the left, 1 = from the right. start/end = scroll-progress window (0-1).
 */
const spots = [
  { side: -1, start: 0.05, end: 0.4, rot: -9, pos: "left-[6%] top-[9%]" },
  { side: 1, start: 0.2, end: 0.55, rot: 9, pos: "right-[6%] top-[7%]" },
  { side: -1, start: 0.35, end: 0.7, rot: -6, pos: "left-[34%] bottom-[7%]" },
];

const clamp = (n) => Math.min(1, Math.max(0, n));

export default function TestimonialsStage() {
  const trackRef = useRef(null);
  const cards = useRef([]);

  const onProgress = useCallback((p) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cards.current.forEach((el, i) => {
      if (!el) return;
      const { side, start, end, rot } = spots[i];
      const t = reduce ? 1 : clamp((p - start) / (end - start));
      const e = 1 - Math.pow(1 - t, 3); // ease-out
      el.style.transform = `translate3d(${side * (1 - e) * window.innerWidth * 0.9}px,0,0) rotate(${rot * (1 - e)}deg)`;
      el.style.opacity = String(Math.min(1, t * 2.5));
    });
  }, []);

  useScrollProgress(trackRef, onProgress);

  return (
    <section id="testimonials" className="bg-white">
      {/* desktop: sticky scroll stage */}
      <div ref={trackRef} className="relative h-[260vh] max-[900px]:hidden">
        <div className="sticky top-0 h-screen min-h-[680px] overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 flex select-none items-center justify-center whitespace-nowrap font-sans text-[clamp(80px,15vw,230px)] font-semibold leading-none tracking-[-0.05em] text-ink"
          >
            Testimonials
          </div>
          <h2 className="sr-only">Testimonials</h2>
          {testimonials.map((item, i) => (
            <div
              key={item.name}
              ref={(el) => (cards.current[i] = el)}
              className={`absolute z-[2] w-[360px] opacity-0 will-change-transform ${spots[i].pos}`}
            >
              <div className="animate-bob" style={{ animationDelay: `${i * 1.3}s` }}>
                <TestimonialCard item={item} className="shadow-[0_20px_50px_rgba(11,27,31,.12)]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* small screens: simple list */}
      <div className="hidden px-6 py-20 max-[900px]:block">
        <h2 className="m-0 mb-10 font-sans text-[clamp(44px,13vw,80px)] font-semibold leading-none tracking-[-0.05em]">
          Testimonials
        </h2>
        <TestimonialsGrid />
      </div>
    </section>
  );
}

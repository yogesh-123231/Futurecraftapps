"use client";

import { useCallback, useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "../data/testimonials";

/**
 * Scroll-driven testimonial stage. "Testimonials" stays put in the background.
 *
 * Desktop: cards fly in from different sides (left, top, right, bottom), settle around the word,
 *          float gently, and fly back out the same way when you scroll up.
 * Mobile:  one card at a time enters from its side, floats, then leaves as the next one arrives.
 *
 * Everything is tied to scroll position, so scrolling back reverses the animation automatically.
 */
const spots = [
  { from: "left", start: 0.04, end: 0.32, rot: -9, pos: "left-[5%] top-[8%]" },
  { from: "top", start: 0.2, end: 0.48, rot: 6, pos: "right-[5%] top-[6%]" },
  { from: "right", start: 0.36, end: 0.64, rot: 9, pos: "bottom-[6%] right-[14%]" },
  { from: "bottom", start: 0.52, end: 0.8, rot: -6, pos: "bottom-[6%] left-[14%]" },
];

const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (t) => 1 - Math.pow(1 - t, 3);

function offsetFor(from, amount) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (from === "left") return [-amount * w, 0];
  if (from === "right") return [amount * w, 0];
  if (from === "top") return [0, -amount * h];
  return [0, amount * h];
}

export default function TestimonialsStage() {
  const deskTrack = useRef(null);
  const mobTrack = useRef(null);
  const deskCards = useRef([]);
  const mobCards = useRef([]);

  const onDesktop = useCallback((p) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    deskCards.current.forEach((el, i) => {
      if (!el) return;
      const { from, start, end, rot } = spots[i % spots.length];
      const t = reduce ? 1 : clamp((p - start) / (end - start));
      const e = ease(t);
      const [x, y] = offsetFor(from, (1 - e) * 0.9);
      el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot * (1 - e)}deg)`;
      el.style.opacity = String(Math.min(1, t * 2.5));
    });
  }, []);

  const onMobile = useCallback((p) => {
    const n = testimonials.length;
    mobCards.current.forEach((el, i) => {
      if (!el) return;
      const t = clamp((p - i / n) * n); // 0..1 inside this card's slot
      let v = 1; // 1 = fully on screen
      if (t < 0.25) v = ease(t / 0.25);
      else if (t > 0.75 && i < n - 1) v = 1 - ease((t - 0.75) / 0.25);
      const { from, rot } = spots[i % spots.length];
      const [x, y] = offsetFor(from, (1 - v) * 0.9);
      el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot * (1 - v)}deg)`;
      el.style.opacity = String(Math.min(1, v * 2.5));
    });
  }, []);

  useScrollProgress(deskTrack, onDesktop);
  useScrollProgress(mobTrack, onMobile);

  return (
    <section id="testimonials" className="bg-white">
      <h2 className="sr-only">Testimonials</h2>

      {/* desktop */}
      <div ref={deskTrack} className="relative h-[300vh] max-[900px]:hidden">
        <div className="sticky top-0 h-svh min-h-[680px] overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 flex select-none items-center justify-center whitespace-nowrap font-sans text-[clamp(80px,15vw,230px)] font-semibold leading-none tracking-[-0.05em] text-ink"
          >
            Testimonials
          </div>
          {testimonials.map((item, i) => (
            <div
              key={item.name}
              ref={(el) => (deskCards.current[i] = el)}
              className={`absolute z-[2] w-[340px] opacity-0 will-change-transform ${spots[i % spots.length].pos}`}
            >
              <div className="animate-bob" style={{ animationDelay: `${i * 1.1}s` }}>
                <TestimonialCard item={item} className="shadow-[0_20px_50px_rgba(11,27,31,.12)]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* mobile */}
      <div
        ref={mobTrack}
        className="relative hidden max-[900px]:block"
        style={{ height: `${testimonials.length * 85 + 100}svh` }}
      >
        <div className="sticky top-0 h-svh overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 flex select-none items-center justify-center whitespace-nowrap font-sans text-[13.5vw] font-semibold leading-none tracking-[-0.05em] text-ink"
          >
            Testimonials
          </div>
          {testimonials.map((item, i) => (
            <div key={item.name} className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center px-4">
              <div ref={(el) => (mobCards.current[i] = el)} className="w-[min(88vw,380px)] opacity-0 will-change-transform">
                <div className="animate-bob" style={{ animationDelay: `${i * 0.8}s` }}>
                  <TestimonialCard item={item} className="shadow-[0_20px_50px_rgba(11,27,31,.14)]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

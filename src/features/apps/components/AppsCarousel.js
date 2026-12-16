"use client";

import { useCallback, useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { apps } from "../data/apps";
import AppPanel from "./AppPanel";

/**
 * Mobile: the section pins to the screen and scrolling moves through the apps horizontally.
 * Each card slides off to the LEFT as the next arrives from the right; scrolling back reverses it.
 */
export default function AppsCarousel() {
  const trackRef = useRef(null);
  const slides = useRef([]);
  const dots = useRef([]);

  const onProgress = useCallback((p) => {
    const n = apps.length;
    const pos = Math.min(1, p / 0.88) * (n - 1);
    slides.current.forEach((el, i) => {
      if (!el) return;
      const d = i - pos; // >0 waiting on the right, <0 already gone to the left
      const scale = d < 0 ? 1 + d * 0.06 : 1;
      el.style.transform = `translate3d(${d * 100}%,0,0) scale(${scale})`;
      el.style.opacity = String(d < 0 ? Math.max(0, 1 + d * 0.8) : 1);
    });
    dots.current.forEach((el, i) => {
      if (!el) return;
      const active = Math.abs(i - pos) < 0.5;
      el.style.opacity = active ? "1" : "0.3";
      el.style.width = active ? "22px" : "8px";
    });
  }, []);

  useScrollProgress(trackRef, onProgress);

  return (
    <div ref={trackRef} className="relative hidden max-[900px]:block" style={{ height: `${(apps.length + 1) * 100}svh` }}>
      <div className="sticky top-[76px] h-[calc(100svh-96px)] min-h-[520px] overflow-hidden">
        {apps.map((app, i) => (
          <div key={app.slug} ref={(el) => (slides.current[i] = el)} className="absolute inset-0 will-change-transform">
            <AppPanel app={app} index={i} total={apps.length} variant="slide" />
          </div>
        ))}
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
          {apps.map((app, i) => (
            <span
              key={app.slug}
              ref={(el) => (dots.current[i] = el)}
              className="h-2 w-2 rounded-full bg-ink transition-all duration-300"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

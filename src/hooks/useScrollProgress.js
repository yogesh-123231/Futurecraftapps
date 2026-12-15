"use client";

import { useEffect } from "react";

/**
 * Reports 0 -> 1 progress while a tall (sticky-driven) element scrolls through the viewport.
 * Because progress is tied to scroll position, animations driven by it reverse automatically
 * when the user scrolls back up. `onProgress` must be stable (wrap in useCallback).
 */
export function useScrollProgress(ref, onProgress) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      onProgress(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, onProgress]);
}

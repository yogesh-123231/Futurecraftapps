"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

/** Counts from 0 to `value` when scrolled into view. Uses Indian digit grouping (10,00,000). */
export default function CountUp({ value, duration = 1800, className = "" }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setN(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={`relative inline-block whitespace-nowrap ${className}`}>
      <span className="opacity-0">{value.toLocaleString("en-IN")}</span>
      <span aria-hidden="true" className="absolute inset-0 text-right">{n.toLocaleString("en-IN")}</span>
    </span>
  );
}

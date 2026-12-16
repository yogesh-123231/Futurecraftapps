"use client";

import { useInView } from "@/hooks/useInView";

/** Fades/slides children in once they scroll into view. */
export default function Reveal({ delay = 0, className = "", children }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

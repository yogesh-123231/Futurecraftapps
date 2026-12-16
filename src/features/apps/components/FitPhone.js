"use client";

import { useEffect, useRef, useState } from "react";

const W = 260;
const H = 540;

/** Scales the 260x540 phone to fit the space it is given, so every card gets the same size. */
export default function FitPhone({ max = 1.2, children }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(0.8);

  useEffect(() => {
    const el = ref.current;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setScale(Math.min(max, width / W, height / H));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [max]);

  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center">
      <div className="relative z-[2] shrink-0" style={{ width: W * scale, height: H * scale }}>
        <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
          {children}
        </div>
      </div>
    </div>
  );
}
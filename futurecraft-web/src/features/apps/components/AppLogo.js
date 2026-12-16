"use client";

import { useState } from "react";

/** App icon from Google Play with a letter-tile fallback if it can't load. */
export default function AppLogo({ src, name, size = 56 }) {
  const [failed, setFailed] = useState(false);
  const box = { width: size, height: size };

  if (!src || failed) {
    return (
      <span
        className="flex items-center justify-center rounded-2xl bg-ink font-display text-xl text-white"
        style={box}
      >
        {name[0]}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="rounded-2xl bg-white object-cover shadow-[0_8px_20px_rgba(11,27,31,.25)]"
      style={box}
    />
  );
}

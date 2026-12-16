"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { mobileNav } from "@/config/navigation";

export default function MobileMenu({ className = "" }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setOpen(false);
    }
    function onPointerDown(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const bar = "block h-[2.5px] w-6 rounded-full bg-ink transition-all duration-200";

  return (
    <div ref={rootRef} className={className}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-xl"
      >
        <span className={`${bar} ${open ? "translate-y-[7.5px] rotate-45" : ""}`} />
        <span className={`${bar} ${open ? "opacity-0" : ""}`} />
        <span className={`${bar} ${open ? "-translate-y-[7.5px] -rotate-45" : ""}`} />
      </button>

      <nav
        id="mobile-nav-menu"
        aria-hidden={!open}
        className={`absolute right-4 top-full z-50 w-56 rounded-2xl bg-ink p-3 text-lg font-bold text-white shadow-[0_20px_50px_rgba(11,27,31,.35)] transition-all duration-200 ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {mobileNav.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-white transition-colors hover:bg-white/10 hover:text-lime active:text-lime"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

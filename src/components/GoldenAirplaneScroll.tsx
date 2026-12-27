"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Golden airplane scroll indicator (original implementation).
 * A thin golden flight path grows across the top of the screen as the
 * visitor scrolls, and a small golden airplane rides at its tip.
 */
export default function GoldenAirplaneScroll() {
  const [progress, setProgress] = useState(0);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      frame.current = null;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(ratio);
    };
    const onScroll = () => {
      if (frame.current === null) {
        frame.current = window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  const percent = progress * 100;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-6 motion-reduce:hidden"
    >
      {/* Flight path already travelled */}
      <div
        className="absolute left-0 top-[11px] h-[3px] rounded-r-full bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300 shadow-[0_0_8px_rgba(245,197,66,0.8)]"
        style={{ width: `${percent}%` }}
      />
      {/* Dotted path still ahead */}
      <div className="absolute inset-x-0 top-[12px] -z-10 border-t-2 border-dotted border-amber-400/25" />
      {/* The airplane */}
      <div
        className="absolute top-0 -translate-x-1/2 transition-transform duration-100 ease-linear"
        style={{ left: `${percent}%` }}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          className="rotate-45 drop-shadow-[0_0_6px_rgba(245,197,66,0.9)]"
        >
          <path
            d="M21.5 15.5v-2l-8.5-5V3.2a1.2 1.2 0 0 0-2.4 0v5.3l-8.5 5v2l8.5-2.6v5l-2.3 1.7v1.5l3.5-1 3.5 1v-1.5L13 17.9v-5l8.5 2.6z"
            fill="#F5C542"
            stroke="#B8860B"
            strokeWidth="0.6"
          />
        </svg>
      </div>
    </div>
  );
}

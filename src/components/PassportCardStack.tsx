"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Check } from "lucide-react";

interface PassportStackCard {
  id: string;
  title: string;
  tag: string;
  desc: string;
  proof: string;
}

const PASSPORT_CARDS: PassportStackCard[] = [
  {
    id: "work-done",
    title: "End-to-End Support",
    tag: "EXECUTION",
    desc: "End-to-end handling from error-free form filing to final dispatch.",
    proof: "Full Ownership",
  },
  {
    id: "pay-after-work",
    title: "Pay After Work",
    tag: "ZERO RISK",
    desc: "No upfront risk—pay only after your application milestone is verified.",
    proof: "Transparent Pricing",
  },
  {
    id: "all-india-services",
    title: "All-India Services",
    tag: "PAN-INDIA",
    desc: "Complete online support across all 28 States, 8 UTs, and 37 RPOs.",
    proof: "36 States & UTs",
  },
  {
    id: "annexure-affidavit",
    title: "Annexure & Affidavit Support",
    tag: "LEGAL",
    desc: "Exact drafting for Annexures C, D, E, F, G, H, Gazette & legal affidavits.",
    proof: "Careful Pre-Check",
  },
  {
    id: "mea-apostille",
    title: "MEA Apostille & Attestation",
    tag: "GLOBAL",
    desc: "Hague Apostille and Embassy Attestation for personal, educational & commercial docs.",
    proof: "MEA Verified",
  },
  {
    id: "counter-readiness",
    title: "Counter-Ready Files",
    tag: "PRE-CHECKED",
    desc: "Every document pre-audited before your PSK/POPSK visit for first-pass clearance.",
    proof: "Error-Free Files",
  },
  {
    id: "vital-identity",
    title: "Vital & Identity Documents",
    tag: "ALL-IN-ONE",
    desc: "PAN, Aadhaar updates, Birth/Marriage Certificates, Domicile & Ration Card support.",
    proof: "One Desk",
  },
];

type DeckPhase = "idle" | "dragging" | "swing-out" | "tuck-back";

export default function PassportCardStack() {
  const [order, setOrder] = useState<number[]>(() =>
    PASSPORT_CARDS.map((_, i) => i)
  );
  const [phase, setPhase] = useState<DeckPhase>("idle");
  const [dragX, setDragX] = useState(0);
  const [swingDir, setSwingDir] = useState<1 | -1>(1);
  const [sheenPos, setSheenPos] = useState({ x: 25, y: 20, active: false });

  const pointerStartRef = useRef<{
    x: number;
    y: number;
    time: number;
    pointerId: number;
  } | null>(null);
  const timeoutsRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const triggerRecycle = useCallback(
    (dir: 1 | -1) => {
      if (phase === "swing-out" || phase === "tuck-back") return;
      clearTimers();
      setSwingDir(dir);
      setPhase("swing-out");

      const t1 = window.setTimeout(() => {
        setOrder((prev) => [...prev.slice(1), prev[0]]);
        setDragX(0);
        setPhase("tuck-back");

        const t2 = window.setTimeout(() => {
          setPhase("idle");
        }, 280);
        timeoutsRef.current.push(t2);
      }, 210);

      timeoutsRef.current.push(t1);
    },
    [clearTimers, phase]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase === "swing-out" || phase === "tuck-back") return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: performance.now(),
      pointerId: e.pointerId,
    };
    setPhase("dragging");
    setDragX(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      setSheenPos({ x: px, y: py, active: true });
    }

    if (phase !== "dragging" || !pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    setDragX(dx);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== "dragging" || !pointerStartRef.current) return;
    const start = pointerStartRef.current;
    pointerStartRef.current = null;

    if (e.currentTarget.hasPointerCapture(start.pointerId)) {
      e.currentTarget.releasePointerCapture(start.pointerId);
    }

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const elapsed = Math.max(16, performance.now() - start.time);
    const velocity = dx / elapsed;

    // Quick tap / click without drag -> advance smoothly
    if (Math.abs(dx) < 6 && Math.abs(dy) < 8) {
      triggerRecycle(1);
      return;
    }

    // Swiped past threshold (80px) or fast flick
    if (Math.abs(dx) >= 80 || Math.abs(velocity) >= 0.45) {
      triggerRecycle(dx >= 0 ? 1 : -1);
      return;
    }

    // Snap back smoothly to center
    setDragX(0);
    setPhase("idle");
  };

  return (
    <div
      className="mt-2 w-full select-none"
      aria-label="Passport Experts Guarantee Infinite Card Stack"
    >
      <div className="relative w-full h-[230px] sm:h-[246px]">
        {order.map((cardIdx, stackPos) => {
          const card = PASSPORT_CARDS[cardIdx];
          const isFront = stackPos === 0;
          const isPeeking = stackPos === 1 || stackPos === 2;
          const isSwingingFront = isFront && phase === "swing-out";

          // Compute transform, z-index, opacity, shadow by stack slot
          let transform = "translate3d(0px, 18px, 0) scale(0.90)";
          let opacity = 0;
          let zIndex = 1;
          let transition =
            "transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease";

          if (isFront) {
            zIndex = 30;
            opacity = 1;
            if (phase === "dragging") {
              transition = "none";
              const arcY = Math.min(18, Math.abs(dragX) * 0.06);
              transform = `translate3d(${dragX}px, ${arcY}px, 0) rotate(${dragX * 0.04}deg)`;
            } else if (isSwingingFront) {
              transition =
                "transform 210ms cubic-bezier(0.22, 1, 0.36, 1), opacity 210ms ease";
              transform = `translate3d(${swingDir * 310}px, -16px, 0) rotate(${swingDir * 11}deg) scale(0.95)`;
              opacity = 0.92;
            } else {
              transform = "translate3d(0px, 0px, 0) scale(1) rotate(0deg)";
            }
          } else if (stackPos === 1) {
            zIndex = 20;
            opacity = 1;
            transform =
              phase === "swing-out"
                ? "translate3d(0px, 2px, 0) scale(0.99)"
                : "translate3d(0px, 8px, 0) scale(0.96)";
          } else if (stackPos === 2) {
            zIndex = 10;
            opacity = 0.96;
            transform =
              phase === "swing-out"
                ? "translate3d(0px, 10px, 0) scale(0.95)"
                : "translate3d(0px, 16px, 0) scale(0.92)";
          } else {
            zIndex = 1;
            opacity = 0;
            transform = "translate3d(0px, 18px, 0) scale(0.90)";
          }

          return (
            <div
              key={card.id}
              onPointerDown={isFront ? handlePointerDown : undefined}
              onPointerMove={isFront ? handlePointerMove : undefined}
              onPointerUp={isFront ? finishDrag : undefined}
              onPointerCancel={isFront ? finishDrag : undefined}
              onPointerLeave={
                isFront
                  ? () => setSheenPos((prev) => ({ ...prev, active: false }))
                  : undefined
              }
              style={{
                transform,
                opacity,
                zIndex,
                transition,
                touchAction: isFront ? "pan-y" : "auto",
                background:
                  stackPos === 0
                    ? "radial-gradient(circle at 20% 18%, #16366B 0%, #0B1D3A 68%, #071429 100%)"
                    : stackPos === 1
                    ? "linear-gradient(165deg, #0D2245 0%, #08162E 100%)"
                    : "linear-gradient(165deg, #091934 0%, #061022 100%)",
                border: "1px solid rgba(212, 175, 55, 0.45)",
                boxShadow: isFront
                  ? "0 16px 34px -10px rgba(7, 20, 41, 0.55), inset 0 1px 0 rgba(245, 225, 153, 0.16)"
                  : "0 12px 24px -12px rgba(5, 13, 28, 0.72)",
              }}
              className={`absolute inset-x-0 top-0 h-[212px] sm:h-[228px] rounded-2xl p-4 sm:p-5 flex flex-col justify-between overflow-hidden ${
                isFront
                  ? phase === "dragging"
                    ? "cursor-grabbing pointer-events-auto"
                    : "cursor-grab pointer-events-auto"
                  : isPeeking
                  ? "pointer-events-none"
                  : "pointer-events-none"
              }`}
            >
              {/* Subtle Guilloché Security-Line Background Pattern */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-[0.07]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(35deg, rgba(212,175,55,0.65) 0px, rgba(212,175,55,0.65) 1px, transparent 1px, transparent 11px), repeating-linear-gradient(-35deg, rgba(212,175,55,0.45) 0px, rgba(212,175,55,0.45) 1px, transparent 1px, transparent 11px)",
                }}
              />

              {/* Dynamic Gold-Foil Light Sheen */}
              {isFront && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                  style={{
                    opacity: sheenPos.active ? 1 : 0.35,
                    background: `radial-gradient(320px circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(245, 225, 153, 0.16), transparent 65%)`,
                  }}
                />
              )}

              {/* Header Row: Uppercase Label | Gold-Bordered Category Pill */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#E5C158] truncate">
                  PASSPORT EXPERTS • GUARANTEE
                </span>

                <span className="shrink-0 px-2.5 py-0.5 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/10 text-[#F5E199] text-[10px] font-mono font-bold tracking-wider uppercase">
                  {card.tag}
                </span>
              </div>

              {/* Center Content: Bold Title + 1-2 Line Description + Proof Pill */}
              <div className="relative z-10 space-y-1.5 my-auto py-1">
                <h3 className="text-base sm:text-xl font-black text-white tracking-tight leading-snug">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#E2E8F0]/90 leading-snug line-clamp-2 max-w-[62ch]">
                  {card.desc}
                </p>
                <div className="pt-0.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-[#D4AF37]/35 text-[#F8FAFC] text-[11px] font-semibold">
                    <Check
                      className="w-3 h-3 text-[#E5C158] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{card.proof}</span>
                  </span>
                </div>
              </div>

              {/* Footer Strip: Centered Swipe Hint */}
              <div className="relative z-10 flex items-center justify-center pt-2 border-t border-[#D4AF37]/20">
                <span className="text-[10px] font-mono font-semibold text-[#E5C158]/80">
                  Swipe ← →
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

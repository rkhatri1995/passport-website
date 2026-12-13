"use client";

import React, { useEffect, useRef, useState } from "react";

interface LoadingScreenProps {
  onComplete?: () => void;
}

const TARGET_WORD = ["W", "E", "L", "C", "O", "M", "E"] as const;
const FLAP_ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const INTRO_STORAGE_KEY = "intro_seen";

interface TileState {
  current: string;
  previous: string;
  flipKey: number;
  locked: boolean;
}

function randomAlpha(exclude?: string): string {
  let ch = FLAP_ALPHA[Math.floor(Math.random() * FLAP_ALPHA.length)];
  if (exclude && ch === exclude) {
    ch = FLAP_ALPHA[(FLAP_ALPHA.indexOf(ch) + 7) % FLAP_ALPHA.length];
  }
  return ch;
}

function createInitialScrambledTiles(): TileState[] {
  return TARGET_WORD.map((target) => {
    const startChar = randomAlpha(target);
    return {
      current: startChar,
      previous: randomAlpha(startChar),
      flipKey: 1,
      locked: false,
    };
  });
}

function getQuadPoint(
  t: number,
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number }
) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
  };
}

function getQuadTangent(
  t: number,
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number }
) {
  const mt = 1 - t;
  return {
    dx: 2 * mt * (p1.x - p0.x) + 2 * t * (p2.x - p1.x),
    dy: 2 * mt * (p1.y - p0.y) + 2 * t * (p2.y - p1.y),
  };
}

function drawBrightGoldPlane(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  scale: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  ctx.shadowColor = "rgba(245, 208, 97, 0.9)";
  ctx.shadowBlur = 16;

  // Main bright metallic gold body (~38px span)
  const bodyGrad = ctx.createLinearGradient(-20, -16, 20, 16);
  bodyGrad.addColorStop(0, "#D4AF37");
  bodyGrad.addColorStop(0.5, "#F5D061");
  bodyGrad.addColorStop(1, "#FFF6D1");
  ctx.fillStyle = bodyGrad;

  ctx.beginPath();
  ctx.moveTo(20, 0); // sharp nose
  ctx.lineTo(7, -3.2);
  ctx.lineTo(-3, -19); // left swept wing
  ctx.lineTo(-8.5, -19);
  ctx.lineTo(-2.5, -3.2);
  ctx.lineTo(-14, -2.5);
  ctx.lineTo(-18.5, -8.5); // left tail fin
  ctx.lineTo(-21.5, -8.5);
  ctx.lineTo(-17.5, 0); // tail center
  ctx.lineTo(-21.5, 8.5);
  ctx.lineTo(-18.5, 8.5); // right tail fin
  ctx.lineTo(-14, 2.5);
  ctx.lineTo(-2.5, 3.2);
  ctx.lineTo(-8.5, 19); // right swept wing
  ctx.lineTo(-3, 19);
  ctx.lineTo(7, 3.2);
  ctx.closePath();
  ctx.fill();

  // Bright fuselage highlight spine (#FFF6D1)
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#FFF6D1";
  ctx.beginPath();
  ctx.moveTo(19, 0);
  ctx.lineTo(2, -1.5);
  ctx.lineTo(-15, -0.9);
  ctx.lineTo(-15, 0.9);
  ctx.lineTo(2, 1.5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawTaperedContrail(
  ctx: CanvasRenderingContext2D,
  trail: { x: number; y: number }[]
) {
  if (trail.length < 2) return;
  ctx.save();
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(245, 208, 97, 0.75)";
  ctx.shadowBlur = 10;

  for (let i = 1; i < trail.length; i++) {
    const ratio = i / (trail.length - 1); // 0 at oldest tail -> 1 at plane nose
    const alpha = Math.pow(ratio, 1.6) * 0.85;
    const width = ratio * 3.5;

    ctx.beginPath();
    ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
    ctx.lineTo(trail[i].x, trail[i].y);
    ctx.strokeStyle = `rgba(245, 208, 97, ${alpha})`;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  ctx.restore();
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  // Default null on SSR/initial hydration to eliminate reload flash
  const [shouldRender, setShouldRender] = useState(false);
  const [tiles, setTiles] = useState<TileState[]>(createInitialScrambledTiles);
  const [allLocked, setAllLocked] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Step 1: Check sessionStorage after mount before rendering overlay
  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    if (!seen) {
      setTiles(createInitialScrambledTiles());
      setShouldRender(true);
    } else {
      document.documentElement.classList.remove("intro-pending");
    }
  }, []);

  // Step 2: Run Split-Flap + Canvas Airplanes + Curtain Exit once overlay is mounted
  useEffect(() => {
    if (!shouldRender) return;

    // Overlay is now in the DOM covering 100% of the viewport; safe to reveal underlying DOM for curtain exit
    document.documentElement.classList.remove("intro-pending");

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const restoreScroll = () => {
      document.documentElement.classList.remove("intro-pending");
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };

    const markSeenAndUnmount = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      try {
        window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // ignore storage errors
      }
      restoreScroll();
      setShouldRender(false);
      onCompleteRef.current?.();
    };

    // Split-Flap Staggered Scramble:
    // Tile 0 locks at 0.50s, Tile 1 at 0.65s, ..., Tile 6 locks at 1.40s
    const stepsPerTile = 6;
    TARGET_WORD.forEach((targetChar, tileIdx) => {
      const lockTimeMs = 500 + tileIdx * 150;
      const stepDelayMs = lockTimeMs / stepsPerTile;

      for (let step = 1; step <= stepsPerTile; step++) {
        const isFinalLock = step === stepsPerTile;
        const t = setTimeout(() => {
          setTiles((prev) =>
            prev.map((tile, idx) => {
              if (idx !== tileIdx) return tile;
              const nextChar = isFinalLock ? targetChar : randomAlpha(tile.current);
              return {
                previous: tile.current,
                current: nextChar,
                flipKey: tile.flipKey + 1,
                locked: isFinalLock,
              };
            })
          );

          if (tileIdx === TARGET_WORD.length - 1 && isFinalLock) {
            setAllLocked(true);
          }
        }, Math.round(step * stepDelayMs));

        timersRef.current.push(t);
      }
    });

    // Full-screen 60fps Dual Crossing Airplanes Canvas
    let rafId = 0;
    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext("2d") : null;

    const setupCanvasSize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      if (ctx) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);
      }
    };

    setupCanvasSize();
    window.addEventListener("resize", setupCanvasSize);

    const trail1: { x: number; y: number }[] = [];
    const trail2: { x: number; y: number }[] = [];
    const MAX_TRAIL_POINTS = 46;
    const animStart = performance.now();
    const flightDurationMs = 1800;

    const renderFrame = (now: number) => {
      if (!canvas || !ctx) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const rawT = Math.max(0, Math.min(1, (now - animStart) / flightDurationMs));
      // Smooth cubic ease-in-out
      const t =
        rawT < 0.5
          ? 4 * rawT * rawT * rawT
          : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

      const p1Start = { x: -40, y: h + 40 };
      const p1Ctrl = { x: w * 0.48, y: h * 0.28 };
      const p1End = { x: w + 60, y: -40 };

      const p2Start = { x: w + 40, y: h + 40 };
      const p2Ctrl = { x: w * 0.52, y: h * 0.28 };
      const p2End = { x: -60, y: -40 };

      const pos1 = getQuadPoint(t, p1Start, p1Ctrl, p1End);
      const tan1 = getQuadTangent(t, p1Start, p1Ctrl, p1End);
      const ang1 = Math.atan2(tan1.dy, tan1.dx);

      const pos2 = getQuadPoint(t, p2Start, p2Ctrl, p2End);
      const tan2 = getQuadTangent(t, p2Start, p2Ctrl, p2End);
      const ang2 = Math.atan2(tan2.dy, tan2.dx);

      if (rawT < 1) {
        trail1.push(pos1);
        if (trail1.length > MAX_TRAIL_POINTS) trail1.shift();

        trail2.push(pos2);
        if (trail2.length > MAX_TRAIL_POINTS) trail2.shift();
      } else {
        // Gently fade trails after planes clear the viewport
        if (trail1.length > 0) trail1.shift();
        if (trail2.length > 0) trail2.shift();
      }

      drawTaperedContrail(ctx, trail1);
      drawTaperedContrail(ctx, trail2);

      if (rawT < 1) {
        const planeScale = w < 640 ? 0.85 : 1.0; // ~34px–40px wingspan
        drawBrightGoldPlane(ctx, pos1.x, pos1.y, ang1, planeScale);
        drawBrightGoldPlane(ctx, pos2.x, pos2.y, ang2, planeScale);
      }

      // Crossing Sparkle Flare when both paths intersect at t ≈ 0.5 above the board
      if (t >= 0.4 && t <= 0.82) {
        const cross1 = getQuadPoint(0.5, p1Start, p1Ctrl, p1End);
        const cross2 = getQuadPoint(0.5, p2Start, p2Ctrl, p2End);
        const cx = (cross1.x + cross2.x) / 2;
        const cy = (cross1.y + cross2.y) / 2;

        const flareP = (t - 0.4) / 0.42;
        const pulse = Math.sin(flareP * Math.PI);
        const radius = 32 + flareP * 92;

        ctx.save();
        const radial = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        radial.addColorStop(0, `rgba(255, 246, 209, ${0.95 * pulse})`);
        radial.addColorStop(0.28, `rgba(245, 208, 97, ${0.9 * pulse})`);
        radial.addColorStop(0.65, `rgba(245, 208, 97, ${0.28 * pulse})`);
        radial.addColorStop(1, "rgba(245, 208, 97, 0)");

        ctx.fillStyle = radial;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Expanding star rays
        const mainSpike = 28 * pulse;
        const diagSpike = 16 * pulse;
        ctx.strokeStyle = `rgba(255, 246, 209, ${0.9 * pulse})`;
        ctx.lineWidth = 2;
        ctx.shadowColor = "rgba(245, 208, 97, 0.9)";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(cx - mainSpike, cy);
        ctx.lineTo(cx + mainSpike, cy);
        ctx.moveTo(cx, cy - mainSpike);
        ctx.lineTo(cx, cy + mainSpike);
        ctx.moveTo(cx - diagSpike, cy - diagSpike);
        ctx.lineTo(cx + diagSpike, cy + diagSpike);
        ctx.moveTo(cx + diagSpike, cy - diagSpike);
        ctx.lineTo(cx - diagSpike, cy + diagSpike);
        ctx.stroke();
        ctx.restore();
      }

      if (rawT < 1 || trail1.length > 0 || trail2.length > 0) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    // Curtain Exit at 2.4s -> 700ms slide up -> unmount at 3.12s
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 2400);

    const unmountTimer = setTimeout(() => {
      markSeenAndUnmount();
    }, 3120);

    timersRef.current.push(exitTimer, unmountTimer);

    return () => {
      window.removeEventListener("resize", setupCanvasSize);
      window.cancelAnimationFrame(rafId);
      timersRef.current.forEach(clearTimeout);
      restoreScroll();
    };
  }, [shouldRender]);

  const handleSkip = () => {
    timersRef.current.forEach(clearTimeout);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    document.documentElement.classList.remove("intro-pending");
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    completedRef.current = true;
    setShouldRender(false);
    onCompleteRef.current?.();
  };

  if (!shouldRender) return null;

  return (
    <div
      id="welcome-loading-screen"
      role="status"
      aria-label="Welcome animation"
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #0B1D3A 0%, #070D19 72%, #050912 100%)",
        transform: isExiting ? "translateY(-100%)" : "translateY(0%)",
        transition: "transform 700ms cubic-bezier(0.76, 0, 0.24, 1)",
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* Faint Grid / Radar Texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(245,208,97,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,208,97,0.05) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute w-[520px] h-[520px] sm:w-[760px] sm:h-[760px] rounded-full border border-[#F5D061]/[0.07] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full border border-[#F5D061]/[0.09] pointer-events-none"
      />

      {/* Full-Screen 60fps Dual Crossing Airplanes Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* Centerpiece: Mechanical Airport Split-Flap Board */}
      <div className="relative z-20 flex flex-col items-center justify-center px-3 text-center max-w-full">
        <div className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#F5D061] mb-4 sm:mb-5">
          ALL-INDIA DOCUMENT DESK • 37 RPOS
        </div>

        {/* 7 Split-Flap Tiles */}
        <div
          className="flex items-center justify-center gap-1.5 sm:gap-2.5 md:gap-3"
          aria-label="WELCOME"
        >
          {tiles.map((tile, idx) => (
            <div
              key={idx}
              style={{
                perspective: "800px",
                background: "linear-gradient(180deg, #162238 0%, #0A111F 100%)",
                boxShadow:
                  "0 14px 30px rgba(0,0,0,0.7), inset 0 2px 6px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,246,209,0.12)",
              }}
              className={`relative w-10 h-14 sm:w-16 sm:h-24 md:w-20 md:h-28 rounded-lg sm:rounded-xl border transition-colors duration-300 overflow-hidden ${
                tile.locked ? "border-[#F5D061]/60" : "border-[#F5D061]/30"
              }`}
            >
              {/* Static Base Top Half */}
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#17253D] to-[#101B2E] overflow-hidden">
                <div
                  className="w-full h-[200%] flex items-center justify-center font-mono font-black text-2xl sm:text-4xl md:text-5xl text-[#F5D061]"
                  style={{ textShadow: "0 0 12px rgba(245, 208, 97, 0.35)" }}
                >
                  {tile.current}
                </div>
              </div>

              {/* Static Base Bottom Half */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-[#0C1524] to-[#080F1B] overflow-hidden">
                <div
                  className="-translate-y-1/2 w-full h-[200%] flex items-center justify-center font-mono font-black text-2xl sm:text-4xl md:text-5xl text-[#F5D061]"
                  style={{ textShadow: "0 0 12px rgba(245, 208, 97, 0.35)" }}
                >
                  {tile.current}
                </div>
              </div>

              {/* Animated 3D RotateX Top Flap Dropping */}
              <div
                key={`top-${tile.flipKey}`}
                style={{
                  transformOrigin: "bottom center",
                  animation: "splitFlapTopDrop 120ms ease-in forwards",
                  backfaceVisibility: "hidden",
                }}
                className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#1A2A45] to-[#111D32] overflow-hidden"
              >
                <div
                  className="w-full h-[200%] flex items-center justify-center font-mono font-black text-2xl sm:text-4xl md:text-5xl text-[#FFF6D1]"
                  style={{ textShadow: "0 0 10px rgba(245, 208, 97, 0.35)" }}
                >
                  {tile.previous}
                </div>
              </div>

              {/* Animated 3D RotateX Bottom Flap Landing */}
              <div
                key={`bot-${tile.flipKey}`}
                style={{
                  transformOrigin: "top center",
                  animation: "splitFlapBotDrop 120ms ease-out forwards",
                  backfaceVisibility: "hidden",
                }}
                className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-[#0D1727] to-[#080F1B] overflow-hidden"
              >
                <div
                  className="-translate-y-1/2 w-full h-[200%] flex items-center justify-center font-mono font-black text-2xl sm:text-4xl md:text-5xl text-[#F5D061]"
                  style={{ textShadow: "0 0 12px rgba(245, 208, 97, 0.35)" }}
                >
                  {tile.current}
                </div>
              </div>

              {/* 1px Horizontal Center Split Line + Side Hinges */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-black shadow-[0_1px_0_rgba(255,255,255,0.08)] z-20 pointer-events-none flex items-center justify-between"
              >
                <span className="w-1 h-2 bg-[#23324D] border-r border-black/80 rounded-r-xs -ml-px" />
                <span className="w-1 h-2 bg-[#23324D] border-l border-black/80 rounded-l-xs -mr-px" />
              </div>
            </div>
          ))}
        </div>

        {/* Brand Sub-line + CLEARED Status Pill */}
        <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] text-[#E2E8F0] uppercase">
          <span>THE PASSPORTS EXPERTS</span>
          <span className="text-[#F5D061]/45">•</span>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border text-[10px] tracking-[0.18em] transition-all duration-300 ${
              allLocked
                ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.45)]"
                : "border-white/15 bg-white/5 text-white/45"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                allLocked
                  ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                  : "bg-white/30"
              }`}
            />
            <span>CLEARED</span>
          </span>
        </div>
      </div>

      {/* Minimal Subtle Skip Intro Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7 z-30 px-3.5 py-2 min-h-[38px] rounded-full bg-white/5 hover:bg-white/10 border border-[#F5D061]/30 text-[#F5D061]/85 hover:text-[#FFF6D1] text-[11px] font-mono tracking-[0.18em] uppercase transition-colors cursor-pointer"
      >
        SKIP INTRO
      </button>

      <style jsx>{`
        @keyframes splitFlapTopDrop {
          0% {
            transform: rotateX(0deg);
          }
          100% {
            transform: rotateX(-90deg);
          }
        }
        @keyframes splitFlapBotDrop {
          0% {
            transform: rotateX(90deg);
          }
          100% {
            transform: rotateX(0deg);
          }
        }
      `}</style>
    </div>
  );
}

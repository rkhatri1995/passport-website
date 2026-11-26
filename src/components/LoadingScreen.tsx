"use client";

import React, { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // 6.8s: start graceful dissolve, 7.5s: remove from DOM
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 6800);

    const removeTimer = setTimeout(() => {
      setIsRemoved(true);
      if (onComplete) onComplete();
    }, 7500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      setIsRemoved(true);
      if (onComplete) onComplete();
    }, 500);
  };

  if (isRemoved) return null;

  return (
    <div
      id="welcome-loading-screen"
      className={`fixed inset-0 z-[99999] bg-[#FAF7F2] flex items-center justify-center overflow-hidden transition-all duration-700 ease-out ${
        isFadingOut ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      <div className="welcome-stage">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute w-[600px] h-[600px] bg-gradient-to-tr from-black/5 via-neutral-400/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* User's Exact Two-Layer Zoom & Reveal Effect (White Background = Black Text) */}
        <div className="welcome-logo welcome-zoom">Welcome</div>
        <div className="welcome-logo welcome-reveal">Welcome</div>

        {/* Brand Tagline (Pure Black Text on White/Cream) */}
        <div className="welcome-tagline">
          <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping" />
          <span className="font-bold text-black">The Passport Experts</span>
          <span className="text-neutral-400">·</span>
          <span className="text-neutral-700">Sonipat POPSK Hub</span>
        </div>

        {/* Skip Button: Black Background = White Text */}
        <button
          onClick={handleSkip}
          className="absolute bottom-6 right-6 z-10 px-4 py-1.5 rounded-full bg-black hover:bg-neutral-800 text-white text-[11px] font-mono tracking-widest transition-all cursor-pointer shadow-md"
        >
          SKIP INTRO →
        </button>
      </div>
    </div>
  );
}

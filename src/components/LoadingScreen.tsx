"use client";

import React, { useEffect, useRef, useState } from "react";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      setIsRemoved(true);
      if (onCompleteRef.current) onCompleteRef.current();
    };

    // 4.2s: start graceful dissolve, 4.8s: remove from DOM and hand off
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 4200);

    const removeTimer = setTimeout(finish, 4800);
    timersRef.current = [fadeTimer, removeTimer];

    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleSkip = () => {
    timersRef.current.forEach(clearTimeout);
    setIsFadingOut(true);
    const skipTimer = setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      setIsRemoved(true);
      if (onCompleteRef.current) onCompleteRef.current();
    }, 350);
    timersRef.current.push(skipTimer);
  };

  if (isRemoved) return null;

  return (
    <div
      id="welcome-loading-screen"
      role="status"
      aria-label="Welcome animation"
      className={`fixed inset-0 z-[99999] bg-[#FAF7F2] flex items-center justify-center overflow-hidden transition-all duration-700 ease-out ${
        isFadingOut ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      <div className="welcome-stage">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute w-[600px] h-[600px] bg-gradient-to-tr from-black/5 via-neutral-400/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Flying Aeroplane & Animated Curved Contrail Layer */}
        <div className="welcome-plane-wrap" aria-hidden="true">
          <svg
            viewBox="0 0 1200 600"
            preserveAspectRatio="none"
            className="w-full h-full opacity-80"
          >
            <path
              d="M -40 440 Q 480 220 1260 110"
              fill="none"
              stroke="#b8963e"
              strokeWidth="2.5"
              strokeDasharray="10 10"
              className="welcome-flight-arc"
            />
          </svg>

          {/* Commercial Jet Aeroplane Icon */}
          <div className="welcome-plane">
            <div className="relative flex items-center">
              <span className="h-[2px] w-16 sm:w-24 bg-gradient-to-l from-[#b8963e]/80 to-transparent rounded-full mr-1 rotate-12" />
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-11 h-11 sm:w-16 sm:h-16 text-[#0F172A] rotate-[72deg]"
              >
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Two-Layer Zoom & Reveal Effect (White/Cream Background = Black Text) */}
        <div className="welcome-logo welcome-zoom">Welcome</div>
        <div className="welcome-logo welcome-reveal">Welcome</div>

        {/* Brand Tagline */}
        <div className="welcome-tagline px-4 text-center">
          <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping shrink-0" />
          <span className="font-bold text-black">The Passports Experts</span>
          <span className="text-neutral-400">·</span>
          <span className="text-neutral-700">Pan-India Document Consultancy</span>
        </div>

        {/* Skip Button */}
        <button
          type="button"
          onClick={handleSkip}
          className="absolute bottom-6 right-6 z-10 px-4 py-2 min-h-[40px] rounded-full bg-black hover:bg-neutral-800 text-white text-[11px] font-mono tracking-widest transition-all cursor-pointer shadow-md"
        >
          SKIP INTRO →
        </button>
      </div>
    </div>
  );
}

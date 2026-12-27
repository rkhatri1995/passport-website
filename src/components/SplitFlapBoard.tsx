"use client";

import React, { useEffect, useState } from "react";
import { Plane, Zap, ShieldCheck, MapPin } from "lucide-react";

const FLIGHT_STATUSES = [
  {
    code: "TPE 101",
    label: "TATKAAL DISPATCH",
    status: "24-72 HOURS",
    icon: Zap,
    badge: "EXPEDITED",
  },
  {
    code: "MEA 202",
    label: "GOVT COMPLIANCE",
    status: "DOCUMENT PRE-CHECK",
    icon: ShieldCheck,
    badge: "VERIFIED",
  },
  {
    code: "POPSK 01",
    label: "SONIPAT APPOINTMENTS",
    status: "DAILY SLOTS READY",
    icon: MapPin,
    badge: "LOCAL HUB",
  },
  {
    code: "TPE 404",
    label: "RENEWAL & REISSUE",
    status: "CAREFUL PRE-CHECK",
    icon: Plane,
    badge: "SUPPORTED",
  },
];

export default function SplitFlapBoard() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % FLIGHT_STATUSES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = FLIGHT_STATUSES[currentIndex];
  const Icon = current.icon;

  return (
    <div className="w-full max-w-4xl mx-auto rounded-xl bg-white border border-neutral-300 shadow-xl p-3 sm:p-4 font-mono select-none">
      {/* Board Header Bar (White Background = Black Text) */}
      <div className="flex items-center justify-between border-b border-neutral-200 pb-2 mb-3 text-[11px] text-black">
        <div className="flex items-center gap-2">
          <Plane className="w-3.5 h-3.5 text-black" />
          <span className="font-bold tracking-widest text-black uppercase">
            LIVE EMBASSY &amp; PSK METRICS
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-black animate-ping" />
          <span className="px-2 py-0.5 rounded bg-black text-white font-bold text-[10px]">
            REAL-TIME SYNC
          </span>
        </div>
      </div>

      {/* Main Split Flap Display */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-center bg-[#FAF7F2] rounded-lg p-2.5 sm:p-3 border border-neutral-200">
        {/* Column 1: Flight / Service Code (Black Background = White Text) */}
        <div className="flex items-center gap-2">
          <div className="px-2.5 py-1 rounded bg-black border border-black text-xs font-bold text-white tracking-wider">
            {current.code}
          </div>
          <span className="text-[11px] font-bold text-black uppercase tracking-wider">
            {current.badge}
          </span>
        </div>

        {/* Column 2: Service Label (Cream Background = Black Text) */}
        <div className="sm:col-span-2 flex items-center gap-2">
          <Icon className="w-4 h-4 text-black shrink-0" />
          <div className="text-xs sm:text-sm font-bold text-black tracking-wide uppercase truncate">
            {current.label}
          </div>
        </div>

        {/* Column 3: Status Flap (Black Background = White Text) */}
        <div className="flex justify-start sm:justify-end">
          <div className="px-3 py-1 rounded bg-black border border-black text-xs sm:text-sm font-black tracking-widest text-white shadow-sm">
            {current.status}
          </div>
        </div>
      </div>
    </div>
  );
}

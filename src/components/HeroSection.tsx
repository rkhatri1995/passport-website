"use client";

import React, { useState, useRef, useEffect } from "react";
import Passport3DViewer from "./Passport3DViewer";
import { Zap, ArrowRight, Sparkles, ChevronDown, Check, Lock, Globe, Users } from "lucide-react";

interface HeroSectionProps {
  onOpenWizard: (service?: string) => void;
  onOpenTatkaalChecker: () => void;
  onOpenAI: () => void;
}

const SERVICE_OPTIONS = [
  { 
    id: "Tatkaal Passport", 
    name: "Tatkaal Fast-Track", 
    timeline: "1–3 Days", 
    desc: "Priority MEA queue with pre-vetted tatkaal documentation",
    urgent: true 
  },
  { 
    id: "Fresh Passport", 
    name: "Fresh / Normal Passport", 
    timeline: "10–20 Days", 
    desc: "First-time adult applicants & normal processing",
    urgent: false 
  },
  { 
    id: "Passport Renewal", 
    name: "Passport Renewal / Re-issue", 
    timeline: "Standard / Tatkaal", 
    desc: "Expired booklet, exhausted pages or damaged booklet",
    urgent: false 
  },
  { 
    id: "Minor Passport", 
    name: "Minor Passport (<18 Yrs)", 
    timeline: "5–15 Days", 
    desc: "Child & student passports with Annexure D drafting",
    urgent: false 
  },
  { 
    id: "Lost/Damaged Passport", 
    name: "Lost / Damaged Passport", 
    timeline: "15–25 Days", 
    desc: "Police FIR assistance & Annexure F affidavit filing",
    urgent: false 
  },
  { 
    id: "PCC (Police Clearance)", 
    name: "Police Clearance (PCC)", 
    timeline: "7–14 Days", 
    desc: "Immigration, work permits & global student visas",
    urgent: false 
  },
  { 
    id: "Gazette Notification", 
    name: "Gazette Name Change", 
    timeline: "3–4 Weeks", 
    desc: "Central & State gazette notification for spelling discrepancies",
    urgent: false 
  },
  { 
    id: "PAN Card Services", 
    name: "PAN Card & Aadhaar Link", 
    timeline: "3–7 Days", 
    desc: "Biometric linking, correction & demographic sync",
    urgent: false 
  },
];

export default function HeroSection({
  onOpenWizard,
  onOpenTatkaalChecker,
  onOpenAI,
}: HeroSectionProps) {
  const [quickService, setQuickService] = useState("Tatkaal Passport");
  const [quickUrgency, setQuickUrgency] = useState<"normal" | "tatkaal">("tatkaal");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = SERVICE_OPTIONS.find((s) => s.id === quickService) || SERVICE_OPTIONS[0];

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenWizard(quickService);
  };

  return (
    <section className="relative w-full pt-4 sm:pt-6 pb-8 sm:pb-12 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Main Grid: Left Copy & Form, Right 3D Passport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-0">
        {/* Left Column: Value Proposition & Quick Intake */}
        <div className="lg:col-span-7 space-y-3">
          {/* 2. Top Pill Badge (Clean dot + PRIVATE PASSPORT CONSULTANCY, no sparkle emojis) */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/60 shadow-xs relative overflow-hidden select-none">
            {/* Clean Pulsing Dot */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>

            {/* Clean Bold Text */}
            <span className="text-[11px] sm:text-xs font-black tracking-wider uppercase text-amber-950 font-sans">
              PRIVATE PASSPORT CONSULTANCY
            </span>
          </div>

          {/* 3. Hero Headline & Description */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-black tracking-tight leading-[1.15] uppercase">
              TRUSTED PASSPORT AGENT IN DELHI &amp; SONIPAT (PRIVATE CONSULTANT)
            </h1>
            <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-medium">
              Fast-track assistance for Passport Renewal, New Applications, Tatkaal Appointments, and Lost Passports. Simple, secure, and hassle-free document guidance across Delhi, Sonipat, and NCR.
            </p>
          </div>

          {/* 4. Supporting Documents Line (Highlighted with black pill background) */}
          <div className="pt-0.5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black text-white text-[11px] sm:text-xs font-semibold shadow-xs">
              <span>Also assisting with PAN, Aadhaar updates, Birth Certificates &amp; Legal Affidavits.</span>
            </div>
          </div>

          {/* 5. Trust Strip (Compact horizontal row below supporting line, above booking widget) */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {/* Google Rating Badge */}
            <a
              href="#why-us"
              onClick={(e) => {
                const el = document.getElementById("why-us");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] sm:min-h-[40px] rounded-xl bg-white border border-neutral-300 hover:border-black text-[11px] sm:text-xs font-bold text-neutral-900 shadow-xs transition-colors cursor-pointer group"
              title="View Google Reviews & Rating"
            >
              <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>Google</span>
              <span className="text-neutral-400">|</span>
              <span className="font-extrabold text-black">4.9 ★</span>
              <span className="text-neutral-500 font-medium">(250+ Reviews)</span>
            </a>

            {/* Weekly Count Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] sm:min-h-[40px] rounded-xl bg-black text-white text-[11px] sm:text-xs font-bold shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span>More than 93 applications assisted last week</span>
            </div>
          </div>

          {/* Quick Action Intake Bar (White Background = Black Text) */}
          <form 
            onSubmit={handleQuickSubmit}
            className="p-3 sm:p-4 rounded-2xl bg-white border border-neutral-200 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full max-w-full overflow-hidden"
          >
            <div ref={dropdownRef} className="relative flex-1">
              <label className="text-[10px] font-mono text-neutral-600 uppercase tracking-wider block mb-1 font-bold">
                Select Service
              </label>

              {/* Custom Dropdown Trigger (Min 44px on Mobile) */}
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full min-h-[44px] bg-[#FAF7F2] hover:bg-white border border-neutral-300 hover:border-black text-black text-xs font-bold rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 transition-all shadow-sm focus:outline-none focus:border-black cursor-pointer"
              >
                <div className="flex items-center gap-2 truncate">
                  {selectedOption.urgent && (
                    <Zap className="w-3.5 h-3.5 text-black shrink-0 fill-black" />
                  )}
                  <span className="truncate text-black font-extrabold">{selectedOption.name}</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-black text-white font-mono font-bold shrink-0">
                    {selectedOption.timeline}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-black shrink-0 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Custom Dropdown Menu Panel (Pure White & Cream, High Contrast) */}
              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 z-40 bg-white border border-neutral-300 rounded-xl shadow-2xl p-1.5 max-h-72 overflow-y-auto space-y-1 animate-in fade-in zoom-in-95 duration-150">
                  {SERVICE_OPTIONS.map((srv) => {
                    const isSelected = srv.id === quickService;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => {
                          setQuickService(srv.id);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left p-3 min-h-[44px] rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-black text-white"
                            : "text-black hover:bg-[#FAF7F2]"
                        }`}
                      >
                        <div className="truncate">
                          <div className="flex items-center gap-2">
                            {srv.urgent && (
                              <Zap className={`w-3 h-3 shrink-0 ${isSelected ? "text-white fill-white" : "text-black fill-black"}`} />
                            )}
                            <span className={`text-xs font-bold ${isSelected ? "text-white" : "text-black"}`}>
                              {srv.name}
                            </span>
                            <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                              isSelected ? "bg-white text-black" : "bg-neutral-200 text-neutral-800"
                            }`}>
                              {srv.timeline}
                            </span>
                          </div>
                          <p className={`text-[10px] truncate mt-0.5 ${isSelected ? "text-neutral-300" : "text-neutral-500"}`}>
                            {srv.desc}
                          </p>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-white shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="sm:w-44">
              <label className="text-[10px] font-mono text-neutral-600 uppercase tracking-wider block mb-1 font-bold">
                Urgency
              </label>
              <div className="grid grid-cols-2 gap-1 bg-[#FAF7F2] p-1 rounded-xl border border-neutral-200 text-xs">
                <button
                  type="button"
                  onClick={() => setQuickUrgency("normal")}
                  className={`min-h-[42px] py-2 rounded-lg font-bold text-center flex items-center justify-center transition-all cursor-pointer ${
                    quickUrgency === "normal" ? "bg-black text-white shadow-xs" : "text-black hover:bg-neutral-200"
                  }`}
                >
                  Normal
                </button>
                <button
                  type="button"
                  onClick={() => setQuickUrgency("tatkaal")}
                  className={`min-h-[42px] py-2 rounded-lg font-bold text-center flex items-center justify-center gap-1 transition-all cursor-pointer ${
                    quickUrgency === "tatkaal" ? "bg-black text-white shadow-xs" : "text-black hover:bg-neutral-200"
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Urgent</span>
                </button>
              </div>
            </div>

            {/* Black Background = White Text */}
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 group transition-all shrink-0 sm:self-end cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Quick Shortcuts (White Background = Black Text) */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onOpenTatkaalChecker}
              className="min-h-[40px] text-xs font-bold text-black hover:bg-neutral-100 flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-neutral-300 transition-colors shadow-xs cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-black" />
              <span>Check Tatkaal 3-of-13 Eligibility</span>
            </button>
            <button
              type="button"
              onClick={onOpenAI}
              className="min-h-[40px] text-xs font-bold text-black hover:bg-neutral-100 flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-neutral-300 transition-colors shadow-xs cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-black" />
              <span>Ask Passport Exp. AI</span>
            </button>
          </div>

          {/* Trust Highlights Strip (Prominent Increased-Size Black Stat Card) */}
          <div className="mt-3 p-3.5 sm:p-4 rounded-2xl bg-black text-white shadow-xl border border-neutral-800">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-center">
              {/* Item 1: 100% Error-Free */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-black text-white tracking-tight leading-tight">100%</div>
                  <div className="text-[10px] sm:text-[11px] text-neutral-400 font-medium leading-tight mt-0.5">Error-Free Submission</div>
                </div>
              </div>

              {/* Item 2: 99.8% Success Rate */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-amber-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-black text-white tracking-tight leading-tight">99.8%</div>
                  <div className="text-[10px] sm:text-[11px] text-neutral-400 font-medium leading-tight mt-0.5">Success Rate</div>
                </div>
              </div>

              {/* Item 3: All India PSK/RPO Jurisdiction */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4 text-sky-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-black text-white tracking-tight leading-tight">All India</div>
                  <div className="text-[10px] sm:text-[11px] text-neutral-400 font-medium leading-tight mt-0.5">PSK/RPO Jurisdiction</div>
                </div>
              </div>

              {/* Item 4: 150K+ Happy Clients Served */}
              <div className="flex items-center gap-2.5">
                <div className="w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-black text-white tracking-tight leading-tight">150K+</div>
                  <div className="text-[10px] sm:text-[11px] text-neutral-400 font-medium leading-tight mt-0.5">Happy Clients Served</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Passport Concept Stage from CitizenDesk Demo */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <Passport3DViewer onApplyClick={() => onOpenWizard("Tatkaal Passport")} />
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import UrgentCallbackModal from "./UrgentCallbackModal";
import { Zap, ArrowRight, ChevronDown, Check, Info, ShieldCheck } from "lucide-react";

const Passport3DViewer = dynamic(() => import("./Passport3DViewer"), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-[360px] h-[280px] rounded-2xl bg-white border border-[#CBD5E1] shadow-sm flex items-center justify-center text-xs font-semibold text-[#475569]">
      Loading Passport Preview…
    </div>
  ),
});

interface HeroSectionProps {
  onOpenWizard: (service?: string) => void;
  onOpenTatkaalChecker: () => void;
  onOpenAI?: () => void;
}

const SERVICE_OPTIONS = [
  {
    id: "Tatkaal Passport",
    name: "Tatkaal Assistance",
    timeline: "Fast-Track",
    desc: "Priority Tatkaal eligibility & 3-of-13 document pre-check",
    urgent: true,
  },
  {
    id: "Passport Renewal",
    name: "Passport Renewal / Re-issue",
    timeline: "Normal / Tatkaal",
    desc: "Expired booklet, exhausted pages, address or name update",
    urgent: false,
  },
  {
    id: "Fresh Passport",
    name: "Fresh / New Passport",
    timeline: "Normal / Tatkaal",
    desc: "First-time adult application filing & PSK slot support",
    urgent: false,
  },
  {
    id: "Minor Passport",
    name: "Minor Passport (<18 Yrs)",
    timeline: "Annexure C / D",
    desc: "Child & student passports with parent declaration drafting",
    urgent: false,
  },
  {
    id: "Lost/Damaged Passport",
    name: "Lost / Damaged Passport",
    timeline: "Annexure F",
    desc: "Police FIR checklist & Annexure F re-issue dossier",
    urgent: false,
  },
  {
    id: "PCC (Police Clearance)",
    name: "Police Clearance (PCC)",
    timeline: "Work / PR / Visa",
    desc: "PCC filing for work permits, PR & study visas across India",
    urgent: false,
  },
  {
    id: "Gazette Notification",
    name: "Gazette Name Change",
    timeline: "Central Gazette",
    desc: "Affidavit, newspaper clippings & Central Gazette filing",
    urgent: false,
  },
];

export default function HeroSection({
  onOpenWizard,
}: HeroSectionProps) {
  const [quickService, setQuickService] = useState("Tatkaal Passport");
  const [quickUrgency, setQuickUrgency] = useState<"normal" | "tatkaal">("tatkaal");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUrgentModalOpen, setIsUrgentModalOpen] = useState(false);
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

  const handleSelectService = (serviceId: string) => {
    setQuickService(serviceId);
    if (serviceId === "Tatkaal Passport") {
      setQuickUrgency("tatkaal");
    }
    setIsDropdownOpen(false);
  };

  const handleSelectUrgency = (urgency: "normal" | "tatkaal") => {
    setQuickUrgency(urgency);
    if (urgency === "normal" && quickService === "Tatkaal Passport") {
      setQuickService("Fresh Passport");
    }
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickUrgency === "normal") {
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setIsUrgentModalOpen(true);
  };

  return (
    <section className="relative w-full pt-3 sm:pt-6 pb-6 sm:pb-8 px-4 sm:px-8 max-w-7xl mx-auto overflow-visible space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 lg:gap-x-10 gap-y-6 lg:items-stretch">
        {/* Left Column: Pan-India Value Proposition & Quick Intake */}
        <div className="lg:col-span-7 relative z-30 space-y-3 sm:space-y-4">
          {/* 1. Slim Non-Government Disclaimer Banner (2 lines max on mobile) */}
          <div
            style={{ "--portal-delay": "0ms" } as React.CSSProperties}
            className="portal-rise flex items-start gap-2 px-3 py-1.5 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] border-l-4 border-l-[#FDB913] max-w-2xl"
          >
            <Info className="w-3.5 h-3.5 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[11px] sm:text-xs font-medium leading-snug text-[#333333]">
              Private consultancy (not govt-affiliated). Apply directly at{" "}
              <a
                href="https://www.passportindia.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline decoration-[#0B3A75]/60 underline-offset-2 text-[#0B3A75] hover:text-[#082B57]"
              >
                passportindia.gov.in
              </a>{" "}
              • Govt fees separate.
            </p>
          </div>

          {/* 2. Pan-India Title-Case H1 & Subheadline */}
          <div
            style={{ "--portal-delay": "45ms" } as React.CSSProperties}
            className="portal-rise space-y-1.5 sm:space-y-2"
          >
            <h1 className="text-[26px] sm:text-4xl lg:text-[40px] font-extrabold text-[#0B3A75] tracking-tight leading-[1.15]">
              Online Passport Services &amp; Assistance in India
            </h1>
            <p className="text-sm sm:text-base text-[#333333] max-w-xl leading-relaxed font-normal">
              Fast, error-free online form filing, document pre-checks, and PSK/POPSK appointment support for Fresh Passports, Renewals, Tatkaal, Lost Passports, Police Clearance (PCC), and MEA Apostille—across all 28 States &amp; 8 UTs.
            </p>
          </div>

          {/* 3. Side-by-Side Trust & Tatkaal Rule Row */}
          <div
            style={{ "--portal-delay": "90ms" } as React.CSSProperties}
            className="portal-rise relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            <a
              href="#why-us"
              onClick={(e) => {
                const el = document.getElementById("why-us");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75] text-[11px] sm:text-xs font-semibold text-[#0B3A75] shadow-xs transition-colors flex items-center justify-center gap-1.5 min-w-0 cursor-pointer"
              title="View Google Reviews & Rating"
            >
              <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span className="font-bold text-[#0B3A75] whitespace-nowrap shrink-0">
                4.9 <span className="text-[#FDB913]">★</span>
              </span>
              <span className="text-[#555555] whitespace-nowrap shrink-0">(250+ Reviews)</span>
              <span className="text-[#E2E8F0] shrink-0" aria-hidden="true">·</span>
              <span className="text-[#0B3A75] font-semibold whitespace-nowrap truncate">
                All-India PSK/POPSK Desk
              </span>
            </a>

            <Link
              href="/tatkaal-3-out-of-13-documents-rule"
              className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75] text-xs font-bold text-[#0B3A75] shadow-xs transition-colors flex items-center justify-center gap-2 min-w-0"
            >
              <ShieldCheck className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap truncate">Check Tatkaal 3 of 13 Rule</span>
            </Link>
          </div>

          {/* 4. Quick Action Intake Bar (Visible above the fold on mobile) */}
          <form
            onSubmit={handleQuickSubmit}
            style={{ "--portal-delay": "135ms" } as React.CSSProperties}
            className="portal-rise relative z-20 p-3 sm:p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-md flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5 w-full max-w-full"
          >
            <div ref={dropdownRef} className="relative z-20 flex-1 sm:min-w-[240px]">
              <label
                htmlFor="hero-service-trigger"
                className="text-[11px] font-semibold text-[#555555] uppercase tracking-wider block mb-1"
              >
                Select Service
              </label>

              <button
                id="hero-service-trigger"
                type="button"
                aria-expanded={isDropdownOpen}
                aria-haspopup="listbox"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full min-h-[46px] bg-[#F5F6F8] hover:bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75] text-[#0B3A75] text-base sm:text-sm font-semibold rounded-xl px-3 py-2 flex items-center justify-between gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0B3A75] cursor-pointer"
              >
                <div className="flex items-center flex-wrap gap-x-1.5 gap-y-1 min-w-0 text-left">
                  {selectedOption.urgent && (
                    <Zap className="w-4 h-4 text-[#E0282E] shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-[#0B3A75] font-bold leading-snug">{selectedOption.name}</span>
                  <span className="px-1.5 py-0.5 rounded-md text-[11px] bg-[#FFFFFF] border border-[#E2E8F0] text-[#0B3A75] font-semibold shrink-0">
                    {selectedOption.timeline}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#555555] shrink-0 transition-transform duration-200 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isDropdownOpen && (
                <div
                  role="listbox"
                  aria-label="Passport Services"
                  className="absolute top-full left-0 right-0 mt-1.5 z-50 bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl shadow-2xl p-1.5 max-h-72 overflow-y-auto space-y-1"
                >
                  {SERVICE_OPTIONS.map((srv) => {
                    const isSelected = srv.id === quickService;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelectService(srv.id)}
                        className={`w-full text-left p-3 min-h-[44px] rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#0B3A75] text-white"
                            : "text-[#333333] hover:bg-[#F5F6F8]"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            {srv.urgent && (
                              <Zap
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  isSelected ? "text-[#FDB913]" : "text-[#E0282E]"
                                }`}
                                aria-hidden="true"
                              />
                            )}
                            <span className={`text-sm font-bold ${isSelected ? "text-white" : "text-[#0B3A75]"}`}>
                              {srv.name}
                            </span>
                            <span
                              className={`text-[11px] font-semibold px-1.5 py-0.5 rounded ${
                                isSelected ? "bg-white/15 text-white" : "bg-[#F5F6F8] border border-[#E2E8F0] text-[#333333]"
                              }`}
                            >
                              {srv.timeline}
                            </span>
                          </div>
                          <p className={`text-xs truncate mt-0.5 ${isSelected ? "text-white/85" : "text-[#555555]"}`}>
                            {srv.desc}
                          </p>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-white shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="sm:w-40 shrink-0">
              <span className="text-[11px] font-semibold text-[#555555] uppercase tracking-wider block mb-1">
                Urgency
              </span>
              <div className="grid grid-cols-2 gap-1.5 bg-[#F5F6F8] p-1 rounded-xl border border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => handleSelectUrgency("normal")}
                  aria-pressed={quickUrgency === "normal"}
                  className={`min-h-[44px] py-2 rounded-lg text-sm font-bold text-center flex items-center justify-center transition-colors cursor-pointer ${
                    quickUrgency === "normal"
                      ? "bg-[#0B3A75] text-white shadow-xs"
                      : "text-[#333333] hover:bg-[#E2E8F0]"
                  }`}
                >
                  Normal
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectUrgency("tatkaal")}
                  aria-pressed={quickUrgency === "tatkaal"}
                  className={`min-h-[44px] py-2 rounded-lg text-sm font-bold text-center flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    quickUrgency === "tatkaal"
                      ? "bg-[#0B3A75] text-white shadow-xs"
                      : "text-[#333333] hover:bg-[#E2E8F0]"
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Urgent</span>
                </button>
              </div>
            </div>

            {/* Dynamic Primary CTA (Normal -> Explore Services, Urgent -> Get Urgent Callback) */}
            <button
              type="submit"
              className="w-full sm:w-auto px-4 sm:px-5 py-3 min-h-[46px] rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white font-bold text-xs sm:text-[13px] tracking-wide shadow-md flex items-center justify-center gap-2 group transition-colors shrink-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0B3A75] focus:ring-offset-2"
            >
              <span>{quickUrgency === "normal" ? "Explore Services" : "Get Urgent Callback"}</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Right Column: 3D Passport Concept Stage */}
        <div
          style={{ "--portal-delay": "90ms" } as React.CSSProperties}
          className="portal-rail-in lg:col-span-5 relative z-10 w-full lg:h-full max-h-[420px] flex items-center justify-center overflow-hidden"
        >
          <Passport3DViewer onApplyClick={() => onOpenWizard("Tatkaal Passport")} />
        </div>
      </div>
      <UrgentCallbackModal
        isOpen={isUrgentModalOpen}
        onClose={() => setIsUrgentModalOpen(false)}
        serviceName={selectedOption.name}
      />
    </section>
  );
}

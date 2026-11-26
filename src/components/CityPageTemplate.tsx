"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  MapPin, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  ChevronDown, 
  Globe, 
  Star,
  HelpCircle
} from "lucide-react";

export interface CityPageProps {
  cityName: string;
  stateOrRegion: string;
  isPhysicalHub: boolean;
  mapEmbedUrl?: string;
  addressOrCoverage: string;
  pskList: string[];
  metaDescription?: string;
  heroHeadline: string;
  heroDescription: string;
  faqs: { q: string; a: string }[];
}

export default function CityPageTemplate({
  cityName,
  stateOrRegion,
  isPhysicalHub,
  mapEmbedUrl,
  addressOrCoverage,
  pskList,
  heroHeadline,
  heroDescription,
  faqs
}: CityPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-black flex flex-col relative selection:bg-black selection:text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-50 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <img 
              src="/logo.png" 
              alt="The Passport Experts" 
              className="h-10 sm:h-12 w-auto object-contain mix-blend-multiply shrink-0 group-hover:scale-105 transition-transform" 
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-lg font-black tracking-wider text-black uppercase">
                  The Passport <span className="text-black">Experts</span>
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] bg-black text-white font-mono font-bold">
                  AGENT
                </span>
              </div>
              <p className="text-[10px] text-neutral-600 tracking-wider uppercase font-mono font-semibold">
                {cityName} • {stateOrRegion}
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link 
              href="/" 
              className="text-xs font-bold text-neutral-700 hover:text-black hidden sm:inline-flex items-center gap-1"
            >
              <span>← Back to Main Portal</span>
            </Link>

            <a
              href={`https://wa.me/917082942901?text=Hi%2C%20I%20need%20passport%20guidance%20in%20${encodeURIComponent(cityName)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Agent</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-8 sm:pt-12 pb-10 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-950 text-xs font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              <span>
                {isPhysicalHub ? `WALK-IN & EXPEDITED CORRIDOR: ${cityName.toUpperCase()}` : `100% ONLINE SERVICES: ${cityName.toUpperCase()}`}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight leading-tight uppercase">
              {heroHeadline}
            </h1>

            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-medium max-w-3xl mx-auto">
              {heroDescription}
            </p>

            {/* Black Pill Badge */}
            <div className="pt-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-black text-white text-xs font-semibold shadow-xs">
                <span>Also assisting with PAN, Aadhaar updates, Birth Certificates &amp; Legal Affidavits.</span>
              </div>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-bold text-black shadow-xs">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>4.9 ★ (250+ Verified Reviews)</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black text-white text-xs font-bold shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>More than 93 applications assisted last week</span>
              </div>
            </div>
          </div>
        </section>

        {/* 100% Online Services Workflow or Physical Desk Details */}
        <section className="py-8 sm:py-12 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Local Coverage & 3-Step Process */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200 shadow-xl space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-300 text-black text-xs font-mono font-bold">
                  {isPhysicalHub ? <MapPin className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
                  <span>{isPhysicalHub ? "LOCAL LOCATION DETAILS" : "100% DIGITAL WORKFLOW"}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-black">
                  {isPhysicalHub ? `${cityName} Branch & Jurisdiction` : `Zero Branch Visits Required in ${cityName}`}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {isPhysicalHub 
                    ? `Our senior consultants handle pre-verification, Tatkaal scheduling, and file vetting for all applicants across ${cityName} and adjoining NCR corridors.` 
                    : `Citizens residing in ${cityName} can complete their entire passport documentation process online. Submit your papers securely via WhatsApp or Portal, and our document specialists audit every line to guarantee zero rejection at your appointment.`
                  }
                </p>

                <div className="p-3 rounded-xl bg-[#FAF7F2] border border-neutral-200 text-xs text-neutral-800">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase font-bold block mb-0.5">Area Coverage &amp; Jurisdiction:</span>
                  <span className="font-medium">{addressOrCoverage}</span>
                </div>

                {/* PSK Coverage List */}
                <div className="pt-2">
                  <div className="text-[11px] font-mono font-bold text-neutral-500 uppercase tracking-wider mb-2">
                    Covered PSK &amp; RPO Centers in {cityName}:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {pskList.map((psk, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAF7F2] border border-neutral-200 text-xs font-semibold text-black">
                        <CheckCircle2 className="w-3.5 h-3.5 text-black shrink-0" />
                        <span>{psk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Action Hotlines */}
                <div className="pt-4 border-t border-neutral-200 flex flex-wrap gap-3">
                  <a
                    href="tel:+917082942901"
                    className="flex-1 min-w-[140px] min-h-[44px] py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-black font-bold text-xs flex items-center justify-center gap-2 border border-neutral-300 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-black" />
                    <span>Call Hotline</span>
                  </a>
                  <a
                    href={`https://wa.me/917082942901?text=Hello%20Passport%20Experts%2C%20I%20am%20located%20in%20${encodeURIComponent(cityName)}%20and%20need%20assistance.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[140px] min-h-[44px] py-2.5 px-4 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Google Map Embed (for Pinned Cities) or Digital Online Dashboard (for Other Cities) */}
            <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-neutral-300 shadow-xl bg-white flex flex-col justify-between">
              {mapEmbedUrl ? (
                <div className="w-full h-full min-h-[380px] sm:min-h-[420px] relative">
                  <iframe
                    src={mapEmbedUrl}
                    width="100%"
                    height="100%"
                    className="w-full h-full min-h-[380px] sm:min-h-[420px] border-0"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title={`The Passport Experts ${cityName} Map`}
                  />
                </div>
              ) : (
                <div className="p-6 sm:p-8 flex flex-col justify-between h-full bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
                      <Globe className="w-3.5 h-3.5 text-emerald-400" />
                      <span>HOW ONLINE PASSPORT SERVICES WORK</span>
                    </div>

                    <h4 className="text-2xl font-black text-white">
                      100% Remote Documentation for {cityName}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      You never have to stand in queues or worry about complex bureaucratic annexures. Our online documentation desk handles everything digitally from start to finish.
                    </p>

                    <div className="space-y-3 pt-2">
                      <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                        <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">1</span>
                        <div>
                          <div className="text-xs font-bold text-white">Send Documents Digitally</div>
                          <p className="text-[11px] text-slate-300">Share your Aadhaar, PAN &amp; 10th certificate photos securely via WhatsApp.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                        <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">2</span>
                        <div>
                          <div className="text-xs font-bold text-white">Govt Audit &amp; Form Filing</div>
                          <p className="text-[11px] text-slate-300">We audit names, spellings, ECR status, and draft mandatory affidavits.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                        <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">3</span>
                        <div>
                          <div className="text-xs font-bold text-white">Confirmed {cityName} PSK Slot</div>
                          <p className="text-[11px] text-slate-300">We book your appointment slot and deliver your pre-verified application receipt.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>Zero Rejection Guarantee</span>
                    <span className="text-emerald-400 font-bold">1–3 Days Tatkaal</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5 City Specific FAQs with Smooth Ease Animation */}
        <section className="py-8 sm:py-12 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white text-xs font-mono font-bold mb-3 shadow-xs">
              <HelpCircle className="w-3.5 h-3.5 text-white" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-black tracking-tight leading-tight">
              {cityName} Passport Assistance FAQs
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
              Common questions answered by our documentation experts regarding passport procedures in {cityName}.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-white border-black shadow-md"
                      : "bg-white border-neutral-200 hover:border-neutral-400"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between gap-4 p-4 text-left transition-colors cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md shrink-0 mt-0.5 transition-colors duration-200 ${
                        isOpen ? "bg-black text-white" : "bg-neutral-100 text-neutral-600 group-hover:bg-neutral-200"
                      }`}>
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-bold text-neutral-900 leading-snug">
                        {faq.q}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-300 ease-in-out ${
                        isOpen ? "rotate-180 text-black" : "group-hover:text-black"
                      }`}
                    />
                  </button>

                  {/* Smooth Ease-in-out Animated Accordion Drawer */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 pb-4 pt-1 text-xs sm:text-[13px] text-neutral-700 leading-relaxed font-sans border-t border-neutral-200/60 ml-9">
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#FAF7F2] border-t border-neutral-300 text-black text-xs pt-8 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-600">
          <div>
            © {new Date().getFullYear()} The Passport Experts ({cityName} Desk). India&apos;s Trusted Document Consultancy.
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link href="/" className="min-h-[44px] px-2 flex items-center hover:text-black font-semibold">Home</Link>
            <Link href="/#services" className="min-h-[44px] px-2 flex items-center hover:text-black font-semibold">Services</Link>
            <Link href="/#why-us" className="min-h-[44px] px-2 flex items-center hover:text-black font-semibold">Reviews</Link>
            <Link href="/#faq" className="min-h-[44px] px-2 flex items-center hover:text-black font-semibold">FAQ</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

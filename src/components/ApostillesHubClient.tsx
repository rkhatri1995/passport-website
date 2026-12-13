"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileBadge2,
  Languages,
  ArrowRight,
  Calendar,
  X,
  FileCheck2,
} from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import CheckOutFaqsLink from "./CheckOutFaqsLink";

export default function ApostillesHubClient() {
  const [showLangModal, setShowLangModal] = useState(false);

  useEffect(() => {
    if (!showLangModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowLangModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showLangModal]);

  return (
    <ResourcePageShell
      breadcrumbs={[{ name: "Home", href: "/" }, { name: "Apostilles" }]}
      title="Attestation / Apostille — Official MEA Guidelines"
      subtitle="Read the complete Ministry of External Affairs (MEA) guidelines for Hague Apostille, Normal Attestation, e-Sanad, authorized outsource centres, decentralized RPOs, and official fee structure directly on the website."
      whatsappText="Hello The Passports Experts, I need assistance with MEA Apostille or Document Attestation."
      wizardService="Fresh Passport"
      primaryCtaLabel="Get Apostille Assistance"
    >
      {() => (
        <>
          <section className="py-4 sm:py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                <FileBadge2 className="w-4 h-4 text-black shrink-0" aria-hidden="true" />
                <span>Official MEA Consular Services Desk</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600">
                Click the card below or select English / Hindi directly.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {/* Primary Apostille & Attestation Official Document Card */}
              <div className="rounded-3xl bg-white border border-neutral-300 hover:border-black p-5 sm:p-7 shadow-xs hover:shadow-lg transition-all flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
                <button
                  type="button"
                  onClick={() => setShowLangModal(true)}
                  className="flex-1 text-left flex items-start gap-4 cursor-pointer focus:outline-none group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 group-hover:bg-black group-hover:text-white group-hover:border-black flex items-center justify-center shrink-0 transition-colors">
                    <FileCheck2 className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <div className="space-y-1.5 min-w-0">
                    <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 text-[11px] font-mono font-bold">
                      ACTIVE • ENGLISH &amp; हिन्दी
                    </div>
                    <h2 className="text-lg sm:text-2xl font-black text-[#0F172A] leading-snug">
                      Attestation / Apostille — Official MEA Consular Guidelines &amp; Fee Structure
                    </h2>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Last Updated: 28 Nov 2026</span>
                      </span>
                      <span>•</span>
                      <span>Source: Ministry of External Affairs (MEA)</span>
                    </div>
                  </div>
                </button>

                <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                  <Link
                    href="/apostilles/english"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-between gap-3 transition-colors"
                  >
                    <span>Read in English</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/apostilles/hindi"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-neutral-100 border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center justify-between gap-3 transition-colors"
                  >
                    <span>हिन्दी में पढ़ें (Hindi)</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Service Pillar Shortcut */}
              <div className="rounded-2xl bg-[#FAF7F2] border border-neutral-300 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                    Need End-to-End Apostille, HRD / SDM &amp; Embassy Legalization Support?
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600">
                    Explore our practical Apostille service guide for state RAC authentication, degree/marriage certificate handling, and timeline support.
                  </p>
                </div>
                <Link
                  href="/apostille-services-india"
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-black hover:text-white border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
                >
                  <span>MEA Apostille Guide</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          <CheckOutFaqsLink
            href="/faqs/apostilles"
            contextLabel="MEA Apostille & Attestation"
          />

          {/* Language Selection Modal */}
          {showLangModal && (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="apostille-lang-modal-title"
              className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
              onClick={() => setShowLangModal(false)}
            >
              <div
                className="relative w-full max-w-md rounded-3xl bg-[#FAF7F2] border border-neutral-300 shadow-2xl p-6 sm:p-7 text-black space-y-5"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setShowLangModal(false)}
                  aria-label="Close language selector"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white hover:bg-neutral-100 border border-neutral-300 flex items-center justify-center text-black cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-2 pr-8">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-neutral-300 text-[11px] font-mono font-bold uppercase tracking-wider text-black">
                    <Languages className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Select Reading Language</span>
                  </div>
                  <h2
                    id="apostille-lang-modal-title"
                    className="text-lg sm:text-xl font-black text-[#0F172A] leading-snug"
                  >
                    Which language would you prefer?
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-neutral-700">
                    Attestation / Apostille — Official MEA Guidelines &amp; Fee Structure
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-1">
                  <Link
                    href="/apostilles/english"
                    className="min-h-[52px] px-5 py-3.5 rounded-2xl bg-black hover:bg-neutral-800 text-white font-bold text-sm flex items-center justify-between transition-colors shadow-md"
                  >
                    <div>
                      <div className="text-sm font-extrabold">English</div>
                      <div className="text-[11px] text-neutral-300 font-normal">
                        Read official MEA Attestation &amp; Apostille guidelines
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/apostilles/hindi"
                    className="min-h-[52px] px-5 py-3.5 rounded-2xl bg-white hover:bg-neutral-100 border border-neutral-300 hover:border-black text-black font-bold text-sm flex items-center justify-between transition-colors"
                  >
                    <div>
                      <div className="text-sm font-extrabold">हिन्दी (Hindi)</div>
                      <div className="text-[11px] text-neutral-600 font-normal">
                        सत्यापन / एपोस्टील (Attestation / Apostille) दिशानिर्देश हिन्दी में पढ़ें
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </ResourcePageShell>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Languages,
  ArrowRight,
  X,
  Calendar,
  Scale,
} from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import CheckOutFaqsLink from "./CheckOutFaqsLink";
import {
  PASSPORT_ACTS_AND_RULES,
  type PassportActRuleDoc,
} from "@/data/passportActsAndRules";

export default function ActsRulesHubClient() {
  const [selectedDoc, setSelectedDoc] = useState<PassportActRuleDoc | null>(
    null
  );

  useEffect(() => {
    if (!selectedDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDoc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDoc]);

  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Passport Acts & Rules" },
      ]}
      title="Indian Passport Acts, Rules & Gazette Notifications"
      subtitle="Read the Passports Act, 1967, Passports Rules, 1980, and key Ministry of External Affairs Gazette circulars directly on the website in English or Hindi."
      whatsappText="Hello The Passports Experts, I have a question regarding Passport Acts & Rules."
      wizardService="fresh"
      primaryCtaLabel="Ask Legal Documentation Desk"
    >
      {() => (
        <>
          <section className="py-4 sm:py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
                <Scale className="w-4 h-4 text-black shrink-0" aria-hidden="true" />
                <span>8 Official Acts, Rules &amp; Circulars</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600">
                Click any Act or Rule card to choose your preferred language (English or Hindi).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PASSPORT_ACTS_AND_RULES.map((doc) => (
                <button
                  key={doc.slug}
                  type="button"
                  onClick={() => setSelectedDoc(doc)}
                  className="group rounded-2xl bg-white border border-neutral-300 hover:border-black p-5 text-left flex items-start gap-4 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 group-hover:bg-black group-hover:text-white group-hover:border-black flex items-center justify-center shrink-0 transition-colors">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A] leading-snug group-hover:text-black">
                      {doc.cardTitle}
                    </h2>

                    {doc.cardDate && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-neutral-600">
                        <Calendar className="w-3.5 h-3.5 text-neutral-500 shrink-0" aria-hidden="true" />
                        <span>{doc.cardDate}</span>
                      </div>
                    )}

                    <div className="pt-1 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-neutral-600">
                        <Languages className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>English / हिन्दी</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-black group-hover:translate-x-0.5 transition-transform">
                        <span>Read</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <CheckOutFaqsLink
            href="/faqs/passport-acts-and-rules"
            contextLabel="Passport Acts & Rules"
          />

          {/* Language Selection Modal */}
          {selectedDoc && (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="act-rule-language-modal-title"
              className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
              onClick={() => setSelectedDoc(null)}
            >
              <div
                className="relative w-full max-w-md rounded-3xl bg-[#FAF7F2] border border-neutral-300 shadow-2xl p-6 sm:p-7 text-black space-y-5"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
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
                    id="act-rule-language-modal-title"
                    className="text-lg sm:text-xl font-black text-[#0F172A] leading-snug"
                  >
                    Which language would you prefer?
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-neutral-700">
                    {selectedDoc.cardTitle}
                    {selectedDoc.cardDate ? ` (${selectedDoc.cardDate})` : ""}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    href={`/passport-acts-and-rules/${selectedDoc.slug}/english`}
                    onClick={() => setSelectedDoc(null)}
                    className="min-h-[52px] px-4 py-3 rounded-2xl bg-black hover:bg-neutral-800 text-white font-bold text-sm flex items-center justify-between gap-2 shadow-md transition-colors"
                  >
                    <div>
                      <div className="text-sm font-black">English</div>
                      <div className="text-[11px] text-neutral-300 font-normal">
                        Read on website
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>

                  <Link
                    href={`/passport-acts-and-rules/${selectedDoc.slug}/hindi`}
                    onClick={() => setSelectedDoc(null)}
                    className="min-h-[52px] px-4 py-3 rounded-2xl bg-white hover:bg-neutral-100 border border-neutral-300 hover:border-black text-black font-bold text-sm flex items-center justify-between gap-2 shadow-xs transition-colors"
                  >
                    <div>
                      <div className="text-sm font-black">हिन्दी (Hindi)</div>
                      <div className="text-[11px] text-neutral-600 font-normal">
                        वेबसाइट पर पढ़ें
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>

                <p className="text-[11px] text-neutral-600 leading-relaxed pt-2 border-t border-neutral-200">
                  {selectedDoc.gazetteRef}
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </ResourcePageShell>
  );
}

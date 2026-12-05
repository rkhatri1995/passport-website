"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowRight, FileText, HelpCircle, CheckCircle2 } from "lucide-react";
import ResourcePageShell from "@/components/ResourcePageShell";
import {
  TATKAAL_OFFICIAL_13_DOCUMENTS,
  TATKAAL_INELIGIBLE_GENERAL,
  TATKAAL_INELIGIBLE_REISSUE,
  TATKAAL_GUIDE_FAQS,
} from "@/data/tatkaalGuide";

export default function TatkaalGuideClient() {
  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Tatkaal Assistance", href: "/tatkaal-passport-assistance" },
        { name: "3 Out of 13 Documents Rule" },
      ]}
      title="Tatkaal Passport 3 Out of 13 Documents Rule"
      subtitle="To apply under India’s Tatkaal scheme, adult applicants (18+) must submit any 3 valid documents from the official 13-document MEA list—with Aadhaar strongly recommended as one of them. Minors (under 18) need any 2 documents from Serial Numbers 1 to 6."
      whatsappText="Hi, I need guidance on the Tatkaal 3-out-of-13 documents rule for my Indian passport."
      wizardService="Tatkaal Passport"
      primaryCtaLabel="Get Document Pre-Check"
    >
      {() => (
        <div className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-16 space-y-8">
          {/* 1. Clear Intro Summary Card */}
          <section className="rounded-3xl bg-white border border-[#CBD5E1] p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#0F172A] text-white text-xs font-semibold">
                Adults (18+): Any 3 of 13
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs font-semibold">
                Minors (&lt;18): Any 2 from #1–#6
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
                No Gazetted Officer Certificate Needed
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              Along with standard proof of address, date of birth, and Non-ECR eligibility (as applicable), your name and date of birth across all selected documents must match without spelling discrepancies. Carrying a verified <strong>Aadhaar Card</strong> alongside two additional documents from this list is strongly recommended for smooth PSK counter clearance.
            </p>
          </section>

          {/* 2. Official 13 Documents List (Clean Scannable Reading Format — NO Checkboxes) */}
          <section className="rounded-3xl bg-white border border-[#CBD5E1] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-black shrink-0" aria-hidden="true" />
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                  Official List of 13 Acceptable Tatkaal Documents
                </h2>
              </div>
              <span className="text-xs font-semibold text-[#475569]">
                #1–#6 Eligible for Minors
              </span>
            </div>

            <ol className="divide-y divide-[#E2E8F0]">
              {TATKAAL_OFFICIAL_13_DOCUMENTS.map((doc) => (
                <li
                  key={doc.number}
                  className="py-3.5 first:pt-1 last:pb-1 flex items-start gap-3.5"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#0F172A] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {doc.number}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm sm:text-base font-semibold text-[#0F172A] leading-snug">
                        {doc.title}
                      </span>
                      {doc.recommended && (
                        <span className="px-2 py-0.5 rounded bg-black text-white text-[10px] font-bold uppercase tracking-wide">
                          Recommended
                        </span>
                      )}
                      {doc.minorEligible && (
                        <span className="px-2 py-0.5 rounded bg-[#F1F5F9] border border-[#CBD5E1] text-[#334155] text-[10px] font-semibold">
                          Minor Eligible (#1–#6)
                        </span>
                      )}
                    </div>
                    {doc.note && (
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {doc.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <p className="pt-3 border-t border-[#E2E8F0] text-xs italic text-[#475569]">
              Source: MEA / Passport Seva public guidelines.
            </p>
          </section>

          {/* 3. Note on Exceptions & Ineligible Categories */}
          <section className="space-y-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] text-xs sm:text-sm text-[#92400E] flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#92400E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-bold text-[#78350F]">Note on Exceptions</p>
                <p className="leading-relaxed">
                  Major name changes, applicants with adverse police records, court cases, lost/stolen passports, passports damaged beyond recognition, or complex single-parent disputes (Annexure C) cannot be processed under Tatkaal and must use the Normal scheme.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 space-y-3">
                <h3 className="text-base font-bold text-[#0F172A]">
                  General Ineligible Categories
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#334155]">
                  {TATKAAL_INELIGIBLE_GENERAL.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-[#0F172A]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 space-y-3">
                <h3 className="text-base font-bold text-[#0F172A]">
                  Ineligible Re-Issue Cases
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#334155]">
                  {TATKAAL_INELIGIBLE_REISSUE.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold text-[#0F172A]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 4. FAQs Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-black shrink-0" aria-hidden="true" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                Tatkaal 3-of-13 Documents FAQs
              </h2>
            </div>

            <div className="space-y-3">
              {TATKAAL_GUIDE_FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#CBD5E1] p-5 space-y-1.5"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Explore Services CTA Bar */}
          <section className="rounded-3xl bg-[#0F172A] text-white border border-[#1E293B] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-lg">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CBD5E1]">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>Ready to proceed with your application?</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">
                Explore All Pan-India Passport &amp; Document Services
              </h2>
            </div>

            <Link
              href="/#services"
              className="w-full sm:w-auto min-h-[46px] px-6 py-3 rounded-xl bg-white hover:bg-neutral-100 text-black font-bold text-sm flex items-center justify-center gap-2 transition-colors shrink-0 shadow-md"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      )}
    </ResourcePageShell>
  );
}

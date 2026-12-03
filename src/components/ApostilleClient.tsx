"use client";

import React from "react";
import {
  CheckCircle2,
  Clock,
  Globe,
  ShieldCheck,
  ArrowRight,
  FileCheck2,
} from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import FaqAccordion from "./FaqAccordion";
import { APOSTILLE_DATA } from "@/data/knowledgeHub";

export default function ApostilleClient() {
  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Services", href: "/#services" },
        { name: "MEA Apostille Services India" },
      ]}
      title="MEA Apostille & Document Attestation Services Across India"
      subtitle="End-to-end Hague Convention Apostille sticker legalization and State HRD / Home Dept / SDM / Chamber of Commerce pre-authentication for Personal, Educational, and Commercial documents—with pan-India pickup and doorstep delivery."
      whatsappText="Hello Passport Experts, I need MEA Apostille / Attestation service for my documents."
      wizardService="PCC (Police Clearance)"
      primaryCtaLabel="Request Apostille Pickup"
    >
      {({ openWizard }) => (
        <>
          {/* 1. Hague Apostille vs Embassy Attestation Highlight */}
          <section className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black text-white text-[11px] font-mono font-bold">
                  <Globe className="w-3.5 h-3.5" />
                  <span>120+ HAGUE CONVENTION COUNTRIES</span>
                </div>
                <h2 className="text-xl font-black text-black">
                  MEA Apostille Legalization
                </h2>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed max-w-[65ch] text-pretty">
                  Required for USA, UK, Germany, France, Italy, Australia, Japan, Netherlands, Spain, and other Hague Convention (1961) nations. Once the Ministry of External Affairs (MEA) affixes the QR-verified Apostille sticker, no additional foreign embassy stamp is needed.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-neutral-200 text-black text-[11px] font-mono font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>NON-HAGUE COUNTRIES (UAE, SAUDI, QATAR)</span>
                </div>
                <h2 className="text-xl font-black text-black">
                  Normal MEA + Embassy Attestation
                </h2>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed max-w-[65ch] text-pretty">
                  For destinations outside the Hague Convention—such as UAE, Saudi Arabia, Qatar, Kuwait, Oman, or Malaysia—we complete State/SDM authentication, MEA normal attestation, and coordinate final Embassy/Consulate legalization.
                </p>
              </div>
            </div>
          </section>

          {/* 2. Personal, Educational & Commercial Categories */}
          <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                Documents We Apostille Across India
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-[65ch] text-pretty">
                Every document category follows a distinct MEA-mandated pre-authentication channel before receiving the final Apostille sticker.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {APOSTILLE_DATA.documentCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-neutral-200 text-[11px] font-mono font-bold text-black">
                        <Clock className="w-3.5 h-3.5" />
                        {cat.timeline}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-black flex items-center gap-2">
                      <FileCheck2 className="w-5 h-5 text-black shrink-0" />
                      <span>{cat.title}</span>
                    </h3>

                    <p className="text-xs font-mono font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                      Route: {cat.route}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {cat.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-800">
                          <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="text-xs text-neutral-600 leading-relaxed pt-2 border-t border-neutral-200 text-pretty">
                      {cat.note}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openWizard("PCC (Police Clearance)")}
                    className="min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <span>Start {cat.title} Apostille</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 3. 4-Step MEA Apostille Workflow */}
          <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                4-Step MEA Apostille Process &amp; Turnaround
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                From initial verification to tracked courier delivery across all Indian cities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {APOSTILLE_DATA.steps.map((s) => (
                <div
                  key={s.step}
                  className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-8 h-8 rounded-xl bg-black text-white font-mono font-bold text-xs flex items-center justify-center">
                      0{s.step}
                    </span>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#FAF7F2] border border-neutral-200 text-black">
                      {s.duration}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-black leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed text-pretty">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Apostille FAQs */}
          <FaqAccordion
            title="MEA Apostille & Attestation FAQs"
            badgeText="APOSTILLE FAQS"
            items={APOSTILLE_DATA.faqs}
          />
        </>
      )}
    </ResourcePageShell>
  );
}

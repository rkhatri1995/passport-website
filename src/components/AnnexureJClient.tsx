"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  AlertTriangle,
  FileText,
  ArrowRight,
  MessageSquare,
  CheckSquare,
  Square,
} from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import CheckOutFaqsLink from "./CheckOutFaqsLink";
import SeparatedFeeStrip from "./SeparatedFeeStrip";
import { getPassportServiceBySlug } from "@/lib/passportServices";
import { ANNEXURE_J_DATA } from "@/data/knowledgeHub";

export default function AnnexureJClient() {
  const catalogEntry = getPassportServiceBySlug("/passport-annexure-j");
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const completedCount = checkedIds.length;
  const totalCount = ANNEXURE_J_DATA.interactiveChecklist.length;

  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Passport Annexures", href: "/passport-annexures" },
        { name: "Annexure J" },
      ]}
      title="Passport Annexure J — Joint Declaration by Spouse"
      subtitle="Complete guide to filling Annexure J (Joint Declaration in lieu of Marriage Certificate) for adding a spouse's name or updating post-marriage details on your Indian passport without counter rejection."
      whatsappText="Hello The Passports Experts, I need assistance filling and verifying Annexure J (Joint Declaration) for my passport."
      wizardService="Passport Renewal"
      primaryCtaLabel="Get Annexure J Filing Help"
    >
      {({ openWizard }) => (
        <>
          {/* Separated Fee Strip */}
          {catalogEntry && (
            <section className="pt-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <SeparatedFeeStrip
                govtFee={catalogEntry.govtFeeFull}
                serviceCharge={catalogEntry.serviceCharge}
                feeChartUrl={catalogEntry.govtFeeLink}
                feeChartLabel={catalogEntry.govtFeeLinkLabel || "Official Fee Chart"}
              />
            </section>
          )}

          {/* 1. Who Needs Annexure J & Required Supporting Documents */}
          <section className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-black">
                  Who Needs Annexure J?
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-[65ch] text-pretty">
                  Under Passport Seva guidelines, Annexure J serves as a Joint Declaration by both husband and wife when a formal registered Marriage Certificate is unavailable.
                </p>
                <ul className="space-y-3 pt-1">
                  {ANNEXURE_J_DATA.whoNeedsIt.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-800 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                      <span className="max-w-[62ch] text-pretty">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-black">
                  Required Supporting Documents
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-[65ch] text-pretty">
                  Bring these originals and self-attested copies to your PSK or POPSK appointment alongside your signed Annexure J form.
                </p>
                <div className="divide-y divide-neutral-200">
                  {ANNEXURE_J_DATA.supportingDocs.map((doc, idx) => (
                    <div key={idx} className="py-3 first:pt-0 last:pb-0 space-y-1">
                      <h3 className="text-sm font-black text-black flex items-center gap-2">
                        <FileText className="w-4 h-4 text-black shrink-0" />
                        <span>{doc.title}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed max-w-[65ch] text-pretty">
                        {doc.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 2. Step-by-Step Filling Instructions */}
          <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                Step-by-Step Annexure J Filling Instructions
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-[65ch] text-pretty">
                Follow these exact rules to ensure your joint photograph and signatures pass Counter A/B verification on the first attempt.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ANNEXURE_J_DATA.fillingSteps.map((s) => (
                <div
                  key={s.step}
                  className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2.5"
                >
                  <span className="w-8 h-8 rounded-xl bg-black text-white font-mono font-bold text-xs flex items-center justify-center">
                    0{s.step}
                  </span>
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

          {/* 3. Interactive Readiness Checklist & Common Rejection Mistakes */}
          <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Interactive Checklist */}
              <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-neutral-200 shadow-md space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl sm:text-2xl font-black text-black">
                    Interactive Pre-Submission Checklist
                  </h2>
                  <span className="px-3 py-1 rounded-lg bg-black text-white text-xs font-mono font-bold">
                    {completedCount} / {totalCount} VERIFIED
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600">
                  Tick every item below before heading to your PSK or POPSK appointment.
                </p>

                <div className="space-y-2">
                  {ANNEXURE_J_DATA.interactiveChecklist.map((item) => {
                    const checked = checkedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-pressed={checked}
                        className={`w-full min-h-[48px] p-3.5 rounded-xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                          checked
                            ? "bg-emerald-50 border-emerald-600 text-black"
                            : "bg-[#FAF7F2] border-neutral-300 hover:border-black text-neutral-900"
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-5 h-5 text-neutral-500 shrink-0 mt-0.5" />
                        )}
                        <span className="text-xs sm:text-sm font-semibold leading-snug">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openWizard("Passport Renewal")}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Book Pre-Audit &amp; Form Drafting</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="https://wa.me/917082942901?text=Hi%2C%20please%20verify%20my%20Annexure%20J%20joint%20declaration%20form."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send Photo on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Common Rejection Mistakes */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-neutral-200 shadow-md space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-black flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>Common Rejection Mistakes</span>
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600">
                  Avoid these 4 errors that trigger Counter B objections or file holds:
                </p>
                <ul className="space-y-3">
                  {ANNEXURE_J_DATA.rejectionMistakes.map((mistake, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-neutral-900 leading-relaxed"
                    >
                      {mistake}
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    href="/passport-annexures"
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-black hover:underline"
                  >
                    <span>Browse All Passport Annexures (C, D, E, F, G, H)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Dedicated Annexure J FAQ Link */}
          <CheckOutFaqsLink
            href="/faqs/passport-annexure-j"
            contextLabel="Annexure J"
          />
        </>
      )}
    </ResourcePageShell>
  );
}

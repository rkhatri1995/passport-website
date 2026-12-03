"use client";

import React, { useState } from "react";
import { Info, Calculator, CheckCircle2 } from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import FaqAccordion from "./FaqAccordion";
import { PASSPORT_FEES_INDIA } from "@/data/knowledgeHub";

const FEES_FAQS = [
  {
    q: "How much extra does a Tatkaal passport cost compared to Normal?",
    a: "Under Passport Seva fee rules, Tatkaal adds a ₹2,500 priority surcharge on top of the standard Normal booklet fee (e.g., ₹2,500 Normal + ₹2,500 Tatkaal = ₹5,000 for a 36-page adult passport).",
  },
  {
    q: "Is the Passport Seva fee refundable if my application is rejected or I miss my appointment?",
    a: "No. Statutory fees paid on the Passport Seva portal are non-refundable. However, you can reschedule an existing appointment up to the permitted limit within 1 year of fee payment—which is why pre-auditing documents before booking is critical.",
  },
  {
    q: "Do senior citizens or minors pay a different fee?",
    a: "Minors under 15 (or 15–18 opting for validity till age 18) pay ₹1,750 Normal (₹4,250 Tatkaal) for a 36-page booklet. Minors aged 15–18 who choose a full 10-year validity passport pay the adult fee structure (₹2,500 for 36p / ₹3,500 for 60p Normal).",
  },
];

export default function FeesGuideClient() {
  const [applicantType, setApplicantType] = useState<"adult" | "minor" | "lost" | "pcc">("adult");
  const [pages, setPages] = useState<"36" | "60">("36");
  const [scheme, setScheme] = useState<"normal" | "tatkaal">("normal");

  const computeEstimate = () => {
    if (applicantType === "pcc") return { fee: "₹750", note: "PCC is issued under Normal scheme only." };
    if (applicantType === "minor") {
      if (scheme === "tatkaal") return { fee: "₹4,250", note: "36-page Minor booklet (₹1,750 + ₹2,500 Tatkaal)." };
      return { fee: "₹1,750", note: "36-page Minor booklet (5-year or up to age 18)." };
    }
    if (applicantType === "lost") {
      const base = pages === "36" ? 5000 : 6000;
      const total = scheme === "tatkaal" ? base + 2500 : base;
      return {
        fee: `₹${total.toLocaleString("en-IN")}`,
        note: `Lost/Damaged ${pages}-page replacement (${scheme === "tatkaal" ? "Tatkaal" : "Normal"}).`,
      };
    }
    const base = pages === "36" ? 2500 : 3500;
    const total = scheme === "tatkaal" ? base + 2500 : base;
    return {
      fee: `₹${total.toLocaleString("en-IN")}`,
      note: `Adult 10-year ${pages}-page booklet (${scheme === "tatkaal" ? "Tatkaal" : "Normal"}).`,
    };
  };

  const estimate = computeEstimate();

  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Resources", href: "/passport-annexures" },
        { name: "Passport Fees India" },
      ]}
      title="Indian Passport Fees Structure (Normal vs. Tatkaal)"
      subtitle="Clear statutory fee breakdown across 36-page vs. 60-page booklets, Adult vs. Minor passports, Lost/Damaged replacement, and Police Clearance Certificates (PCC)."
      whatsappText="Hello Passport Experts, I want to check passport fees and book my PSK appointment."
      wizardService="Fresh Passport"
      primaryCtaLabel="Book Appointment With Fee Audit"
    >
      {() => (
        <>
          {/* 1. Interactive Quick Fee Estimator */}
          <section className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200 shadow-md space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-black text-black flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-black" />
                  <span>Quick Statutory Fee Estimator</span>
                </h2>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-neutral-300 text-black">
                  GOVT PORTAL FEES
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="fee-type" className="block text-xs font-mono font-bold uppercase text-neutral-600 mb-1.5">
                    Application Type
                  </label>
                  <select
                    id="fee-type"
                    value={applicantType}
                    onChange={(e) => setApplicantType(e.target.value as typeof applicantType)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-xs sm:text-sm font-bold text-black"
                  >
                    <option value="adult">Adult (18+) Fresh / Re-issue</option>
                    <option value="minor">Minor (&lt;15 or till 18)</option>
                    <option value="lost">Lost / Damaged Replacement</option>
                    <option value="pcc">Police Clearance (PCC)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="fee-pages" className="block text-xs font-mono font-bold uppercase text-neutral-600 mb-1.5">
                    Booklet Pages
                  </label>
                  <select
                    id="fee-pages"
                    value={pages}
                    disabled={applicantType === "minor" || applicantType === "pcc"}
                    onChange={(e) => setPages(e.target.value as "36" | "60")}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-xs sm:text-sm font-bold text-black disabled:opacity-50"
                  >
                    <option value="36">36 Pages (Standard)</option>
                    <option value="60">60 Pages (Jumbo)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="fee-scheme" className="block text-xs font-mono font-bold uppercase text-neutral-600 mb-1.5">
                    Processing Scheme
                  </label>
                  <select
                    id="fee-scheme"
                    value={scheme}
                    disabled={applicantType === "pcc"}
                    onChange={(e) => setScheme(e.target.value as "normal" | "tatkaal")}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-xs sm:text-sm font-bold text-black disabled:opacity-50"
                  >
                    <option value="normal">Normal Processing</option>
                    <option value="tatkaal">Tatkaal Fast-Track (+₹2,500)</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono font-bold uppercase text-neutral-500">
                    Estimated Govt Portal Fee
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-black">
                    {estimate.fee}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-neutral-700 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{estimate.note}</span>
                </p>
              </div>
            </div>
          </section>

          {/* 2. Complete Fee Breakdown Table (Desktop Table + Mobile Cards) */}
          <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                Complete Passport Fee Breakdown Table
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-[68ch] text-pretty">
                Official government application fees payable on Passport Seva (consultancy &amp; pre-audit service charges are separate and disclosed upfront).
              </p>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block rounded-2xl bg-white border border-neutral-200 shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF7F2] border-b border-neutral-200 text-xs font-mono uppercase tracking-wider text-neutral-700">
                      <th className="py-3.5 px-4 font-bold">Category</th>
                      <th className="py-3.5 px-4 font-bold">Booklet / Validity</th>
                      <th className="py-3.5 px-4 font-bold">Normal Fee</th>
                      <th className="py-3.5 px-4 font-bold">Tatkaal Fee</th>
                      <th className="py-3.5 px-4 font-bold">Key Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 text-xs sm:text-sm">
                    {PASSPORT_FEES_INDIA.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#FAF7F2]/60 align-top">
                        <td className="py-4 px-4 font-bold text-black">{row.category}</td>
                        <td className="py-4 px-4 text-neutral-800">{row.bookletOrScope}</td>
                        <td className="py-4 px-4 font-mono font-bold text-black whitespace-nowrap">{row.normalFee}</td>
                        <td className="py-4 px-4 font-mono font-bold text-emerald-900">{row.tatkaalFee}</td>
                        <td className="py-4 px-4 text-xs text-neutral-600 max-w-xs">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {PASSPORT_FEES_INDIA.map((row, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2">
                  <h3 className="text-sm font-black text-black">{row.category}</h3>
                  <p className="text-xs text-neutral-600">{row.bookletOrScope}</p>
                  <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                    <div className="p-2 rounded-lg bg-[#FAF7F2] border border-neutral-200">
                      <span className="block text-[11px] font-mono text-neutral-500">NORMAL</span>
                      <span className="font-mono font-bold text-black">{row.normalFee}</span>
                    </div>
                    <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200">
                      <span className="block text-[11px] font-mono text-emerald-800">TATKAAL</span>
                      <span className="font-mono font-bold text-emerald-950">{row.tatkaalFee}</span>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed pt-1">{row.notes}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-white border border-neutral-200 flex items-start gap-3 text-xs sm:text-sm text-neutral-700">
              <Info className="w-4 h-4 text-black shrink-0 mt-0.5" />
              <p className="max-w-[78ch] text-pretty">
                Applicants can also cross-verify custom age or re-issue fee combinations on the official Fee Calculator at{" "}
                <a
                  href="https://www.passportindia.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold text-black"
                >
                  passportindia.gov.in
                </a>
                .
              </p>
            </div>
          </section>

          <FaqAccordion
            title="Passport Fee & Rescheduling FAQs"
            badgeText="FEE RULES"
            items={FEES_FAQS}
          />
        </>
      )}
    </ResourcePageShell>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, FileCheck2, ShieldCheck, ArrowRight } from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import FaqAccordion from "./FaqAccordion";
import { CHECKLIST_GROUPS } from "@/data/knowledgeHub";

const CHECKLIST_FAQS = [
  {
    q: "Is Aadhaar Card alone enough for an Indian passport application?",
    a: "Aadhaar is widely accepted as both identity and present address proof, and can count as 1 of the 3 documents under Tatkaal. However, you also need a valid Date of Birth proof (such as a 10th Certificate or Municipal Birth Certificate) and, for Non-ECR status, your 10th pass marksheet or higher degree.",
  },
  {
    q: "What if I live on rent and my Aadhaar still shows my hometown address?",
    a: "You can apply using your present rental address by submitting a Registered Rent Agreement (or updated bank passbook / utility bill / Aadhaar updated to the rental address), and you must declare all addresses where you stayed during the past 1 year.",
  },
  {
    q: "What is the 3-of-13 rule for Tatkaal passports?",
    a: "Under MEA Tatkaal guidelines, adult applicants must submit 3 acceptable documents from the official 13-document list (e.g., Aadhaar + PAN + 10th Certificate or Voter ID + Bank Passbook + Driving License) with identical name, father's name, and DOB.",
  },
];

export default function ChecklistHubClient() {
  const [activeId, setActiveId] = useState(CHECKLIST_GROUPS[0].id);
  const activeGroup =
    CHECKLIST_GROUPS.find((g) => g.id === activeId) ?? CHECKLIST_GROUPS[0];

  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Resources", href: "/passport-annexures" },
        { name: "Document Checklist" },
      ]}
      title="Indian Passport Document Checklist (2026 Rules)"
      subtitle="Interactive, plain-language checklist covering Fresh Adult, Renewal/Re-issue, Minor (<18), Tatkaal 3-of-13, and Non-ECR (ECNR) eligibility proofs."
      whatsappText="Hello Passport Experts, please verify my document checklist before I book my PSK appointment."
      wizardService="Fresh Passport"
      primaryCtaLabel="Audit My Documents"
    >
      {({ openTatkaalChecker, openWizard }) => (
        <>
          <section className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
            {/* Interactive Category Tabs */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Passport checklist categories"
                className="flex flex-wrap gap-2"
              >
                {CHECKLIST_GROUPS.map((group) => {
                  const selected = group.id === activeGroup.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveId(group.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        selected
                          ? "bg-black text-white border-black shadow-sm"
                          : "bg-white text-neutral-900 border-neutral-300 hover:border-black"
                      }`}
                    >
                      {group.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={openTatkaalChecker}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Interactive 3-of-13 Tatkaal Checker</span>
              </button>
            </div>

            <div role="tabpanel" className="space-y-4">
              <p className="text-sm text-neutral-700 font-medium max-w-[68ch] text-pretty">
                {activeGroup.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {activeGroup.items.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-base font-black text-black flex items-center gap-2">
                        <FileCheck2 className="w-4 h-4 text-black shrink-0" />
                        <span>{doc.name}</span>
                      </h2>
                      <span
                        className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded shrink-0 ${
                          doc.required
                            ? "bg-black text-white"
                            : "bg-neutral-200 text-neutral-900"
                        }`}
                      >
                        {doc.required ? "REQUIRED" : "OPTIONAL"}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed text-pretty">
                      {doc.proofs}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Resources Strip */}
            <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/passport-annexure-j"
                className="p-4 rounded-2xl bg-white border border-neutral-200 hover:border-black transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-black text-black">Need Spouse Addition?</div>
                  <div className="text-xs text-neutral-600">Read the Annexure J Joint Declaration Guide</div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>

              <Link
                href="/passport-fees-india"
                className="p-4 rounded-2xl bg-white border border-neutral-200 hover:border-black transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-black text-black">Check Govt Fee Table</div>
                  <div className="text-xs text-neutral-600">Normal vs. Tatkaal, 36p vs. 60p, Minor &amp; PCC</div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>

              <button
                type="button"
                onClick={() => openWizard("Fresh Passport")}
                className="p-4 rounded-2xl bg-black text-white hover:bg-neutral-800 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div>
                  <div className="text-xs font-black">Zero-Mismatch Document Pre-Audit</div>
                  <div className="text-xs text-neutral-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Catch spelling &amp; DOB errors before PSK visit</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </section>

          <FaqAccordion
            title="Document Checklist FAQs"
            badgeText="DOCUMENT RULES"
            items={CHECKLIST_FAQS}
          />
        </>
      )}
    </ResourcePageShell>
  );
}

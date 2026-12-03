"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FileText, ArrowRight, CheckCircle2, Search } from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import FaqAccordion from "./FaqAccordion";
import { ANNEXURES_CATALOG, AnnexureSummaryItem } from "@/data/knowledgeHub";

type AnnexureFilter = "ALL" | AnnexureSummaryItem["category"];

const HUB_FAQS = [
  {
    q: "Do all passport annexures need to be printed on non-judicial stamp paper?",
    a: "No. Most current Passport Seva declarations—including Annexure C, Annexure D, Annexure E, and Annexure J—are submitted on plain white A4 paper with self-attestation. Only specific court/name-change affidavits or special RPO directives require stamp paper or notarization.",
  },
  {
    q: "Which annexure is needed to add a spouse's name without a Marriage Certificate?",
    a: "You need Annexure J (Joint Declaration in lieu of Marriage Certificate), signed by both husband and wife with a latest joint photograph cross-signed by both spouses.",
  },
  {
    q: "Which annexure applies for a minor child's passport?",
    a: "Use Annexure D when both parents (or the legal guardian) give consent, or Annexure C when one parent has not given consent or in single-parent custody scenarios.",
  },
];

export default function AnnexuresHubClient() {
  const [categoryFilter, setCategoryFilter] = useState<AnnexureFilter>("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ANNEXURES_CATALOG.filter((item) => {
      if (categoryFilter !== "ALL" && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.usedFor.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, query]);

  const categories: AnnexureFilter[] = [
    "ALL",
    "Marriage & Spouse",
    "Minor Passports",
    "Lost & Damage",
    "Govt / PSU Employees",
    "General Declaration",
  ];

  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Passport Annexures" },
      ]}
      title="Indian Passport Annexures & Declarations Hub (C to J)"
      subtitle="Clear, plain-English explanations of official MEA Passport Seva annexures—including Annexure J for spouses, Annexure D/C for minors, Annexure F for lost passports, and NOC formats for government staff."
      whatsappText="Hello Passport Experts, I need help preparing the right passport Annexure/Affidavit for my application."
      wizardService="Fresh Passport"
      primaryCtaLabel="Get Affidavit Drafting Help"
    >
      {({ openWizard }) => (
        <>
          {/* Filter Bar */}
          <section className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = cat === categoryFilter;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        active
                          ? "bg-black text-white border-black"
                          : "bg-white text-neutral-900 border-neutral-300 hover:border-black"
                      }`}
                    >
                      {cat === "ALL" ? "All Annexures (7)" : cat}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Annexure J, minor, lost..."
                  aria-label="Search passport annexures"
                  className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-white border border-neutral-300 text-xs sm:text-sm text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                />
              </div>
            </div>

            {/* Annexures Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <div
                  key={item.code}
                  className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-black text-white text-xs font-mono font-bold">
                        {item.code}
                      </span>
                      <span className="text-[11px] font-semibold text-neutral-600">
                        {item.category}
                      </span>
                    </div>

                    <h2 className="text-lg font-black text-black leading-snug flex items-start gap-2">
                      <FileText className="w-4 h-4 text-black shrink-0 mt-1" />
                      <span>{item.title}</span>
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed text-pretty">
                      {item.usedFor}
                    </p>

                    <div className="pt-2 border-t border-neutral-200 space-y-1.5 text-xs">
                      <div className="font-bold text-black">Who signs / submits:</div>
                      <p className="text-neutral-600">{item.requiredBy}</p>
                      <div className="font-bold text-black pt-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Key Requirement:</span>
                      </div>
                      <p className="text-neutral-700 leading-relaxed">{item.keyRequirement}</p>
                    </div>
                  </div>

                  <div className="pt-2">
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>Read Full {item.code} Guide</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openWizard("Fresh Passport")}
                        className="min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-black hover:text-white border border-neutral-300 text-black font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Request {item.code} Drafting Help</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <FaqAccordion
            title="Passport Annexures FAQs"
            badgeText="ANNEXURE RULES"
            items={HUB_FAQS}
          />
        </>
      )}
    </ResourcePageShell>
  );
}

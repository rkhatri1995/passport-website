"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Languages,
  ShieldCheck,
  AlertCircle,
  Globe,
  CheckCircle2,
  Info,
} from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import CheckOutFaqsLink from "./CheckOutFaqsLink";
import type { PccLanguage, PccLocalizedData } from "@/data/pccGuidelines";

interface PccReaderClientProps {
  data: PccLocalizedData;
  lang: PccLanguage;
}

export default function PccReaderClient({ data, lang }: PccReaderClientProps) {
  const isHindi = lang === "hindi";

  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "PCC", href: "/pcc" },
        { name: isHindi ? "हिन्दी (Hindi)" : "English" },
      ]}
      title={data.pageTitle}
      subtitle={data.sourceMeta}
      whatsappText="Hello The Passports Experts, I have a question regarding the MEA Police Clearance Certificate (PCC) document checklist."
      wizardService="pcc"
      primaryCtaLabel={
        isHindi ? "PCC आवेदन सहायता प्राप्त करें" : "Apply / Get PCC Assistance"
      }
    >
      {() => (
        <>
          <div className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-8 space-y-6">
            {/* Top Bar: Back + Language Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/pcc"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isHindi ? "PCC मुख्य पृष्ठ" : "Back to PCC Hub"}</span>
              </Link>

              <div
                role="navigation"
                aria-label="Switch PCC language"
                className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-white border border-neutral-300 shadow-xs"
              >
                <span className="pl-2 pr-1 text-[11px] font-mono font-bold text-neutral-500 hidden sm:inline-flex items-center gap-1">
                  <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Language:</span>
                </span>
                <Link
                  href="/pcc/english"
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center transition-colors ${
                    !isHindi
                      ? "bg-black text-white"
                      : "text-black hover:bg-neutral-100"
                  }`}
                >
                  English
                </Link>
                <Link
                  href="/pcc/hindi"
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center transition-colors ${
                    isHindi
                      ? "bg-black text-white"
                      : "text-black hover:bg-neutral-100"
                  }`}
                >
                  हिन्दी (Hindi)
                </Link>
              </div>
            </div>

            {/* Section 1: What is PCC? */}
            <section className="rounded-3xl bg-[#0F172A] text-white border border-[#1E293B] p-6 sm:p-8 shadow-lg space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-mono font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{data.headerBadge}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                {data.whatIsTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed max-w-[75ch]">
                {data.whatIsBody}
              </p>
              <div className="rounded-xl bg-amber-500/15 border border-amber-400/40 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-amber-100">
                <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="font-semibold">{data.whatIsNote}</span>
              </div>
            </section>

            {/* Section 2: Documents Required in India */}
            <section className="space-y-5">
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] border-l-4 border-amber-600 pl-3">
                {data.section2Title}
              </h2>

              <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                {data.ecrSectionTitle}
              </h3>

              {/* 17 ECR Countries Callout Grid */}
              <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-extrabold text-amber-950">
                  <Globe className="w-4 h-4 text-amber-800 shrink-0" aria-hidden="true" />
                  <span>{data.ecrListTitle}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 text-xs sm:text-sm text-[#0F172A] font-medium">
                  {data.ecrCountries.map((country) => (
                    <div
                      key={country}
                      className="px-2.5 py-1.5 rounded-lg bg-white/80 border border-amber-200/80"
                    >
                      {country}
                    </div>
                  ))}
                </div>
              </div>

              {/* Categories A, B, C, D */}
              <div className="space-y-4">
                {data.ecrCategories.map((cat) => (
                  <article
                    key={cat.label}
                    className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 shadow-xs space-y-3"
                  >
                    <h4 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                      {cat.label}
                    </h4>
                    {cat.intro && (
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-[75ch]">
                        {cat.intro}
                      </p>
                    )}
                    <ul className="space-y-2 pt-1">
                      {cat.bullets.map((b, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#0F172A] leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-700 shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              {/* II. Non-ECR Countries */}
              <article className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 shadow-xs space-y-3">
                <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                  {data.nonEcrTitle}
                </h3>
                <ul className="space-y-2">
                  {data.nonEcrBullets.map((b, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#0F172A] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-700 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* III. Dependent Family Members */}
              <article className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 shadow-xs space-y-3">
                <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                  {data.dependentTitle}
                </h3>
                <ul className="space-y-2">
                  {data.dependentBullets.map((b, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#0F172A] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-700 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </section>

            {/* Section 3: Indian Nationals Staying Abroad */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] border-l-4 border-amber-600 pl-3">
                {data.abroadTitle}
              </h2>

              <div className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 shadow-xs space-y-3">
                <ul className="space-y-3">
                  {data.abroadItems.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-start gap-2.5 text-sm text-[#0F172A] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-700 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>{item.label}:</strong> {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Foreign Nationals Callout */}
              <div className="rounded-2xl bg-blue-50 border border-blue-200 border-l-4 border-l-blue-700 p-5 flex items-start gap-3 text-xs sm:text-sm text-blue-950">
                <Info className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>{data.foreignNationalNoteTitle}</strong>{" "}
                  {data.foreignNationalNoteText}
                </p>
              </div>

              <p className="text-center text-xs font-mono text-neutral-500 pt-2">
                {data.referenceFooter}
              </p>
            </section>
          </div>

          <CheckOutFaqsLink
            href="/faqs/pcc"
            contextLabel="Police Clearance Certificate (PCC)"
          />
        </>
      )}
    </ResourcePageShell>
  );
}

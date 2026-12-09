"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Languages,
  Scale,
  Info,
} from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import CheckOutFaqsLink from "./CheckOutFaqsLink";
import type {
  ActRuleLanguage,
  PassportActRuleDoc,
} from "@/data/passportActsAndRules";

interface ActRuleReaderClientProps {
  doc: PassportActRuleDoc;
  lang: ActRuleLanguage;
}

export default function ActRuleReaderClient({
  doc,
  lang,
}: ActRuleReaderClientProps) {
  const content = lang === "hindi" ? doc.hindi : doc.english;
  const isHindi = lang === "hindi";

  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Passport Acts & Rules", href: "/passport-acts-and-rules" },
        { name: doc.cardTitle },
      ]}
      title={content.title}
      subtitle={content.subtitle}
      whatsappText={`Hello The Passports Experts, I have a question regarding ${doc.cardTitle}.`}
      wizardService="fresh"
      primaryCtaLabel={
        isHindi ? "दस्तावेज़ सहायता प्राप्त करें" : "Get Compliance Assistance"
      }
    >
      {() => (
        <>
          <div className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-8 space-y-6">
            {/* Navigation & Language Toggle Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/passport-acts-and-rules"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isHindi
                    ? "सभी पासपोर्ट अधिनियम व नियम"
                    : "All Passport Acts & Rules"}
                </span>
              </Link>

              <div
                role="navigation"
                aria-label="Switch reading language"
                className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-white border border-neutral-300 shadow-xs"
              >
                <span className="pl-2 pr-1 text-[11px] font-mono font-bold text-neutral-500 hidden sm:inline-flex items-center gap-1">
                  <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Language:</span>
                </span>
                <Link
                  href={`/passport-acts-and-rules/${doc.slug}/english`}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center transition-colors ${
                    !isHindi
                      ? "bg-black text-white"
                      : "text-black hover:bg-neutral-100"
                  }`}
                >
                  English
                </Link>
                <Link
                  href={`/passport-acts-and-rules/${doc.slug}/hindi`}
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

            {/* Official Citation & Overview Card */}
            <section className="rounded-3xl bg-[#0F172A] text-white border border-[#1E293B] p-6 sm:p-8 shadow-lg space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-mono font-semibold">
                <Scale className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{content.citation}</span>
              </div>
              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed max-w-[75ch]">
                {content.overview}
              </p>
            </section>

            {content.noteBanner && (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{content.noteBanner}</p>
              </div>
            )}

            {/* Structured Statutory Sections */}
            <div className="space-y-4">
              {content.sections.map((sec, idx) => (
                <article
                  key={idx}
                  className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-7 shadow-xs space-y-3"
                >
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] leading-snug">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs?.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm text-[#334155] leading-relaxed max-w-[75ch]"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {sec.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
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
                  )}
                </article>
              ))}
            </div>

            {/* Statutory Tables (e.g. Revised Schedule IV Fee Table) */}
            {content.tables &&
              content.tables.map((tbl, tIdx) => (
                <section
                  key={tIdx}
                  className="rounded-2xl bg-white border border-[#CBD5E1] overflow-hidden shadow-xs"
                >
                  <div className="px-5 py-4 bg-[#FAF7F2] border-b border-neutral-200">
                    <h2 className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                      {tbl.caption}
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#0F172A] text-white">
                          {tbl.headers.map((h, hIdx) => (
                            <th
                              key={hIdx}
                              className="py-3 px-3 font-bold leading-snug"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200">
                        {tbl.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="hover:bg-[#FAF7F2] transition-colors"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-3 px-4 ${
                                  cIdx === 0
                                    ? "font-mono font-bold text-neutral-600"
                                    : cIdx === 1
                                    ? "font-semibold text-[#0F172A]"
                                    : "font-mono font-bold text-black whitespace-nowrap"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
          </div>

          <CheckOutFaqsLink
            href="/faqs/passport-acts-and-rules"
            contextLabel="Passport Acts & Rules"
          />
        </>
      )}
    </ResourcePageShell>
  );
}

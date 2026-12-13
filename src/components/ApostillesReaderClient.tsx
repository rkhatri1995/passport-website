"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Languages,
  FileBadge2,
  Building2,
  CheckCircle2,
  AlertTriangle,
  IndianRupee,
  Phone,
  MapPin,
} from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import CheckOutFaqsLink from "./CheckOutFaqsLink";
import type {
  ApostilleLanguage,
  ApostilleLocalizedData,
} from "@/data/apostilleGuidelines";

interface ApostillesReaderClientProps {
  data: ApostilleLocalizedData;
  lang: ApostilleLanguage;
}

export default function ApostillesReaderClient({
  data,
  lang,
}: ApostillesReaderClientProps) {
  const isHindi = lang === "hindi";

  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Apostilles", href: "/apostilles" },
        { name: isHindi ? "हिन्दी (Hindi)" : "English" },
      ]}
      title={data.pageTitle}
      subtitle={data.sourceMeta}
      whatsappText="Hello The Passports Experts, I have a question regarding MEA Attestation / Apostille guidelines and fees."
      wizardService="Fresh Passport"
      primaryCtaLabel={
        isHindi ? "एपोस्टील सहायता प्राप्त करें" : "Get Apostille Assistance"
      }
    >
      {() => (
        <>
          <div className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-8 space-y-6">
            {/* Top Bar: Back + Language Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/apostilles"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isHindi ? "एपोस्टील मुख्य पृष्ठ" : "Back to Apostilles Hub"}
                </span>
              </Link>

              <div
                role="navigation"
                aria-label="Switch Apostille language"
                className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-white border border-neutral-300 shadow-xs"
              >
                <span className="pl-2 pr-1 text-[11px] font-mono font-bold text-neutral-500 hidden sm:inline-flex items-center gap-1">
                  <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Language:</span>
                </span>
                <Link
                  href="/apostilles/english"
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center transition-colors ${
                    !isHindi
                      ? "bg-black text-white"
                      : "text-black hover:bg-neutral-100"
                  }`}
                >
                  English
                </Link>
                <Link
                  href="/apostilles/hindi"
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

            {/* Hero Overview + Two Types: 1. Apostille / 2. Normal Attestation */}
            <section className="rounded-3xl bg-[#0F172A] text-white border border-[#1E293B] p-6 sm:p-8 shadow-lg space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-mono font-semibold">
                  <FileBadge2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{data.headerBadge}</span>
                </div>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed max-w-[78ch]">
                  {data.introBody}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {data.types.map((t) => (
                  <article
                    key={t.numberTitle}
                    className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-2.5"
                  >
                    <h2 className="text-lg sm:text-xl font-extrabold text-amber-300">
                      {t.numberTitle}
                    </h2>
                    <div className="space-y-2.5 text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                      {t.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Procedure for Attestation / Apostille */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] border-l-4 border-amber-600 pl-3">
                {data.procedureSectionTitle}
              </h2>

              {/* A. e-Sanad */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-4 sm:p-5 text-sm sm:text-base text-[#0F172A]">
                <span className="font-extrabold">{data.eSanadLabel}</span>{" "}
                <span className="text-[#334155]">{data.eSanadText}</span>
              </div>

              {/* B. Non e-Sanad Steps */}
              <div className="space-y-3 pt-1">
                <h3 className="text-base sm:text-lg font-extrabold text-[#1E3A8A]">
                  {data.nonESanadHeading}
                </h3>

                <div className="grid grid-cols-1 gap-3.5">
                  {data.nonESanadSteps.map((step, idx) => (
                    <article
                      key={step.stepLabel}
                      className={`rounded-2xl p-5 sm:p-6 border space-y-2.5 ${
                        idx === 1
                          ? "bg-[#FFFBEB] border-[#FDE68A]"
                          : "bg-white border-[#CBD5E1] shadow-xs"
                      }`}
                    >
                      <h4 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                        {step.stepLabel}
                      </h4>
                      <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                        {step.description}
                      </p>
                      {step.agencies && (
                        <ul className="space-y-1.5 pt-1 text-sm sm:text-base text-[#0F172A] font-medium">
                          {step.agencies.map((agency) => (
                            <li
                              key={agency}
                              className="flex items-start gap-2.5"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-amber-700 shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{agency}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Important Notes */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] border-l-4 border-amber-600 pl-3">
                {data.importantNotesTitle}
              </h2>

              <div className="space-y-4">
                {data.importantNotes.map((note, idx) => (
                  <article
                    key={note.title}
                    className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 shadow-xs space-y-2.5"
                  >
                    <div className="flex items-start gap-2.5">
                      {idx === 1 ? (
                        <AlertTriangle
                          className="w-5 h-5 text-amber-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Building2
                          className="w-5 h-5 text-slate-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                        {note.title}
                      </h3>
                    </div>
                    <div className="space-y-2.5 text-sm sm:text-base text-[#334155] leading-relaxed">
                      {note.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {/* 16 Decentralized Cities Grid */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#0F172A]">
                  <MapPin className="w-4 h-4 text-black shrink-0" aria-hidden="true" />
                  <span>{data.decentralizedCitiesTitle}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs sm:text-sm font-medium text-[#0F172A]">
                  {data.decentralizedCities.map((city) => (
                    <div
                      key={city}
                      className="px-3 py-2 rounded-lg bg-white border border-neutral-300"
                    >
                      {city}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Fees for Apostille and Normal Attestation */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] border-l-4 border-amber-600 pl-3">
                {data.feesSectionTitle}
              </h2>

              <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-4 sm:p-5 flex items-start gap-3 text-sm sm:text-base text-amber-950">
                <IndianRupee
                  className="w-5 h-5 text-amber-800 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-extrabold">
                    {data.meaFeeSummaryLabel}
                  </span>{" "}
                  <span>{data.meaFeeSummaryText}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-base sm:text-lg font-extrabold text-[#1E3A8A]">
                  {data.outsourceFeeHeading}
                </h3>
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  {data.outsourceFeeIntro}
                </p>

                {/* Responsive Fee Table (Card stacked on mobile, table on sm+) */}
                <div className="hidden sm:block overflow-x-auto rounded-2xl border border-[#CBD5E1] bg-white shadow-xs">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#0F172A] text-white">
                        <th className="py-3.5 px-4 font-bold">
                          {data.feeHeaders.serviceType}
                        </th>
                        <th className="py-3.5 px-4 font-bold">
                          {data.feeHeaders.meaFee}
                        </th>
                        <th className="py-3.5 px-4 font-bold">
                          {data.feeHeaders.outsourceService}
                        </th>
                        <th className="py-3.5 px-4 font-bold">
                          {data.feeHeaders.outsourceScanning}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200">
                      {data.feeRows.map((row) => (
                        <tr key={row.serviceType} className="hover:bg-neutral-50">
                          <td className="py-3.5 px-4 font-extrabold text-[#0F172A]">
                            {row.serviceType}
                          </td>
                          <td className="py-3.5 px-4 text-[#334155]">
                            {row.meaFee}
                          </td>
                          <td className="py-3.5 px-4 text-[#334155]">
                            {row.outsourceServiceCharge}
                          </td>
                          <td className="py-3.5 px-4 text-[#334155]">
                            {row.outsourceScanningCharge}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile-first Fee Cards */}
                <div className="grid grid-cols-1 gap-3 sm:hidden">
                  {data.feeRows.map((row) => (
                    <div
                      key={row.serviceType}
                      className="rounded-2xl bg-white border border-[#CBD5E1] p-4 space-y-2 shadow-xs"
                    >
                      <div className="text-base font-extrabold text-[#0F172A] border-b border-neutral-200 pb-2">
                        {row.serviceType}
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 text-xs">
                        <div>
                          <span className="font-bold text-neutral-600">
                            {data.feeHeaders.meaFee}:{" "}
                          </span>
                          <span className="font-semibold text-[#0F172A]">
                            {row.meaFee}
                          </span>
                        </div>
                        <div>
                          <span className="font-bold text-neutral-600">
                            {data.feeHeaders.outsourceService}:{" "}
                          </span>
                          <span className="font-semibold text-[#0F172A]">
                            {row.outsourceServiceCharge}
                          </span>
                        </div>
                        <div>
                          <span className="font-bold text-neutral-600">
                            {data.feeHeaders.outsourceScanning}:{" "}
                          </span>
                          <span className="font-semibold text-[#0F172A]">
                            {row.outsourceScanningCharge}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Contact & Grievance Redressal */}
            <section className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] border-l-4 border-amber-600 pl-3">
                {data.contactSectionTitle}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-5 sm:p-6">
                {data.contactOffices.map((office) => (
                  <article key={office.officeTitle} className="space-y-2">
                    <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#0F172A]">
                      <Phone
                        className="w-4 h-4 text-slate-700 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{office.officeTitle}</span>
                    </div>
                    <div className="text-sm text-[#334155] space-y-0.5">
                      <p className="font-semibold text-[#0F172A]">
                        {office.ministry}
                      </p>
                      {office.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                      <div className="pt-1 space-y-0.5 font-medium text-[#0F172A]">
                        {office.details.map((d) => (
                          <p key={d} className="break-words">
                            {d}
                          </p>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <p className="text-xs font-mono text-neutral-500 pt-2">
              {data.referenceFooter}
            </p>
          </div>

          <CheckOutFaqsLink
            href="/faqs/apostilles"
            contextLabel="MEA Apostille & Attestation"
          />
        </>
      )}
    </ResourcePageShell>
  );
}

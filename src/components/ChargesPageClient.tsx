"use client";

import React from "react";
import Link from "next/link";
import SitePageShell from "@/components/SitePageShell";
import Footer from "@/components/Footer";
import {
  CheckCircle2,
  ShieldCheck,
  Calendar,
  ArrowRight,
  FileCheck2,
  Calculator,
  Info,
} from "lucide-react";

const CONSULTANCY_PLANS = [
  {
    name: "Normal Passport / Re-issue Support",
    fee: "₹499",
    badge: "Pay After Work",
    desc: "End-to-end form filing, Aadhaar/PAN character matching audit, annexure review, and nearest PSK/POPSK slot guidance.",
    serviceKey: "Fresh Passport",
    points: [
      "Full document pre-audit before submission",
      "PSK / POPSK slot scheduling support",
      "Police verification readiness checklist",
    ],
  },
  {
    name: "Tatkaal / Priority Case Support",
    fee: "₹999",
    badge: "Fast-Track Audit",
    desc: "Urgent 3-of-13 document eligibility check, error-free Tatkaal filing, and fastest available appointment tracking.",
    serviceKey: "Tatkaal Fast-Track Passport",
    points: [
      "Strict 3-of-13 MEA rule eligibility screening",
      "Name / DOB mismatch & annexure drafting",
      "Dedicated call & WhatsApp document review",
    ],
  },
];

const GOVT_FEES_SUMMARY = [
  {
    category: "Adult Fresh / Re-issue (36 Pages, 10 Years)",
    normalFee: "₹1,500",
    tatkaalFee: "₹3,500",
  },
  {
    category: "Adult Jumbo Booklet (60 Pages, 10 Years)",
    normalFee: "₹2,000",
    tatkaalFee: "₹4,000",
  },
  {
    category: "Minor (<18 Yrs, 36 Pages, 5 Yrs / till 18)",
    normalFee: "₹1,000",
    tatkaalFee: "₹3,000",
  },
  {
    category: "Lost / Damaged Replacement (36 Pages)",
    normalFee: "₹3,000",
    tatkaalFee: "₹5,000",
  },
  {
    category: "Police Clearance Certificate (PCC)",
    normalFee: "₹500",
    tatkaalFee: "Not Applicable",
  },
];

export default function ChargesPageClient() {
  return (
    <SitePageShell whatsappContext="Hello The Passports Experts, I would like to clarify the consultancy charges and official passport fees.">
      {(actions) => (
        <>
          <main className="home-uidai flex-1 bg-[#FFFFFF] text-[#333333]">
            {/* Top Header Band */}
            <section className="w-full bg-[#F5F6F8] border-b border-[#E2E8F0] py-8 sm:py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
                <div className="text-xs font-semibold text-[#555555]">
                  <Link href="/" className="hover:text-[#0B3A75] hover:underline">
                    Home
                  </Link>{" "}
                  / <span className="text-[#0B3A75] font-bold">Charges &amp; Fees</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B3A75] tracking-tight">
                  Transparent Consultancy Charges vs. Official Government Fees
                </h1>
                <p className="text-sm sm:text-base text-[#555555] max-w-3xl leading-relaxed">
                  We strictly separate our private documentation consultancy fee from statutory Ministry of External Affairs (MEA) portal fees so you always know what you pay and why.
                </p>
              </div>
            </section>

            {/* 1. Consultancy Fee Section */}
            <section className="w-full py-10 sm:py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#F5F6F8] border border-[#E2E8F0] text-[#0B3A75]">
                      Private Service Fee
                    </span>
                    <h2 className="text-2xl font-extrabold text-[#0B3A75]">
                      Consultancy &amp; Pre-Audit Fees
                    </h2>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] text-xs font-bold text-[#0B3A75]">
                    <ShieldCheck className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                    <span>Pay After Work — pay consultancy fee after application &amp; slot review</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {CONSULTANCY_PLANS.map((plan) => (
                    <div
                      key={plan.name}
                      className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-6 shadow-xs flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-lg font-extrabold text-[#0B3A75]">
                            {plan.name}
                          </h3>
                          <span className="px-2.5 py-1 rounded-lg bg-[#F5F6F8] border border-[#E2E8F0] text-[11px] font-bold text-[#0B3A75] shrink-0">
                            {plan.badge}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-extrabold text-[#0B3A75]">
                            {plan.fee}
                          </span>
                          <span className="text-xs font-medium text-[#555555]">
                            consultancy fee only (govt fee extra on portal)
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                          {plan.desc}
                        </p>
                        <ul className="space-y-2 pt-1">
                          {plan.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-xs text-[#333333]"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => actions.openWizard(plan.serviceKey)}
                          className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
                        >
                          <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                          <span>Upload Documents</span>
                        </button>
                        <Link
                          href="/book-call"
                          className="min-h-[42px] px-4 py-2 rounded-xl bg-[#F5F6F8] hover:bg-[#E2E8F0] border border-[#E2E8F0] text-[#0B3A75] text-xs font-bold inline-flex items-center gap-2 transition-colors"
                        >
                          <Calendar className="w-4 h-4" aria-hidden="true" />
                          <span>Book 10-Min Call</span>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 2. Official Government Fee Reference */}
            <section className="w-full bg-[#F5F6F8] border-y border-[#E2E8F0] py-10 sm:py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[#0B3A75]">
                      Statutory MEA Charges
                    </span>
                    <h2 className="text-2xl font-extrabold text-[#0B3A75]">
                      Official Passport Seva Government Fees
                    </h2>
                  </div>
                  <Link
                    href="/passport-fees-india"
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FFFFFF] hover:border-[#0B3A75] border border-[#E2E8F0] text-[#0B3A75] text-xs font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
                  >
                    <Calculator className="w-4 h-4" aria-hidden="true" />
                    <span>Open Statutory Fee Estimator</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] overflow-x-auto shadow-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F5F6F8] border-b border-[#E2E8F0] text-[11px] font-bold uppercase tracking-wider text-[#0B3A75]">
                        <th className="py-3.5 px-4 sm:px-6">Application Category</th>
                        <th className="py-3.5 px-4 sm:px-6">Normal Scheme (Govt Fee)</th>
                        <th className="py-3.5 px-4 sm:px-6">Tatkaal Scheme (Govt Fee)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] text-xs sm:text-sm text-[#333333]">
                      {GOVT_FEES_SUMMARY.map((row) => (
                        <tr key={row.category} className="hover:bg-[#F5F6F8]/60">
                          <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#0B3A75]">
                            {row.category}
                          </td>
                          <td className="py-3.5 px-4 sm:px-6 font-bold">{row.normalFee}</td>
                          <td className="py-3.5 px-4 sm:px-6 font-bold">{row.tatkaalFee}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-start gap-2.5 text-xs text-[#555555] leading-relaxed">
                  <Info className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    Official government fees are payable directly on{" "}
                    <a
                      href="https://www.passportindia.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0B3A75] font-semibold underline"
                    >
                      passportindia.gov.in
                    </a>
                    . Applicants may also complete their filing directly on the government portal without hiring a private consultant.
                  </p>
                </div>
              </div>
            </section>
          </main>

          <Footer
            onOpenWizard={actions.openWizard}
            onOpenTatkaalChecker={actions.openTatkaalChecker}
            onOpenAI={actions.openAI}
          />
        </>
      )}
    </SitePageShell>
  );
}

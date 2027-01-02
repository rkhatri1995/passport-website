"use client";

import React from "react";
import { ShieldCheck, CheckCircle2, Search } from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import CheckOutFaqsLink from "./CheckOutFaqsLink";
import SeparatedFeeStrip from "./SeparatedFeeStrip";
import { getPassportServiceBySlug } from "@/lib/passportServices";
import { POLICE_VERIFICATION_DATA } from "@/data/knowledgeHub";

export default function PoliceVerificationClient() {
  const catalogEntry = getPassportServiceBySlug("/passport-police-verification-guide");
  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Resources", href: "/passport-annexures" },
        { name: "Police Verification Guide" },
      ]}
      title="Passport Police Verification & Status Tracking Guide"
      subtitle="Understand Pre-PV vs. Post-PV (Tatkaal), keep the exact original documents ready for your home or Thana visit, and track your 15-character File Number / ARN cleanly."
      whatsappText="Hello The Passports Experts, I need help with passport police verification or an 'On Hold' status."
      wizardService="Fresh Passport"
      primaryCtaLabel="Resolve Verification / File Hold"
    >
      {() => (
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

          {/* 1. Pre-PV vs Post-PV vs No-PV */}
          <section className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                Pre-PV vs. Post-PV vs. No Police Verification
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-[68ch] text-pretty">
                Your verification mode determines whether your passport prints after police clearance or dispatches before verification.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {POLICE_VERIFICATION_DATA.modes.map((mode, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-black text-white text-[11px] font-mono font-bold">
                      {mode.badge}
                    </span>
                    <h3 className="text-lg font-black text-black">{mode.title}</h3>
                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed text-pretty">
                      <strong>When it applies:</strong> {mode.whenUsed}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-neutral-200 text-xs text-neutral-800 leading-relaxed">
                    <strong className="block mb-1 font-mono text-[11px] uppercase text-neutral-500">
                      Workflow:
                    </strong>
                    <span>{mode.flow}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Documents Required During Home / Thana Visit */}
          <section className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 p-6 rounded-2xl bg-white border border-neutral-200 shadow-md space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-black flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-black shrink-0" />
                  <span>Home &amp; Thana Visit Checklist</span>
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-[65ch] text-pretty">
                  Keep these originals and neighbor witness proofs ready when the beat officer visits or calls you to the local Police Station.
                </p>
                <ul className="space-y-3">
                  {POLICE_VERIFICATION_DATA.visitChecklist.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-800 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. ARN / File Number Tracking Steps */}
              <div className="lg:col-span-6 p-6 rounded-2xl bg-white border border-neutral-200 shadow-md space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-black flex items-center gap-2">
                  <Search className="w-5 h-5 text-black shrink-0" />
                  <span>File Number / ARN Status Tracking</span>
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-[65ch] text-pretty">
                  How to check live police clearance and Speed Post dispatch status using your 15-character File Number:
                </p>
                <div className="space-y-3">
                  {POLICE_VERIFICATION_DATA.trackingSteps.map((st) => (
                    <div key={st.step} className="flex items-start gap-3 pb-3 border-b border-neutral-200 last:border-b-0 last:pb-0">
                      <span className="w-7 h-7 rounded-lg bg-black text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                        0{st.step}
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-sm font-black text-black">{st.title}</h3>
                        <p className="text-xs text-neutral-700 leading-relaxed text-pretty">{st.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <CheckOutFaqsLink
            href="/faqs/passport-police-verification-guide"
            contextLabel="Police Verification"
          />
        </>
      )}
    </ResourcePageShell>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, FileCheck2, ArrowRight, HelpCircle, Globe } from "lucide-react";
import ResourcePageShell from "@/components/ResourcePageShell";
import type { ServicePillarData } from "@/data/servicePillars";

export default function ServicePillarClient({ data }: { data: ServicePillarData }) {
  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Services", href: "/#services" },
        { name: data.breadcrumbLabel },
      ]}
      title={data.h1}
      subtitle={data.subtitle}
      whatsappText={data.whatsappText}
      wizardService={data.wizardService}
      primaryCtaLabel={data.primaryCtaLabel}
    >
      {(actions) => (
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16 space-y-10">
          {/* Key Highlights & Fee Transparency */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#CBD5E1] p-6 sm:p-8 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-semibold text-[#0F172A]">
                <Globe className="w-3.5 h-3.5 text-black" aria-hidden="true" />
                <span>PAN-INDIA ONLINE COVERAGE</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                What Our Consultancy Includes
              </h2>
              <ul className="space-y-2.5 text-sm text-[#334155]">
                {data.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#0F172A] text-white border border-[#1E293B] p-6 sm:p-8 shadow-lg flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-1 rounded-md bg-white/10 text-white text-xs font-semibold">
                  Timeline &amp; Statutory Fees
                </span>
                <p className="text-base sm:text-lg font-bold text-white leading-snug">
                  {data.timelineLabel}
                </p>
                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  <strong>Official Govt Fee:</strong> {data.govtFeeSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => actions.openWizard(data.wizardService)}
                className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-white hover:bg-neutral-100 text-black font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{data.primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* 3-Step Online Process */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
              How Our 100% Online Pan-India Process Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {data.processSteps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl bg-white border border-[#CBD5E1] p-5 shadow-xs space-y-2"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-black text-white text-xs font-mono font-bold">
                    Step {s.step}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A]">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Document Checklist */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
              Required Documents Checklist
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.documentsRequired.map((group, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#CBD5E1] p-6 shadow-xs space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-black" aria-hidden="true" />
                    <h3 className="text-base font-bold text-[#0F172A]">{group.title}</h3>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#334155]">
                    {group.items.map((doc, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2">
                        <span className="text-black font-bold">•</span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-black" aria-hidden="true" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-3">
              {data.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#CBD5E1] p-5 space-y-1.5"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Internal Links */}
          <section className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#475569]">
              Related Pan-India Guides &amp; Hubs
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {data.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F8FAFC] hover:bg-white border border-[#CBD5E1] hover:border-black text-xs sm:text-sm font-semibold text-[#0F172A] inline-flex items-center transition-colors"
                >
                  {link.label} →
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}
    </ResourcePageShell>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Phone, MessageSquare, Zap, Calendar } from "lucide-react";
import SitePageShell from "./SitePageShell";
import type { CalendlyContext } from "@/lib/calendly";

export interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface ResourcePageShellProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  subtitle: string;
  whatsappText: string;
  wizardService?: string;
  primaryCtaLabel?: string;
  children: (actions: {
    openWizard: (serviceName?: string) => void;
    openTatkaalChecker: () => void;
    openAI: () => void;
    openCalendly: (context?: CalendlyContext) => void;
  }) => React.ReactNode;
}

export default function ResourcePageShell({
  breadcrumbs,
  title,
  subtitle,
  whatsappText,
  wizardService = "Fresh Passport",
  primaryCtaLabel = "Get Expert Assistance",
  children,
}: ResourcePageShellProps) {
  const waHref = `https://wa.me/917082942901?text=${encodeURIComponent(whatsappText)}`;

  return (
    <SitePageShell whatsappContext={whatsappText} hasStickyMobileBar={true}>
      {(actions) => (
        <>
          <main className="flex-1">
            {/* Hero Header with Breadcrumbs */}
            <section className="pt-6 sm:pt-10 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-neutral-600">
                {breadcrumbs.map((crumb, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />}
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="font-semibold hover:text-black hover:underline py-1"
                      >
                        {crumb.name}
                      </Link>
                    ) : (
                      <span className="font-bold text-black">{crumb.name}</span>
                    )}
                  </React.Fragment>
                ))}
              </nav>

              <div className="max-w-4xl space-y-4">
                <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0F172A] tracking-tight leading-[1.15]">
                  {title}
                </h1>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal max-w-[68ch] text-pretty">
                  {subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => actions.openWizard(wizardService)}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md cursor-pointer transition-colors"
                  >
                    <Zap className="w-4 h-4 shrink-0" />
                    <span>{primaryCtaLabel}</span>
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Document Desk</span>
                  </a>

                  <a
                    href="tel:+917082942901"
                    className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>+91 70829-42901</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => actions.openCalendly({ service: wizardService, source: "resource-top-bar" })}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs cursor-pointer transition-colors"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Book a Call</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Page Content */}
            {children(actions)}
          </main>

          {/* Independent Consultancy Footer & Quick Links */}
          <footer className="w-full bg-[#FAF7F2] border-t border-neutral-300 text-black text-xs pt-8 pb-20 sm:pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="font-black text-sm uppercase">
                  The Passports Experts — Pan-India Guide &amp; Consultancy
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link href="/passport-annexures" className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black font-semibold flex items-center">
                    All Annexures
                  </Link>
                  <Link href="/apostille-services-india" className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black font-semibold flex items-center">
                    Apostille Services
                  </Link>
                  <Link href="/passport-document-checklist" className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black font-semibold flex items-center">
                    Checklist
                  </Link>
                  <Link href="/passport-fees-india" className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black font-semibold flex items-center">
                    Fees
                  </Link>
                  <Link href="/passport-services-in-haryana" className="min-h-[44px] px-3 py-2 rounded-xl bg-black text-white font-bold flex items-center">
                    Haryana Hub
                  </Link>
                  <button
                    type="button"
                    onClick={() => actions.openCalendly({ service: wizardService, source: "resource-footer" })}
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Book a Call</span>
                  </button>
                </div>
              </div>

              <p className="text-[11px] text-neutral-600 leading-relaxed border-t border-neutral-200 pt-4 max-w-[95ch]">
                <strong>Independent Consultancy Disclaimer:</strong> The Passports Experts is an independent private passport and documentation consultancy, not affiliated with the Ministry of External Affairs (MEA), Passport Seva, or the Government of India. Official passport applications and fee rules can always be verified directly on{" "}
                <a
                  href="https://www.passportindia.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-black"
                >
                  passportindia.gov.in
                </a>{" "}
                and legalization rules on{" "}
                <a
                  href="https://www.mea.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-black"
                >
                  mea.gov.in
                </a>
                .
              </p>
            </div>
          </footer>

          {/* Sticky Mobile Call / WhatsApp Bar (visible < sm) */}
          <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-neutral-300 px-3 py-2 flex items-center gap-2 shadow-2xl">
            <a
              href="tel:+917082942901"
              className="flex-1 min-h-[44px] rounded-xl bg-neutral-100 border border-neutral-300 text-black font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Desk</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[44px] rounded-xl bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </>
      )}
    </SitePageShell>
  );
}

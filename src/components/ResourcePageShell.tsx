"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Phone, MessageSquare, Zap, Calendar } from "lucide-react";
import SitePageShell from "./SitePageShell";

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
          <main className="flex-1 bg-[#FFFFFF] text-[#334155]">
            {/* Hero Header with Breadcrumbs */}
            <section className="hero-mesh-bg w-full overflow-x-clip">
              <div className="pt-6 sm:pt-10 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]">
                {breadcrumbs.map((crumb, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8] shrink-0" />}
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="font-semibold hover:text-[#0B2C5D] hover:underline py-1"
                      >
                        {crumb.name}
                      </Link>
                    ) : (
                      <span className="font-bold text-[#0B2C5D]">{crumb.name}</span>
                    )}
                  </React.Fragment>
                ))}
              </nav>

              <div className="max-w-4xl space-y-4">
                <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0B2C5D] tracking-tight leading-[1.15]">
                  {title}
                </h1>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal max-w-[68ch] text-pretty">
                  {subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => actions.openWizard(wizardService)}
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#0B2C5D] hover:bg-[#082147] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
                  >
                    <Zap className="w-4 h-4 text-[#F5D061] shrink-0" />
                    <span>{primaryCtaLabel}</span>
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Document Desk</span>
                  </a>

                  <a
                    href="tel:+917082942901"
                    className="notranslate min-h-[44px] px-4 py-2.5 rounded-full bg-white border border-[#0B2C5D]/25 hover:bg-[#F3F6FB] text-[#0B2C5D] font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>+91 70829-42901</span>
                  </a>

                  <Link
                    href="/book-call"
                    className="min-h-[44px] px-4 py-2.5 rounded-full bg-[#FAF6EE] border border-[#D4A037]/45 hover:border-[#D4A037] text-[#0B2C5D] font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-xs transition-colors"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Book a Call</span>
                  </Link>
                </div>
              </div>
              </div>
            </section>

            {/* Page Content */}
            {children(actions)}
          </main>

          {/* Independent Consultancy Footer & Quick Links */}
          <footer className="w-full bg-[#0B2C5D] border-t border-[#D4A037]/30 text-white text-xs pt-8 pb-20 sm:pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="font-black text-sm uppercase text-[#F5D061]">
                  The Passports Experts — Pan-India Guide &amp; Consultancy
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link href="/passport-annexures" className="min-h-[44px] px-3 py-2 rounded-xl bg-white/10 border border-white/20 hover:border-[#F5D061] text-white font-semibold flex items-center transition-colors">
                    All Annexures
                  </Link>
                  <Link href="/apostille-services-india" className="min-h-[44px] px-3 py-2 rounded-xl bg-white/10 border border-white/20 hover:border-[#F5D061] text-white font-semibold flex items-center transition-colors">
                    Apostille Services
                  </Link>
                  <Link href="/passport-document-checklist" className="min-h-[44px] px-3 py-2 rounded-xl bg-white/10 border border-white/20 hover:border-[#F5D061] text-white font-semibold flex items-center transition-colors">
                    Checklist
                  </Link>
                  <Link href="/charges" className="min-h-[44px] px-3 py-2 rounded-xl bg-white/10 border border-white/20 hover:border-[#F5D061] text-white font-semibold flex items-center transition-colors">
                    Fees
                  </Link>
                  <Link href="/passport-services-in-haryana" className="min-h-[44px] px-3 py-2 rounded-xl bg-[#D4A037] hover:bg-[#e3b34c] text-[#071122] font-bold flex items-center transition-colors">
                    Haryana Hub
                  </Link>
                  <Link
                    href="/book-call"
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-white/10 border border-[#D4A037]/50 hover:border-[#F5D061] text-[#F5D061] font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Book a Call</span>
                  </Link>
                </div>
              </div>

              <p className="text-[11px] text-[#CBD5E1] leading-relaxed border-t border-white/15 pt-4 max-w-[95ch]">
                <strong className="text-white">Independent Consultancy Disclaimer:</strong> The Passports Experts is an independent private passport and documentation consultancy, not affiliated with the Ministry of External Affairs (MEA), Passport Seva, or the Government of India. Official passport applications and fee rules can always be verified directly on{" "}
                <a
                  href="https://www.passportindia.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="notranslate underline font-semibold text-[#F5D061]"
                >
                  passportindia.gov.in
                </a>{" "}
                and legalization rules on{" "}
                <a
                  href="https://www.mea.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="notranslate underline font-semibold text-[#F5D061]"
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

"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarClock,
  Phone,
  MessageSquare,
  ExternalLink,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import SitePageShell from "./SitePageShell";
import Footer from "./Footer";
import CalendlyEmbed from "./CalendlyEmbed";
import { CALENDLY_URL } from "@/lib/calendly";

export default function BookCallPageClient() {
  return (
    <SitePageShell
      whatsappContext="Hello The Passports Experts, I would like to schedule a direct consultation call."
      hasStickyMobileBar={false}
    >
      {({ openWizard, openTatkaalChecker, openAI, openCalendly }) => (
        <>
          <main className="flex-1">
            <section className="pt-6 sm:pt-10 pb-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Back to Homepage</span>
                </Link>

                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <span>Open Calendly Directly</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-3xl bg-white border border-neutral-300 shadow-lg overflow-hidden">
                <div className="p-6 sm:p-8 border-b border-neutral-200 bg-[#0F172A] text-white space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-mono font-bold uppercase tracking-wider">
                    <CalendarClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Direct Phone Consultation</span>
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                    Book a Direct Call With Our Passport Specialists
                  </h1>
                  <p className="text-sm sm:text-base text-[#E2E8F0] max-w-[70ch] leading-relaxed">
                    Select a convenient date and time below to speak directly with a specialist for Fresh, Renewal, Tatkaal, Lost Passport, PCC, or MEA Apostille guidance.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="tel:+917082942901"
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-white text-black hover:bg-neutral-200 font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Call Now: +91 70829-42901</span>
                    </a>
                    <a
                      href="https://wa.me/917082942901?text=Hello%20The%20Passports%20Experts%2C%20I%20want%20to%20book%20a%20consultation%20call."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp Desk</span>
                    </a>
                  </div>
                </div>

                {/* Inline Calendly Widget */}
                <div className="w-full h-[660px] sm:h-[700px] bg-[#FAF7F2]">
                  <CalendlyEmbed
                    context={{ source: "book-call-page" }}
                    title="Book a direct call on Calendly"
                  />
                </div>

                <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-600">
                  <div className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>No Zoom link needed — enter your mobile number and we call you on time.</span>
                  </div>
                  <span className="font-mono text-[11px]">Mon–Sat • 9:00 AM – 7:00 PM IST</span>
                </div>
              </div>
            </section>
          </main>

          <Footer
            onOpenWizard={openWizard}
            onOpenTatkaalChecker={openTatkaalChecker}
            onOpenAI={openAI}
            onOpenCalendly={openCalendly}
          />
        </>
      )}
    </SitePageShell>
  );
}

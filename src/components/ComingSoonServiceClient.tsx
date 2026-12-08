"use client";

import React from "react";
import Link from "next/link";
import { Clock, ArrowLeft, MessageSquare, ArrowRight } from "lucide-react";
import SitePageShell from "./SitePageShell";
import CheckOutFaqsLink from "./CheckOutFaqsLink";

interface ComingSoonServiceClientProps {
  serviceTitle: string;
  badgeText: string;
  description: string;
  faqHref: string;
  guideHref?: string;
  guideLabel?: string;
}

export default function ComingSoonServiceClient({
  serviceTitle,
  badgeText,
  description,
  faqHref,
  guideHref,
  guideLabel,
}: ComingSoonServiceClientProps) {
  const waHref = `https://wa.me/917082942901?text=${encodeURIComponent(
    `Hello The Passports Experts, I am inquiring about ${serviceTitle}.`
  )}`;

  return (
    <SitePageShell whatsappContext={`Hello The Passports Experts, I am inquiring about ${serviceTitle}.`}>
      {() => (
        <main className="flex-1 flex flex-col justify-between">
          <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-center">
            <div className="rounded-3xl bg-white border border-neutral-300 shadow-lg p-8 sm:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-mono font-bold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{badgeText}</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-black">
                  {serviceTitle} — Coming Soon
                </h1>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed max-w-xl mx-auto">
                  {description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/services"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Explore Available Services</span>
                </Link>

                {guideHref && guideLabel && (
                  <Link
                    href={guideHref}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-neutral-100 border border-neutral-300 text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                  >
                    <span>{guideLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                )}

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </section>

          <CheckOutFaqsLink href={faqHref} contextLabel={serviceTitle} />
        </main>
      )}
    </SitePageShell>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, HelpCircle } from "lucide-react";
import SitePageShell from "./SitePageShell";
import FaqSection from "./FaqSection";

export default function GeneralFaqsPageClient() {
  return (
    <SitePageShell whatsappContext="Hello The Passports Experts, I have a question about Indian passport documentation.">
      {(actions) => (
        <main className="flex-1">
          <div className="pt-8 px-4 sm:px-8 max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Back to Homepage</span>
              </Link>

              <Link
                href="/services"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
              >
                <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Explore Our Services</span>
              </Link>
            </div>
          </div>

          <FaqSection onOpenWizard={actions.openWizard} isPrimaryHeading={true} />
        </main>
      )}
    </SitePageShell>
  );
}

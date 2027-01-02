"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, FileBadge2, ShieldCheck } from "lucide-react";
import SitePageShell from "./SitePageShell";
import ServicesGrid from "./ServicesGrid";
import PassportDirectorySection from "./PassportDirectorySection";
import ApostilleDirectorySection from "./ApostilleDirectorySection";
import VisaDirectorySection from "./VisaDirectorySection";
import VoterDirectorySection from "./VoterDirectorySection";
import GazetteDirectorySection from "./GazetteDirectorySection";
import MsmeDirectorySection from "./MsmeDirectorySection";
import LocDirectorySection from "./LocDirectorySection";
import CheckOutFaqsLink from "./CheckOutFaqsLink";

export default function ServicesPageClient() {
  return (
    <SitePageShell whatsappContext="Hello The Passports Experts, I would like assistance with your Passport & Documentation Services.">
      {(actions) => (
        <main className="flex-1">
          {/* Quick 3-Major Services Pillar Banner */}
          <section className="pt-8 pb-2 px-4 sm:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a
                href="#services"
                className="rounded-2xl bg-black text-white p-5 flex items-center justify-between gap-3 shadow-md hover:bg-neutral-900 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <BookOpenCheck className="w-6 h-6 text-emerald-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-sm font-black">Passport Services</div>
                    <div className="text-xs text-neutral-300 truncate">
                      Fresh, Renewal, Tatkaal &amp; Government Documents
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <Link
                href="/apostilles"
                className="rounded-2xl bg-white border border-neutral-300 hover:border-black p-5 flex items-center justify-between gap-3 shadow-xs transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileBadge2 className="w-6 h-6 text-black shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-black">Apostilles</span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                        ACTIVE
                      </span>
                    </div>
                    <div className="text-xs text-neutral-600 truncate">
                      MEA Apostille Guidelines &amp; Fees (EN / HI)
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-black shrink-0" aria-hidden="true" />
              </Link>

              <Link
                href="/police-clearance-certificate-pcc"
                className="rounded-2xl bg-white border border-neutral-300 hover:border-black p-5 flex items-center justify-between gap-3 shadow-xs transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ShieldCheck className="w-6 h-6 text-black shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-black">PCC</span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                        ACTIVE
                      </span>
                    </div>
                    <div className="text-xs text-neutral-600 truncate">
                      MEA PCC Guidelines &amp; Checklist (EN / HI)
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-black shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* Full Our Services Section (Screenshot2.png) */}
          <ServicesGrid
            onSelectService={actions.openWizard}
            onOpenTatkaalChecker={actions.openTatkaalChecker}
          />

          {/* Complete 62 Passport Services Directory */}
          <PassportDirectorySection />

          {/* Complete 13 MEA Apostille & Attestation Services Directory */}
          <ApostilleDirectorySection />

          {/* Complete 30 Visa & Immigration Services Directory */}
          <VisaDirectorySection />

          {/* Complete 17 Voter ID Services Directory */}
          <VoterDirectorySection />

          {/* Complete 14 Gazette of India Services Directory */}
          <GazetteDirectorySection />

          {/* Complete 9 Business & MSME (Udyam) Services Directory */}
          <MsmeDirectorySection />

          {/* Complete 5 Legal Assistance — LOC Services Directory */}
          <LocDirectorySection />

          <CheckOutFaqsLink href="/faqs/services" contextLabel="Our Services" />
        </main>
      )}
    </SitePageShell>
  );
}

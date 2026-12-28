"use client";

import React from "react";
import Link from "next/link";
import SitePageShell from "@/components/SitePageShell";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";

export interface LegalSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export const LEGAL_LINKS = [
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/payment-policy", label: "Payment & Refund Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
] as const;

interface LegalDocumentLayoutProps {
  currentPath: string;
  title: string;
  subtitle: string;
  calloutTitle: string;
  calloutBody: string;
  sections: LegalSectionBlock[];
}

export default function LegalDocumentLayout({
  currentPath,
  title,
  subtitle,
  calloutTitle,
  calloutBody,
  sections,
}: LegalDocumentLayoutProps) {
  return (
    <SitePageShell whatsappContext={`Hello The Passports Experts, I have a question regarding your ${title}.`}>
      {(actions) => (
        <>
          <main className="home-uidai flex-1 bg-[#FFFFFF] text-[#333333]">
            {/* Calm Header Band */}
            <section className="w-full bg-[#F5F6F8] border-b border-[#E2E8F0] py-8 sm:py-10">
              <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-2.5">
                <div className="text-xs font-semibold text-[#555555]">
                  <Link href="/" className="hover:text-[#0B3A75] hover:underline">
                    Home
                  </Link>{" "}
                  / <span className="text-[#0B3A75] font-bold">{title}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B3A75] tracking-tight leading-tight">
                  {title}
                </h1>
                <p className="text-sm text-[#555555] leading-relaxed">{subtitle}</p>
                <p className="text-xs font-semibold text-[#0B3A75]">
                  Last updated: 27 December 2026
                </p>
              </div>
            </section>

            {/* Main Reading Container */}
            <section className="w-full py-8 sm:py-12">
              <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
                {/* Summary Callout */}
                <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-4 sm:p-5 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <div className="text-sm font-extrabold text-[#0B3A75]">{calloutTitle}</div>
                    <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                      {calloutBody}
                    </p>
                  </div>
                </div>

                {/* Article Container */}
                <article className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-5 sm:p-8 shadow-xs space-y-6">
                  {sections.map((section) => (
                    <div
                      key={section.heading}
                      className="space-y-2.5 pb-5 border-b border-[#E2E8F0] last:pb-0 last:border-b-0"
                    >
                      <h2 className="text-lg font-extrabold text-[#0B3A75] leading-snug">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((para, idx) => (
                        <p key={idx} className="text-sm text-[#333333] leading-relaxed">
                          {para}
                        </p>
                      ))}
                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#333333] leading-relaxed pt-1">
                          {section.bullets.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {section.callout && (
                        <div className="mt-2 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] p-3.5 text-xs sm:text-sm text-[#333333] leading-relaxed">
                          {section.callout}
                        </div>
                      )}
                    </div>
                  ))}
                </article>

                {/* Official Business Identity & Grievance Contact */}
                <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-5 sm:p-6 space-y-3">
                  <h2 className="text-base font-extrabold text-[#0B3A75]">
                    Business Contact &amp; Registered Desk Details
                  </h2>
                  <p className="text-xs sm:text-sm text-[#555555]">
                    For clarifications, deletion requests, or support regarding any legal policy above, reach us at:
                  </p>
                  <div className="space-y-2 text-xs sm:text-sm text-[#333333]">
                    <div className="font-bold text-[#0B3A75]">The Passports Experts</div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                      <a
                        href="tel:+917082942901"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#0B3A75] hover:underline whitespace-nowrap"
                      >
                        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Phone / WhatsApp: 7082942901</span>
                      </a>
                      <a
                        href="mailto:infotech@thepassportsexperts.com"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#0B3A75] hover:underline break-all"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>infotech@thepassportsexperts.com</span>
                      </a>
                      <span className="inline-flex items-center gap-1.5 text-[#555555]">
                        <Clock className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                        <span>6 AM – 10 PM, daily</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cross-Links Across All 4 Legal Documents */}
                <nav
                  aria-label="Legal Policy Documents"
                  className="flex flex-wrap items-center gap-2 pt-1"
                >
                  {LEGAL_LINKS.map((item) => {
                    const active = item.href === currentPath;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                          active
                            ? "bg-[#0B3A75] text-[#FFFFFF] border-[#0B3A75]"
                            : "bg-[#FFFFFF] text-[#0B3A75] border-[#E2E8F0] hover:border-[#0B3A75]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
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

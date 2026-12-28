"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  FileCheck2,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";
import SitePageShell from "@/components/SitePageShell";
import GoogleReviewBanner from "@/components/GoogleReviewBanner";
import { FooterSocialLinks, BackToTopButton } from "@/components/FooterExtras";

export interface SonipatDocFaq {
  q: string;
  a: string;
}

export interface SonipatDocChecklistItem {
  title: string;
  detail: string;
  tag: string;
}

export interface SonipatDocHighlight {
  title: string;
  value: string;
  desc: string;
}

export interface SonipatDocTrack {
  label: string;
  badge: string;
  timeline: string;
  summary: string;
  points: string[];
}

export interface SonipatDocCrossLink {
  href: string;
  eyebrow: string;
  title: string;
  desc: string;
}

export interface SonipatDocumentPageData {
  badgeText: string;
  breadcrumbLabel: string;
  h1: string;
  subtitle: string;
  localLine: string;
  whatsappText: string;
  highlights: SonipatDocHighlight[];
  tracksTitle: string;
  tracksSubtitle: string;
  tracks: SonipatDocTrack[];
  checklistTitle: string;
  checklistSubtitle: string;
  checklist: SonipatDocChecklistItem[];
  rulesTitle: string;
  rulesSubtitle: string;
  rules: string[];
  faqs: SonipatDocFaq[];
  crossLinks: SonipatDocCrossLink[];
}

const WHATSAPP_PATH =
  "M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.328-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.312.609-.391.813-.391.203 0 .406 0 .594.016.188.016.453-.078.703.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.391-.422.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.703.797 2 .953.297.156.484.219.563.344.078.125.078.734-.172 1.438Z";

export default function SonipatDocumentPageClient({
  data,
}: {
  data: SonipatDocumentPageData;
}) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const waHref = `https://wa.me/917082942901?text=${encodeURIComponent(
    data.whatsappText
  )}`;

  return (
    <SitePageShell whatsappContext={data.whatsappText}>
      {() => (
        <>
          <main className="flex-1">
            {/* 1. Hero Section */}
            <section className="pt-8 sm:pt-12 pb-10 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="max-w-4xl mx-auto text-center space-y-4">
                <nav
                  aria-label="Breadcrumb"
                  className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-[#94A3B8] pb-1"
                >
                  <Link href="/" className="hover:text-[#F3D078] transition-colors">
                    Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <Link
                    href="/passport-agent-sonipat"
                    className="hover:text-[#F3D078] transition-colors"
                  >
                    Sonipat Hub
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="text-[#F3D078] font-semibold">
                    {data.breadcrumbLabel}
                  </span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(212,175,55,0.10)] border border-[rgba(212,175,55,0.40)] text-[#F3D078] text-xs font-semibold tracking-[0.08em] uppercase">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#F3D078] shadow-[0_0_6px_rgba(243,208,120,0.85)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{data.badgeText}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-[#F8FAFC] tracking-tight leading-tight">
                  {data.h1}
                </h1>

                <div className="space-y-2 max-w-2xl mx-auto">
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed font-medium">
                    {data.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#F3D078] font-medium">
                    {data.localLine}
                  </p>
                </div>

                {/* CTAs */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/book-call"
                    className="px-6 py-2.5 min-h-[44px] rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                    style={{
                      background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                      color: "#071122",
                    }}
                  >
                    <Calendar
                      className="w-4 h-4 shrink-0"
                      style={{ color: "#071122" }}
                      aria-hidden="true"
                    />
                    <span>Book a Call</span>
                  </Link>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#0B1D3A] border border-[rgba(243,208,120,0.6)] hover:border-[#F5D061] hover:bg-[#13294B] text-[#F8FAFC] text-xs font-bold flex items-center gap-2 shadow-md transition-all duration-200"
                  >
                    <span className="w-5 h-5 rounded-md bg-[#25D366] flex items-center justify-center shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-3.5 h-3.5 fill-current text-white"
                        aria-hidden="true"
                      >
                        <path d={WHATSAPP_PATH} />
                      </svg>
                    </span>
                    <span>WhatsApp Document Check</span>
                  </a>
                </div>
              </div>
            </section>

            {/* 2. Key Highlights Strip */}
            <section className="pb-8 sm:pb-10 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                {data.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] space-y-2 shadow-md"
                  >
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#F3D078]">
                      {item.title}
                    </div>
                    <div className="text-lg sm:text-xl font-black text-[#F8FAFC]">
                      {item.value}
                    </div>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Process / Comparison Tracks */}
            <section className="py-6 sm:py-8 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="mb-5">
                <h2 className="text-2xl sm:text-3xl font-black text-[#F8FAFC] tracking-tight">
                  {data.tracksTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                  {data.tracksSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {data.tracks.map((track) => (
                  <div
                    key={track.label}
                    className="p-6 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] flex flex-col justify-between gap-4 shadow-lg"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[rgba(212,175,55,0.12)] border border-[rgba(212,175,55,0.38)] text-[11px] font-bold uppercase tracking-wider text-[#F3D078]">
                          {track.badge}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5D061]">
                          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{track.timeline}</span>
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-[#F8FAFC]">
                        {track.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                        {track.summary}
                      </p>

                      <ul className="space-y-2 pt-1">
                        {track.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs text-[#CBD5E1]"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#F5D061] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Required Documents Checklist */}
            <section className="py-6 sm:py-8 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="mb-5">
                <h2 className="text-2xl sm:text-3xl font-black text-[#F8FAFC] tracking-tight">
                  {data.checklistTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                  {data.checklistSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                {data.checklist.map((doc) => (
                  <div
                    key={doc.title}
                    className="p-5 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <FileCheck2
                          className="w-4 h-4 text-[#F5D061] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#0B1D3A] border border-[rgba(212,175,55,0.25)] text-[#F3D078]">
                          {doc.tag}
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold text-[#F8FAFC]">
                        {doc.title}
                      </h3>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed">
                        {doc.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Important Rules & Local Support */}
            <section className="py-6 sm:py-8 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] space-y-5 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[rgba(212,175,55,0.18)] pb-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#F3D078]">
                      <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>SONIPAT DESK PRE-AUDIT</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-[#F8FAFC] mt-1">
                      {data.rulesTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                      {data.rulesSubtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Chat on WhatsApp"
                      aria-label="Chat on WhatsApp"
                      className="w-[42px] h-[42px] rounded-[10px] bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shrink-0 shadow-xs transition-all duration-200 hover:brightness-105"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 fill-current text-white"
                        aria-hidden="true"
                      >
                        <path d={WHATSAPP_PATH} />
                      </svg>
                    </a>
                    <Link
                      href="/book-call"
                      className="px-5 py-2.5 min-h-[42px] rounded-[10px] font-bold text-xs flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                      style={{
                        background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                        color: "#071122",
                      }}
                    >
                      <Calendar
                        className="w-4 h-4 shrink-0"
                        style={{ color: "#071122" }}
                        aria-hidden="true"
                      />
                      <span>Book a Call</span>
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {data.rules.map((rule) => (
                    <div
                      key={rule}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.20)] text-xs sm:text-sm text-[#CBD5E1]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#F5D061] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. Full-Width Google My Business Summary Strip */}
            <GoogleReviewBanner />

            {/* 7. FAQs */}
            <section className="py-8 sm:py-10 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="mb-5">
                <h2 className="text-2xl sm:text-3xl font-black text-[#F8FAFC] tracking-tight">
                  Frequently Asked Questions
                </h2>
                <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                  Quick answers from our Model Town, Sonipat desk (Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001).
                </p>
              </div>

              <div className="space-y-3">
                {data.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.q}
                      className={`rounded-2xl bg-[#0F213E] border transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? "border-[rgba(212,175,55,0.45)] shadow-md"
                          : "border-[rgba(212,175,55,0.22)] hover:border-[rgba(212,175,55,0.36)]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full p-5 text-left flex items-center justify-between gap-4"
                      >
                        <span className="text-sm font-bold text-[#F8FAFC]">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#F5D061] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? "rotate-180" : "rotate-0"
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-5 pb-5 pt-0 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed border-t border-[rgba(212,175,55,0.14)] mt-1 pt-3">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex justify-start sm:justify-end">
                <Link
                  href="/faqs"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#0F213E] hover:bg-[#13294B] border border-[rgba(212,175,55,0.4)] text-xs font-bold text-[#F3D078] transition-colors"
                >
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>View All Detailed Passport FAQs →</span>
                </Link>
              </div>
            </section>

            {/* 8. Related Cross-Links & Hub Return */}
            <section className="pb-10 sm:pb-12 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <h2 className="text-lg sm:text-xl font-black text-[#F8FAFC] tracking-tight">
                  Related Services &amp; Next Steps
                </h2>
                <Link
                  href="/passport-agent-sonipat"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0F213E] hover:bg-[#13294B] border border-[rgba(212,175,55,0.4)] text-xs font-bold text-[#F3D078] transition-colors self-start sm:self-auto"
                >
                  <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Back to Sonipat Passport Services Hub</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                {data.crossLinks.map((item) => (
                  <Link
                    key={item.href + item.title}
                    href={item.href}
                    className="group p-5 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.25)] hover:border-[rgba(245,208,97,0.55)] flex flex-col justify-between gap-3 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#F3D078]">
                        {item.eyebrow}
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-[#F8FAFC]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F5D061]">
                      <span>Open Page</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </main>

          {/* Footer with 88px clearance for floating WhatsApp & AI widgets */}
          <footer className="w-full bg-[#060B14] border-t border-[rgba(212,175,55,0.28)] text-[#CBD5E1] text-xs pt-8 pb-[88px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-5">
              <div className="text-center lg:text-left">
                © {new Date().getFullYear()} The Passports Experts (Sonipat Desk). India&apos;s Trusted Document Consultancy.
              </div>

              <FooterSocialLinks />

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Link
                  href="/"
                  className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold"
                >
                  Home
                </Link>
                <Link
                  href="/passport-agent-sonipat"
                  className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold"
                >
                  Sonipat Hub
                </Link>
                <Link
                  href="/services"
                  className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold"
                >
                  Services
                </Link>
                <Link
                  href="/faqs"
                  className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold"
                >
                  FAQ
                </Link>
                <BackToTopButton />
                <Link
                  href="/book-call"
                  className="min-h-[44px] px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                    color: "#071122",
                  }}
                >
                  <Calendar
                    className="w-3.5 h-3.5 shrink-0"
                    style={{ color: "#071122" }}
                    aria-hidden="true"
                  />
                  <span>Book a Call</span>
                </Link>
              </div>
            </div>
          </footer>
        </>
      )}
    </SitePageShell>
  );
}

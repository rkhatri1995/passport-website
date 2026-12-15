"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  HelpCircle,
  CheckCircle2,
  Briefcase,
} from "lucide-react";
import SitePageShell from "./SitePageShell";
import { FooterSocialLinks, BackToTopButton } from "./FooterExtras";
import {
  FAQ_CATEGORIES,
  DETAILED_FAQS,
  type FaqCategoryId,
} from "@/data/detailedFaqs";

export default function GeneralFaqsPageClient() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId | "all">("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>(DETAILED_FAQS[0]?.id ?? null);

  const visibleCategories =
    activeCategory === "all"
      ? FAQ_CATEGORIES
      : FAQ_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <SitePageShell whatsappContext="Hello The Passports Experts, I have a question about Indian passport documentation.">
      {({ openCalendly }) => (
        <>
          <main className="flex-1">
            {/* Header / Breadcrumb Actions */}
            <section className="pt-8 sm:pt-12 pb-6 px-4 sm:px-8 max-w-6xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                <Link
                  href="/"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] hover:border-[rgba(245,208,97,0.55)] text-[#F8FAFC] font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0 text-[#F5D061]" aria-hidden="true" />
                  <span>Back to Homepage</span>
                </Link>

                <Link
                  href="/services"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] hover:border-[rgba(245,208,97,0.55)] text-[#F8FAFC] font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <Briefcase className="w-4 h-4 shrink-0 text-[#F5D061]" aria-hidden="true" />
                  <span>Explore Our Services</span>
                </Link>
              </div>

              <div className="text-center max-w-3xl mx-auto space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(212,175,55,0.10)] border border-[rgba(212,175,55,0.40)] text-[#F3D078] text-xs font-semibold tracking-[0.08em] uppercase">
                  <HelpCircle className="w-3.5 h-3.5 text-[#F3D078] shrink-0" aria-hidden="true" />
                  <span>KNOWLEDGE BASE • {DETAILED_FAQS.length} VERIFIED ANSWERS</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-[#F8FAFC] tracking-tight leading-tight">
                  Passport &amp; Document FAQs — Complete Guide
                </h1>

                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  Clear, rule-accurate answers covering Tatkaal 3-of-13 eligibility, name &amp; address corrections, POPSK appointments, police verification, and minor or lost re-issues.
                </p>
              </div>

              {/* Category Filter Pills */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  aria-pressed={activeCategory === "all"}
                  className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                    activeCategory === "all"
                      ? "bg-[#D4AF37] text-[#071122] border-[#F5D061] shadow-md"
                      : "bg-[#0F213E] text-[#CBD5E1] border-[rgba(212,175,55,0.28)] hover:border-[rgba(245,208,97,0.55)] hover:text-[#F8FAFC]"
                  }`}
                >
                  All Categories ({DETAILED_FAQS.length})
                </button>
                {FAQ_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      aria-pressed={isActive}
                      className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                        isActive
                          ? "bg-[#D4AF37] text-[#071122] border-[#F5D061] shadow-md"
                          : "bg-[#0F213E] text-[#CBD5E1] border-[rgba(212,175,55,0.28)] hover:border-[rgba(245,208,97,0.55)] hover:text-[#F8FAFC]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Categorized FAQ Accordion Sections */}
            <section className="py-4 sm:py-6 px-4 sm:px-8 max-w-5xl mx-auto space-y-10">
              {visibleCategories.map((cat) => {
                const items = DETAILED_FAQS.filter((f) => f.category === cat.id);
                return (
                  <div key={cat.id} className="space-y-4">
                    <div className="border-b border-[rgba(212,175,55,0.22)] pb-3">
                      <h2 className="text-xl sm:text-2xl font-black text-[#F8FAFC]">
                        {cat.label}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                        {cat.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {items.map((faq) => {
                        const isOpen = openFaqId === faq.id;
                        return (
                          <div
                            key={faq.id}
                            className={`rounded-2xl bg-[#0F213E] border transition-colors duration-300 overflow-hidden ${
                              isOpen
                                ? "border-[rgba(212,175,55,0.4)] shadow-lg"
                                : "border-[rgba(212,175,55,0.22)] hover:border-[rgba(212,175,55,0.38)]"
                            }`}
                          >
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#13294B]/60 transition-colors"
                            >
                              <span className="text-sm sm:text-base font-bold text-[#F8FAFC] leading-snug">
                                {faq.q}
                              </span>
                              <ChevronDown
                                className={`w-4 h-4 text-[#F5D061] shrink-0 transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                  isOpen ? "rotate-180" : ""
                                }`}
                                aria-hidden="true"
                              />
                            </button>

                            <div
                              className={`grid transition-[grid-template-rows,opacity] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                              }`}
                            >
                              <div className="overflow-hidden">
                                <div className="px-5 pb-5 pt-3 border-t border-[rgba(212,175,55,0.16)] space-y-3">
                                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed font-medium">
                                    {faq.summary}
                                  </p>
                                  <ul className="space-y-1.5">
                                    {faq.bullets.map((bullet) => (
                                      <li
                                        key={bullet}
                                        className="flex items-start gap-2 text-xs text-[#CBD5E1] leading-relaxed"
                                      >
                                        <CheckCircle2
                                          className="w-3.5 h-3.5 text-[#F5D061] shrink-0 mt-0.5"
                                          aria-hidden="true"
                                        />
                                        <span>{bullet}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </section>

            {/* Subtle Bottom Conversion Strip */}
            <section className="py-8 sm:py-10 px-4 sm:px-8 max-w-5xl mx-auto">
              <div className="p-5 sm:p-6 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#F8FAFC]">
                    Have a complex name mismatch, Gazette, or urgent Tatkaal case?
                  </h3>
                  <p className="text-xs sm:text-sm text-[#CBD5E1]">
                    Send your documents on WhatsApp for a quick pre-check or book a 1-on-1 consultation call.
                  </p>
                </div>

                <div className="flex items-center justify-center sm:justify-end gap-3 shrink-0">
                  <a
                    href="https://wa.me/917082942901?text=Hello%20The%20Passports%20Experts%2C%20I%20have%20a%20complex%20passport%20case%20and%20need%20guidance."
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Chat on WhatsApp"
                    aria-label="Chat on WhatsApp"
                    className="w-[44px] h-[44px] rounded-[10px] bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shrink-0 shadow-xs transition-all duration-200 hover:brightness-105"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 fill-current text-white"
                      aria-hidden="true"
                    >
                      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.328-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.312.609-.391.813-.391.203 0 .406 0 .594.016.188.016.453-.078.703.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.391-.422.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.703.797 2 .953.297.156.484.219.563.344.078.125.078.734-.172 1.438Z" />
                    </svg>
                  </a>

                  <button
                    type="button"
                    onClick={() => openCalendly({ source: "faqs-bottom-cta" })}
                    className="px-5 py-2.5 min-h-[44px] rounded-[10px] font-bold text-xs flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 shadow-md cursor-pointer whitespace-nowrap"
                    style={{
                      background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                      color: "#071122",
                    }}
                  >
                    <Calendar className="w-4 h-4 shrink-0" style={{ color: "#071122" }} aria-hidden="true" />
                    <span>Book a Call</span>
                  </button>
                </div>
              </div>
            </section>
          </main>

          {/* Footer with 88px clearance for floating WhatsApp & AI widgets */}
          <footer className="w-full bg-[#060B14] border-t border-[rgba(212,175,55,0.28)] text-[#CBD5E1] text-xs pt-8 pb-[88px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-5">
              <div className="text-center lg:text-left">
                © {new Date().getFullYear()} The Passports Experts. India&apos;s Trusted Document Consultancy.
              </div>
              <FooterSocialLinks />
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Link href="/" className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold">
                  Home
                </Link>
                <Link href="/services" className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold">
                  Services
                </Link>
                <Link href="/passport-agent-sonipat" className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold">
                  Sonipat Desk
                </Link>
                <Link href="/passport-document-checklist" className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold">
                  Checklist
                </Link>
                <BackToTopButton />
              </div>
            </div>
          </footer>
        </>
      )}
    </SitePageShell>
  );
}

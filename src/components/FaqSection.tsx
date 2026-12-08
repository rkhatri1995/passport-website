"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  HelpCircle,
  MessageCircle,
  ArrowRight,
  CheckCircle,
  FileText,
} from "lucide-react";
import { HOMEPAGE_FAQ_DATA, type HomepageFAQCategory } from "@/data/homepageFaqs";

export default function FaqSection({
  onOpenWizard,
  isPrimaryHeading = false,
}: {
  onOpenWizard?: (srv?: string) => void;
  isPrimaryHeading?: boolean;
}) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(HOMEPAGE_FAQ_DATA[0].id);
  const [openQuestionIdx, setOpenQuestionIdx] = useState<number | null>(0);

  const activeCategory: HomepageFAQCategory =
    HOMEPAGE_FAQ_DATA.find((c) => c.id === activeCategoryId) || HOMEPAGE_FAQ_DATA[0];

  const handleCategoryChange = (id: string) => {
    setActiveCategoryId(id);
    setOpenQuestionIdx(0);
  };

  const toggleQuestion = (idx: number) => {
    setOpenQuestionIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-10 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#0F172A] border border-[#CBD5E1] text-xs font-semibold mb-3 shadow-xs">
          <HelpCircle className="w-3.5 h-3.5 text-black" aria-hidden="true" />
          <span>PAN-INDIA PASSPORT KNOWLEDGE BASE</span>
        </div>

        {isPrimaryHeading ? (
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Frequently Asked Questions
          </h1>
        ) : (
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Frequently Asked Questions
          </h2>
        )}
        <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed">
          Clear answers on online Pan-India filings, Tatkaal 3-of-13 eligibility, passport renewals, lost booklets, and police verification rules.
        </p>
      </div>

      {/* Main Split Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Category Selector */}
        <div className="lg:col-span-4 rounded-3xl bg-[#0F172A] p-3 sm:p-4 text-white shadow-xl border border-[#1E293B]">
          <div className="px-3 py-2 mb-2 border-b border-[#1E293B] flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]">
              Select Category
            </span>
            <span className="text-[11px] font-mono text-[#94A3B8]">
              {HOMEPAGE_FAQ_DATA.length} Topics
            </span>
          </div>

          <div className="space-y-1.5">
            {HOMEPAGE_FAQ_DATA.map((cat) => {
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  type="button"
                  className={`w-full min-h-[44px] flex items-center justify-between px-4 py-3 rounded-2xl text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-[#0F172A] font-bold shadow-md"
                      : "text-[#CBD5E1] hover:text-white hover:bg-[#1E293B] font-medium"
                  }`}
                >
                  <span className="text-sm tracking-tight">{cat.title}</span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-bold font-mono transition-colors ${
                      isActive
                        ? "bg-black text-white"
                        : "bg-[#1E293B] text-[#CBD5E1]"
                    }`}
                  >
                    {cat.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-[#1E293B] border border-[#334155] text-white">
            <div className="text-xs font-bold text-white mb-1 flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 text-white" aria-hidden="true" />
              <span>Need Immediate Guidance?</span>
            </div>
            <p className="text-[11px] text-[#CBD5E1] leading-relaxed mb-3">
              Our Pan-India documentation desk pre-checks files across all 37 RPOs daily.
            </p>
            <a
              href="https://wa.me/917082942901?text=Hi%2C%20I%20have%20a%20question%20regarding%20my%20passport%20documents."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-xl bg-white text-[#0F172A] text-xs font-bold hover:bg-slate-100 transition-colors shadow-xs"
            >
              <span>WhatsApp Us</span>
              <ArrowRight className="w-3 h-3 text-[#0F172A]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Questions & Answers */}
        <div className="lg:col-span-8 flex flex-col">
          <div
            key={activeCategoryId}
            className="animate-faq-slide rounded-3xl bg-white border border-[#CBD5E1] p-6 sm:p-8 shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between pb-4 mb-6 border-b border-[#E2E8F0] gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] text-[11px] font-semibold mb-1">
                  <FileText className="w-3 h-3 text-black" aria-hidden="true" />
                  <span>PASSPORT GUIDE</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                  {activeCategory.title}
                </h3>
                <p className="text-xs text-[#475569] mt-0.5">
                  {activeCategory.description}
                </p>
              </div>

              <div className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F8FAFC] text-[#475569] border border-[#CBD5E1]">
                {activeCategory.items.length} Questions
              </div>
            </div>

            <div className="space-y-3">
              {activeCategory.items.map((item, idx) => {
                const isOpen = openQuestionIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-[#F8FAFC] border-black shadow-sm"
                        : "bg-white border-[#E2E8F0] hover:border-[#94A3B8]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleQuestion(idx)}
                      className="w-full min-h-[48px] flex items-center justify-between gap-4 p-4 text-left transition-colors cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md shrink-0 mt-0.5 transition-colors duration-200 ${
                            isOpen
                              ? "bg-black text-white"
                              : "bg-[#F1F5F9] text-[#475569] group-hover:bg-[#E2E8F0]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-bold text-[#0F172A] leading-snug">
                          {item.q}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#475569] shrink-0 transition-transform duration-300 ease-in-out ${
                          isOpen ? "rotate-180 text-black" : "group-hover:text-[#0F172A]"
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-[#334155] leading-relaxed border-t border-[#E2E8F0] ml-9">
                          <p>{item.a}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4 bg-[#F8FAFC] p-4 rounded-2xl">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-black shrink-0" aria-hidden="true" />
                <span className="text-xs text-[#334155] font-medium">
                  Need document pre-check for <strong>{activeCategory.title}</strong>?
                </span>
              </div>

              {onOpenWizard && (
                <button
                  type="button"
                  onClick={() => onOpenWizard("Fresh Passport")}
                  className="px-4 py-2.5 min-h-[44px] rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs ml-auto cursor-pointer"
                >
                  <span>Check Eligibility</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes faqSlideIn {
          0% {
            opacity: 0;
            transform: translateX(14px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-faq-slide {
          animation: faqSlideIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
}

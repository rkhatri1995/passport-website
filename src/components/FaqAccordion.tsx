"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  items: FaqItem[];
}

export default function FaqAccordion({
  title,
  subtitle,
  badgeText = "FREQUENTLY ASKED QUESTIONS",
  items,
}: FaqAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white text-xs font-mono font-bold mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-white" />
          <span>{badgeText}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-black tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-[65ch] mx-auto text-pretty">
            {subtitle}
          </p>
        )}
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {items.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? "bg-white border-black shadow-md"
                  : "bg-white border-neutral-200 hover:border-neutral-400"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full min-h-[48px] flex items-center justify-between gap-4 p-4 text-left cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md shrink-0 mt-0.5 ${
                      isOpen ? "bg-black text-white" : "bg-neutral-100 text-neutral-700"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-bold text-neutral-900 leading-snug">
                    {faq.q}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-600 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-black" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-200 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 pt-2 text-xs sm:text-[13px] text-neutral-700 leading-relaxed border-t border-neutral-200/70 sm:ml-9">
                    <p className="max-w-[68ch] text-pretty">{faq.a}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

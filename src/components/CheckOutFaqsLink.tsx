import React from "react";
import Link from "next/link";
import { HelpCircle, ArrowRight } from "lucide-react";

interface CheckOutFaqsLinkProps {
  href: string;
  contextLabel?: string;
}

export default function CheckOutFaqsLink({
  href,
  contextLabel,
}: CheckOutFaqsLinkProps) {
  return (
    <section
      aria-label="Frequently Asked Questions Link"
      className="pt-6 pb-16 sm:pt-8 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
            <HelpCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-extrabold text-[#0F172A] leading-snug">
              Have questions{contextLabel ? ` about ${contextLabel}` : ""}?
            </p>
            <p className="text-xs sm:text-sm text-[#475569]">
              Read our dedicated FAQ page with detailed answers and rules.
            </p>
          </div>
        </div>

        <Link
          href={href}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shrink-0 shadow-sm transition-colors"
        >
          <span>Check out the faqs.</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

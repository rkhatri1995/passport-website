"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import FaqAccordion from "./FaqAccordion";

interface TopicFaqsPageClientProps {
  title: string;
  subtitle: string;
  badgeText: string;
  backHref: string;
  backLabel: string;
  faqs: { q: string; a: string }[];
}

export default function TopicFaqsPageClient({
  title,
  subtitle,
  badgeText,
  backHref,
  backLabel,
  faqs,
}: TopicFaqsPageClientProps) {
  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "FAQs", href: "/faqs" },
        { name: badgeText },
      ]}
      title={title}
      subtitle={subtitle}
      whatsappText={`Hello The Passports Experts, I have a question about: ${title}`}
      wizardService="Fresh Passport"
      primaryCtaLabel="Speak With Our Desk"
    >
      {() => (
        <>
          <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-wrap items-center gap-3">
            <Link
              href={backHref}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{backLabel}</span>
            </Link>

            <Link
              href="/faqs"
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF7F2] border border-neutral-300 hover:border-black text-black font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Browse All General FAQs</span>
            </Link>
          </div>

          <FaqAccordion title={title} badgeText={badgeText} items={faqs} />
        </>
      )}
    </ResourcePageShell>
  );
}

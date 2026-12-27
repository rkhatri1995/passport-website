"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpenCheck,
  CalendarClock,
  SearchCheck,
  FileBadge2,
  ShieldCheck,
  FileSignature,
  Scale,
  ScrollText,
  PlaneTakeoff,
  CreditCard,
  ChevronDown,
  ArrowRight,
  Clock,
} from "lucide-react";

interface QuickSubItem {
  label: string;
  wizardKey: string;
}

interface QuickCardItem {
  id: string;
  title: string;
  shortDesc: string;
  imageSrc: string;
  imageAlt: string;
  status: "ACTIVE" | "COMING SOON";
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  hrefLabel?: string;
  items?: QuickSubItem[];
  comingSoonText?: string;
}

const QUICK_SERVICE_CARDS: QuickCardItem[] = [
  {
    id: "apply-passport",
    title: "Apply for Passport",
    shortDesc: "End-to-end form filling & slot support",
    imageSrc: "/images/quick-cards/apply-passport.jpg?v=2",
    imageAlt: "Republic of India Passport booklet with Indian flag",
    status: "ACTIVE",
    icon: BookOpenCheck,
    items: [
      { label: "Fresh", wizardKey: "fresh" },
      { label: "Tatkaal", wizardKey: "tatkaal" },
      { label: "Minor passports", wizardKey: "minor" },
      { label: "Corrections in passports", wizardKey: "renewal" },
      { label: "Lost or damaged passports", wizardKey: "lost_damaged" },
      { label: "NRI passports", wizardKey: "renewal" },
    ],
  },
  {
    id: "check-appointment",
    title: "Check Appointment Availability",
    shortDesc: "Live PSK & POPSK slot tracker",
    imageSrc: "/images/quick-cards/check-appointment.jpg?v=2",
    imageAlt: "Check Passport Appointment Availability portal guide",
    status: "COMING SOON",
    icon: CalendarClock,
    comingSoonText: "Coming soon.",
  },
  {
    id: "track-application",
    title: "Track Passport application",
    shortDesc: "ARN & file dispatch tracking desk",
    imageSrc: "/images/quick-cards/track-application.jpg?v=2",
    imageAlt: "Track Your Passport Application status stages",
    status: "COMING SOON",
    icon: SearchCheck,
    comingSoonText: "Coming soon",
  },
  {
    id: "apostilles",
    title: "Apostilles",
    shortDesc: "MEA Hague Apostille, Attestation & fees (EN / HI)",
    imageSrc: "/images/quick-cards/apostilles.jpg?v=2",
    imageAlt: "MEA Apostille Services for Personal, Educational & Commercial Documents",
    status: "ACTIVE",
    href: "/apostilles",
    hrefLabel: "Open Apostille Guidelines (EN / HI)",
    icon: FileBadge2,
  },
  {
    id: "pcc",
    title: "PCC",
    shortDesc: "MEA PCC guidelines, 17 ECR countries & checklist (EN / HI)",
    imageSrc: "/images/quick-cards/pcc.jpg?v=2",
    imageAlt: "Police Clearance Certificate (PCC) across India",
    status: "ACTIVE",
    href: "/pcc",
    hrefLabel: "Open PCC Guidelines (EN / HI)",
    icon: ShieldCheck,
  },
  {
    id: "annexures-affidavits",
    title: "Annexures & Affidavits",
    shortDesc: "Official declaration templates & drafts",
    imageSrc: "/images/quick-cards/annexures-affidavits.jpg?v=2",
    imageAlt: "Annexure Preparation Service for Passport & Visa applications",
    status: "COMING SOON",
    icon: FileSignature,
    comingSoonText: "Coming soon.",
  },
  {
    id: "passport-acts-rules",
    title: "Passport Acts & Rules",
    shortDesc: "MEA statutory guidelines & Gazette rules (EN / HI)",
    imageSrc: "/images/quick-cards/passport-acts-rules.jpg?v=2",
    imageAlt: "Passport Act, 1967 and MEA Statutory Rules",
    status: "ACTIVE",
    icon: Scale,
    href: "/passport-acts-and-rules",
    hrefLabel: "Open All 8 Acts & Rules",
  },
  {
    id: "vital-certificates",
    title: "Vital Certificates",
    shortDesc: "Municipal, revenue & citizen records",
    imageSrc: "/images/quick-cards/vital-certificates.jpg?v=2",
    imageAlt: "Vital Certificates & Documents Services — Marriage, Death, Birth, Ration & Voter ID",
    status: "ACTIVE",
    icon: ScrollText,
    items: [
      { label: "Birth certificate application", wizardKey: "gazette" },
      { label: "Death certificate application", wizardKey: "gazette" },
      { label: "Marriage certificate", wizardKey: "gazette" },
      { label: "Voter ID card", wizardKey: "pan_aadhaar" },
      { label: "Income, caste, domicile certificate", wizardKey: "gazette" },
      { label: "Jeevan Pramaan Patra (Life Certificate)", wizardKey: "gazette" },
      { label: "Ration card application", wizardKey: "gazette" },
    ],
  },
  {
    id: "visa-frro",
    title: "Visa Assistance & FRRO/Immigration Compliance",
    shortDesc: "Visa documentation & FRRO compliance support",
    imageSrc: "/images/quick-cards/visa-frro.jpg",
    imageAlt: "Visa Assistance Services for Tourist, Business, Student & Work Visas",
    status: "COMING SOON",
    icon: PlaneTakeoff,
    comingSoonText: "Coming soon.",
  },
  {
    id: "pan-aadhaar",
    title: "PAN & Aadhaar Card Services",
    shortDesc: "New issuance, lost reprint & demographic fixes",
    imageSrc: "/images/quick-cards/pan-aadhaar.jpg?v=2",
    imageAlt: "PAN Card & Aadhaar Card Application, Update & Correction Services",
    status: "ACTIVE",
    icon: CreditCard,
    items: [
      { label: "New PAN card", wizardKey: "pan_aadhaar" },
      { label: "Lost PAN card", wizardKey: "pan_aadhaar" },
      { label: "Correction in PAN card", wizardKey: "pan_aadhaar" },
      { label: "New Aadhaar card", wizardKey: "pan_aadhaar" },
      { label: "Lost Aadhaar card", wizardKey: "pan_aadhaar" },
      { label: "Correction in Aadhaar card", wizardKey: "pan_aadhaar" },
    ],
  },
];

interface HomepageQuickCardsGridProps {
  onSelectService: (serviceName: string) => void;
}

export default function HomepageQuickCardsGrid({
  onSelectService,
}: HomepageQuickCardsGridProps) {
  const [tappedId, setTappedId] = useState<string | null>(null);

  const handleToggle = (
    id: string,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    setTappedId((prev) => (prev === id ? null : id));
    e.currentTarget.blur();
  };

  return (
    <section
      aria-label="Quick Passport and Citizen Services Directory"
      className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-white border border-neutral-300 text-[11px] font-mono font-bold tracking-wider uppercase text-black mb-2">
            QUICK SERVICE ACCESS
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-[#0F172A] tracking-tight leading-tight">
            Explore Our Documentation &amp; Portal Hubs
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-neutral-600">
          Hover or tap any card to view included services.
        </p>
      </div>

      {/* 4 Columns x 3 Rows Expandable Hover Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
        {QUICK_SERVICE_CARDS.map((card, idx) => {
          const Icon = card.icon;
          const isExpanded = tappedId === card.id;
          const isActive = card.status === "ACTIVE";
          const isWideRow3 = idx >= 8;

          return (
            <div
              key={card.id}
              className={`group rounded-2xl bg-white border border-neutral-300 [@media(hover:hover)]:hover:border-black shadow-xs [@media(hover:hover)]:hover:shadow-xl transition-all duration-300 ease-out [@media(hover:hover)]:hover:-translate-y-1 overflow-hidden ${
                isWideRow3 ? "lg:col-span-2" : ""
              } ${isExpanded ? "border-black shadow-lg" : ""}`}
            >
              {/* Card Header Trigger (Image Banner + Title + Status) */}
              {card.href ? (
                <Link
                  href={card.href}
                  className="w-full text-left flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-inset"
                >
                  {/* Dedicated Artwork Banner */}
                  <div
                    className={`relative w-full overflow-hidden border-b border-neutral-200 ${
                      isWideRow3
                        ? "aspect-[3/2] lg:aspect-auto lg:h-[195px] bg-[#F1F5F9] flex items-center justify-center"
                        : "aspect-[3/2] bg-[#FAF7F2]"
                    }`}
                  >
                    <img
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      loading="lazy"
                      className={`transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105 ${
                        isWideRow3 && card.id === "visa-frro"
                          ? "w-full h-full object-cover lg:object-contain"
                          : "w-full h-full object-cover"
                      }`}
                    />
                  </div>

                  {/* Card Meta & Heading */}
                  <div className="w-full lg:min-h-[146px] p-4 sm:p-5 flex flex-col justify-between gap-2.5">
                    <div className="w-full flex items-center justify-between gap-2">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                          isActive
                            ? "bg-black text-white"
                            : "bg-[#FAF7F2] text-black border border-neutral-300 [@media(hover:hover)]:group-hover:bg-black [@media(hover:hover)]:group-hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                            isActive
                              ? "bg-emerald-100 text-emerald-900 border-emerald-200"
                              : "bg-amber-100 text-amber-900 border-amber-200"
                          }`}
                        >
                          {card.status}
                        </span>
                        <ArrowRight
                          className="w-4 h-4 text-neutral-600 transition-transform duration-300 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:text-black"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-black text-[#0F172A] leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {card.shortDesc}
                      </p>
                    </div>
                  </div>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={(e) => handleToggle(card.id, e)}
                  aria-expanded={isExpanded}
                  className="w-full text-left flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-inset"
                >
                  {/* Dedicated Artwork Banner */}
                  <div
                    className={`relative w-full overflow-hidden border-b border-neutral-200 ${
                      isWideRow3
                        ? "aspect-[3/2] lg:aspect-auto lg:h-[195px] bg-[#F1F5F9] flex items-center justify-center"
                        : "aspect-[3/2] bg-[#FAF7F2]"
                    }`}
                  >
                    <img
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      loading="lazy"
                      className={`transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105 ${
                        isWideRow3 && card.id === "visa-frro"
                          ? "w-full h-full object-cover lg:object-contain"
                          : "w-full h-full object-cover"
                      }`}
                    />
                  </div>

                  {/* Card Meta & Heading */}
                  <div className="w-full lg:min-h-[146px] p-4 sm:p-5 flex flex-col justify-between gap-2.5">
                    <div className="w-full flex items-center justify-between gap-2">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                          isActive
                            ? "bg-black text-white"
                            : "bg-[#FAF7F2] text-black border border-neutral-300 [@media(hover:hover)]:group-hover:bg-black [@media(hover:hover)]:group-hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                            isActive
                              ? "bg-emerald-100 text-emerald-900 border-emerald-200"
                              : "bg-amber-100 text-amber-900 border-amber-200"
                          }`}
                        >
                          {card.status}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-neutral-500 transition-transform duration-300 [@media(hover:hover)]:group-hover:rotate-180 [@media(hover:hover)]:group-hover:text-black ${
                            isExpanded ? "rotate-180 text-black" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-black text-[#0F172A] leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {card.shortDesc}
                      </p>
                    </div>
                  </div>
                </button>
              )}

              {/* Smooth Expandable Hover / Tap Drawer */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isExpanded
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-neutral-200 bg-[#FAF7F2]/80">
                    {card.href ? (
                      <Link
                        href={card.href}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold flex items-center justify-between gap-2 transition-colors"
                      >
                        <span>{card.hrefLabel || "Open Dedicated Page"}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    ) : card.items && card.items.length > 0 ? (
                      <ul
                        className={`gap-1.5 ${
                          isWideRow3
                            ? "grid grid-cols-1 sm:grid-cols-2"
                            : "flex flex-col"
                        }`}
                      >
                        {card.items.map((subItem) => (
                          <li key={subItem.label}>
                            <button
                              type="button"
                              onClick={() => onSelectService(subItem.wizardKey)}
                              className="w-full px-3 py-2 rounded-xl bg-white hover:bg-black hover:text-white border border-neutral-200 hover:border-black text-xs font-bold text-[#0F172A] flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
                            >
                              <span className="leading-snug">{subItem.label}</span>
                              <ArrowRight
                                className="w-3.5 h-3.5 shrink-0 opacity-75"
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="flex items-center gap-2 py-2 px-3 rounded-xl bg-white border border-amber-200 text-amber-950 text-xs font-bold">
                        <Clock
                          className="w-4 h-4 text-amber-700 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{card.comingSoonText || "Coming soon."}</span>
                      </div>
                    )}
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

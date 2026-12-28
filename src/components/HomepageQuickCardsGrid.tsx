"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import PortalReveal from "@/components/PortalReveal";
import {
  Search,
  X,
  BookOpenCheck,
  RefreshCw,
  Zap,
  Users,
  AlertTriangle,
  ShieldCheck,
  Scale,
  CalendarClock,
  CreditCard,
  Fingerprint,
  FileBadge2,
  FileSignature,
  ScrollText,
  FileCheck2,
  HeartHandshake,
  Baby,
  ArrowRight,
  ChevronDown,
  MessageCircle,
  HelpCircle,
} from "lucide-react";

interface HubServiceItem {
  id: string;
  title: string;
  desc: string;
  badge?: string;
  badgeTone?: "govt" | "active" | "soon";
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  wizardKey?: string;
  keywords: string;
}

interface HubCategory {
  id: string;
  title: string;
  subtitle: string;
  items: HubServiceItem[];
}

const HUB_CATEGORIES: HubCategory[] = [
  {
    id: "passport-services",
    title: "Passport Services",
    subtitle: "Fresh, renewal, Tatkaal priority, minor, lost replacement & PCC portals",
    items: [
      {
        id: "fresh-passport",
        title: "Fresh / New Passport",
        desc: "First-time adult & student applications with document pre-audit.",
        badge: "Govt Fee: ₹2,500",
        badgeTone: "govt",
        icon: BookOpenCheck,
        href: "/fresh-passport-india",
        keywords: "fresh new passport student 36 pages 60 pages apply",
      },
      {
        id: "renewal-reissue",
        title: "Passport Renewal & Re-issue",
        desc: "Expiring validity, full pages, or address & personal detail updates.",
        badge: "Govt Fee: ₹2,500",
        badgeTone: "govt",
        icon: RefreshCw,
        href: "/passport-renewal-india",
        keywords: "renewal reissue expire address name update pages",
      },
      {
        id: "tatkaal-passport",
        title: "Tatkaal Fast-Track Passport",
        desc: "Priority 3-of-13 document verification & urgent appointment slot.",
        badge: "Govt Fee: ₹5,000",
        badgeTone: "govt",
        icon: Zap,
        href: "/tatkaal-passport-assistance",
        keywords: "tatkaal urgent fast track 3 of 13 slot dispatch",
      },
      {
        id: "minor-passport",
        title: "Minor Passport (<18 Yrs)",
        desc: "5-year / till-18 minor booklet preparation & Annexure D consent.",
        badge: "Govt Fee: ₹1,750",
        badgeTone: "govt",
        icon: Users,
        wizardKey: "minor",
        keywords: "minor child baby annexure d consent passport",
      },
      {
        id: "lost-damaged",
        title: "Lost or Damaged Passport",
        desc: "Police FIR / DDR filing guidance & Annexure F replacement dossier.",
        badge: "Govt Fee: ₹5,000",
        badgeTone: "govt",
        icon: AlertTriangle,
        href: "/lost-damaged-passport-india",
        keywords: "lost stolen damaged fir ddr annexure f duplicate",
      },
      {
        id: "pcc-service",
        title: "Police Clearance Certificate (PCC)",
        desc: "MEA PCC guidelines, 17 ECR countries & employment clearance (EN / HI).",
        badge: "Govt Fee: ₹750",
        badgeTone: "govt",
        icon: ShieldCheck,
        href: "/pcc",
        keywords: "pcc police clearance certificate work visa immigration",
      },
      {
        id: "passport-acts-rules",
        title: "Passport Acts & Rules",
        desc: "MEA statutory guidelines & Passports Act 1967 / Rules 1980 (EN / HI).",
        badge: "ACTIVE",
        badgeTone: "active",
        icon: Scale,
        href: "/passport-acts-and-rules",
        keywords: "acts rules gazette 1967 1980 mea statutory guide",
      },
      {
        id: "check-appointment",
        title: "Check Appointment Availability",
        desc: "Live PSK & POPSK slot availability tracker.",
        badge: "COMING SOON",
        badgeTone: "soon",
        icon: CalendarClock,
        href: "/book-call",
        keywords: "appointment availability slot psk popsk schedule",
      },
    ],
  },
  {
    id: "aadhaar-pan-services",
    title: "Aadhaar & PAN Services",
    subtitle: "New issuance, lost card retrieval & demographic correction support",
    items: [
      {
        id: "new-pan-card",
        title: "New PAN Card (Form 49A)",
        desc: "First-time PAN allotment filing with Aadhaar-matched credentials.",
        badge: "ACTIVE",
        badgeTone: "active",
        icon: CreditCard,
        wizardKey: "pan_aadhaar",
        keywords: "new pan card form 49a nsdl uti allotment",
      },
      {
        id: "lost-pan-reprint",
        title: "Lost / Reprint PAN Card",
        desc: "Duplicate PVC PAN reprint & instant e-PAN recovery guidance.",
        badge: "ACTIVE",
        badgeTone: "active",
        icon: CreditCard,
        wizardKey: "pan_aadhaar",
        keywords: "lost pan reprint duplicate e-pan recovery",
      },
      {
        id: "pan-correction",
        title: "PAN Name & DOB Correction",
        desc: "Fix spelling, father name, or date-of-birth mismatches for passport.",
        badge: "ACTIVE",
        badgeTone: "active",
        icon: CreditCard,
        wizardKey: "pan_aadhaar",
        keywords: "pan correction name dob father mismatch update",
      },
      {
        id: "aadhaar-new-reprint",
        title: "New Aadhaar & PVC Reprint",
        desc: "Enrolment guidance, EID retrieval & PVC card order steps.",
        badge: "ACTIVE",
        badgeTone: "active",
        icon: Fingerprint,
        wizardKey: "pan_aadhaar",
        keywords: "new aadhaar pvc reprint eid uid uidai",
      },
      {
        id: "aadhaar-hof-update",
        title: "Aadhaar Address via HOF & Updates",
        desc: "Head-of-Family address update, DOB & demographic sync checks.",
        badge: "ACTIVE",
        badgeTone: "active",
        icon: Fingerprint,
        wizardKey: "pan_aadhaar",
        keywords: "aadhaar address hof head of family demographic correction update",
      },
    ],
  },
  {
    id: "other-services",
    title: "Other Services",
    subtitle: "MEA Apostille, Annexures, Vital CRS Certificates & Sonipat local documentation",
    items: [
      {
        id: "apostilles-hub",
        title: "MEA Apostille Services",
        desc: "Hague Apostille & attestation for degree, birth & marriage docs (EN / HI).",
        badge: "ACTIVE",
        badgeTone: "active",
        icon: FileBadge2,
        href: "/apostilles",
        keywords: "apostille mea hague attestation degree marriage certificate",
      },
      {
        id: "annexures-guide",
        title: "Annexures & Affidavits (C to J)",
        desc: "Official MEA declaration templates, formats & Annexure J spouse form.",
        badge: "ACTIVE",
        badgeTone: "active",
        icon: FileSignature,
        href: "/passport-annexures",
        keywords: "annexure c d e f g h j affidavit declaration spouse",
      },
      {
        id: "vital-certificates",
        title: "Vital Certificates (CRS)",
        desc: "Birth, Death, Caste, Income, Domicile & Life Certificate guidance.",
        badge: "ACTIVE",
        badgeTone: "active",
        icon: ScrollText,
        wizardKey: "gazette",
        keywords: "birth death caste income domicile ration jeevan pramaan crs vital",
      },
      {
        id: "sonipat-marriage",
        title: "Marriage Certificate (Sonipat)",
        desc: "Haryana marriage registration & passport spouse-name endorsement.",
        badge: "SONIPAT DESK",
        badgeTone: "active",
        icon: HeartHandshake,
        href: "/sonipat/marriage-certificate",
        keywords: "marriage certificate sonipat spouse registration haryana",
      },
      {
        id: "sonipat-baal-aadhaar",
        title: "Newborn Baby Aadhaar Card (Sonipat)",
        desc: "Under-5 Baal Aadhaar enrolment rules without child biometrics.",
        badge: "SONIPAT DESK",
        badgeTone: "active",
        icon: Baby,
        href: "/sonipat/newborn-baby-aadhaar-card",
        keywords: "newborn baby baal aadhaar child under 5 sonipat birth",
      },
      {
        id: "checklist-rule",
        title: "Document Checklist & 3-of-13 Rule",
        desc: "Complete identity, DOB, address & ECNR verification checklist.",
        badge: "GUIDE",
        badgeTone: "active",
        icon: FileCheck2,
        href: "/passport-document-checklist",
        keywords: "checklist documents proof dob address ecnr 3 of 13 rule",
      },
    ],
  },
];

const STICKY_QUICK_FAQS = [
  {
    id: "private-consultancy",
    q: "Is this an official Government or MEA portal?",
    a: "No. The Passports Experts is an independent private consultancy (since 2011). Citizens can also file directly without assistance on passportindia.gov.in.",
  },
  {
    id: "tatkaal-3-13",
    q: "What is the Tatkaal 3-of-13 document rule?",
    a: "Tatkaal applicants must carry any 3 listed valid IDs/documents (such as Aadhaar, PAN, Voter ID, Driving Licence, or Bank Passbook) from MEA's 13-document schedule.",
  },
  {
    id: "govt-vs-consultancy-fees",
    q: "How do government fees differ from consultancy fees?",
    a: "Official Passport Seva fees (e.g., ₹2,500 Normal / ₹5,000 Tatkaal for 36-page adult booklets under G.S.R. 516(E) w.e.f. 1 July 2026) are paid directly to MEA, separate from optional private assistance.",
  },
  {
    id: "psk-visit",
    q: "Do I still need to visit the PSK or POPSK?",
    a: "Yes. Document pre-audit and online form preparation happen online or at our desk, while biometrics and live photo capture always require your personal PSK/POPSK visit.",
  },
];

const WHATSAPP_CHANNEL_HREF =
  "https://wa.me/917082942901?text=Hi%2C%20please%20add%20me%20to%20your%20WhatsApp%20Channel%20for%20govt%20policy%20and%20passport%20updates.";

interface HomepageQuickCardsGridProps {
  onSelectService: (serviceName: string) => void;
}

export default function HomepageQuickCardsGrid({
  onSelectService,
}: HomepageQuickCardsGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>(STICKY_QUICK_FAQS[0].id);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return HUB_CATEGORIES;
    return HUB_CATEGORIES.map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.desc.toLowerCase().includes(normalizedQuery) ||
          item.keywords.toLowerCase().includes(normalizedQuery) ||
          category.title.toLowerCase().includes(normalizedQuery)
      ),
    })).filter((category) => category.items.length > 0);
  }, [normalizedQuery]);

  const totalMatches = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories]
  );

  const getBadgeStyle = (tone?: HubServiceItem["badgeTone"]) => {
    if (tone === "soon") {
      return "bg-[#FDB913]/20 text-[#333333] border-[#FDB913]/50";
    }
    if (tone === "govt") {
      return "bg-[#F5F6F8] text-[#0B3A75] border-[#E2E8F0]";
    }
    return "bg-[#F5F6F8] text-[#0B3A75] border-[#E2E8F0]";
  };

  return (
    <section
      id="services"
      aria-label="Quick Passport and Citizen Services Directory"
      className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      {/* Section Title Header */}
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#F5F6F8] border border-[#E2E8F0] text-[11px] font-mono font-bold tracking-wider uppercase text-[#0B3A75] mb-2">
            QUICK SERVICE ACCESS
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-[#0B3A75] tracking-tight leading-tight">
            Explore Our Documentation &amp; Portal Hubs
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#555555]">
          Filter across Passport, Aadhaar/PAN, and Citizen services below.
        </p>
      </div>

      {/* 70 / 30 Two-Column Hub Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column (70%): Normal page scroll, Single Search + 3 Stacked Categories */}
        <div className="lg:col-span-8 space-y-6">
          {/* Single Clean Category Filter Search */}
          <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-3 sm:p-4">
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#555555] absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                inputMode="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Passport, Aadhaar, PAN, Apostille..."
                aria-label="Filter Passport, Aadhaar, PAN, and Apostille services"
                className="w-full min-h-[44px] pl-10 pr-10 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#0B3A75] focus:ring-2 focus:ring-[#0B3A75]/15 text-sm text-[#333333] placeholder:text-[#555555]/80 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2.5 p-1.5 rounded-lg text-[#555555] hover:text-[#0B3A75] hover:bg-[#F5F6F8] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
            {normalizedQuery && (
              <p className="text-[11px] font-medium text-[#555555] mt-2 pl-1">
                Showing <strong className="text-[#0B3A75]">{totalMatches}</strong>{" "}
                matching service{totalMatches === 1 ? "" : "s"} for &ldquo;{searchQuery.trim()}&rdquo;
              </p>
            )}
          </div>

          {/* 3 Stacked Category Sections */}
          {filteredCategories.length > 0 ? (
            <div className="space-y-6">
              {filteredCategories.map((category, catIdx) => (
                <PortalReveal key={category.id} delayMs={catIdx * 45}>
                  <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-4 sm:p-5 shadow-xs space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#E2E8F0]">
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0B3A75]">
                        {category.title}
                      </h3>
                      <span className="text-xs text-[#555555]">{category.subtitle}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {category.items.map((item) => {
                        const Icon = item.icon;
                        const cardContent = (
                          <>
                            <div className="w-9 h-9 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] group-hover:bg-[#0B3A75] group-hover:text-white group-hover:border-[#0B3A75] text-[#0B3A75] flex items-center justify-center shrink-0 transition-colors">
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-sm font-bold text-[#0B3A75] leading-snug group-hover:underline">
                                  {item.title}
                                </span>
                                <ArrowRight
                                  className="w-3.5 h-3.5 text-[#555555] group-hover:text-[#0B3A75] group-hover:translate-x-0.5 shrink-0 mt-1 transition-transform"
                                  aria-hidden="true"
                                />
                              </div>

                              <p className="text-xs text-[#555555] leading-snug mt-1">
                                {item.desc}
                              </p>

                              {item.badge && (
                                <div className="mt-2">
                                  <span
                                    className={`inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(
                                      item.badgeTone
                                    )}`}
                                  >
                                    {item.badge}
                                  </span>
                                </div>
                              )}
                            </div>
                          </>
                        );

                        const sharedCardClass =
                          "group h-full min-h-[96px] p-3.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F5F6F8]/70 border border-[#E2E8F0] hover:border-[#0B3A75] transition-all flex items-start gap-3 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A75]";

                        return item.href ? (
                          <Link key={item.id} href={item.href} className={sharedCardClass}>
                            {cardContent}
                          </Link>
                        ) : (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onSelectService(item.wizardKey || "fresh")}
                            className={sharedCardClass}
                          >
                            {cardContent}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </PortalReveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-6 text-center space-y-3">
              <p className="text-sm font-bold text-[#0B3A75]">
                No matching services found for &ldquo;{searchQuery.trim()}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs font-bold cursor-pointer transition-colors"
              >
                Reset Search Filter
              </button>
            </div>
          )}
        </div>

        {/* Right Column (30%): Sticky Utility Rail */}
        <aside
          aria-label="Policy Updates and Quick FAQs"
          className="lg:col-span-4 lg:sticky lg:top-[124px] self-start space-y-4"
        >
          {/* Card 1: WhatsApp Channel */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-5 shadow-xs space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] text-[#0B3A75] flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-[#0B3A75] leading-snug">
                  Stay Updated on Govt. Policy Changes
                </h3>
                <p className="text-xs text-[#555555] leading-relaxed">
                  Get instant alerts on MEA passport circulars, Tatkaal rules, and PSK slot openings.
                </p>
              </div>
            </div>

            <a
              href={WHATSAPP_CHANNEL_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-[#FFFFFF] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Join WhatsApp Channel</span>
            </a>
          </div>

          {/* Card 2: Quick FAQs */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                <h3 className="text-base font-extrabold text-[#0B3A75]">Quick FAQs</h3>
              </div>
              <Link
                href="/faqs"
                className="text-xs font-bold text-[#0B3A75] hover:underline shrink-0"
              >
                All FAQs →
              </Link>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {STICKY_QUICK_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-2.5 first:pt-1 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full flex items-start justify-between gap-2 text-left cursor-pointer group focus:outline-none"
                    >
                      <span className="text-xs sm:text-[13px] font-bold text-[#0B3A75] group-hover:underline leading-snug">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#555555] shrink-0 mt-0.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0B3A75]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr] opacity-100 mt-1.5" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-xs text-[#555555] leading-relaxed">{faq.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

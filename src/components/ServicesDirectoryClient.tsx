"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import SitePageShell from "@/components/SitePageShell";
import Footer from "@/components/Footer";
import ApplyServiceModal, {
  type ApplyModalService,
} from "@/components/ApplyServiceModal";
import { BUSINESS_CONFIG, GOOGLE_WRITE_REVIEW_URL } from "@/lib/businessConfig";
import { PASSPORT_SERVICES } from "@/lib/passportServices";
import panServicesRaw from "@/data/panServices.json";
import { APOSTILLE_SERVICES } from "@/lib/apostilleServices";
import { VISA_SERVICES } from "@/lib/visaServices";
import { VOTER_SERVICES } from "@/lib/voterServices";
import { GAZETTE_SERVICES } from "@/lib/gazetteServices";
import { MSME_SERVICES } from "@/lib/msmeServices";
import { LOC_SERVICES } from "@/lib/locServices";
import type { PassportServiceEntry } from "@/lib/passportServices";
import type { ServiceCategoryKey } from "@/data/applyModalConfig";
import {
  Search,
  X,
  Star,
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  Calendar,
  ArrowUpRight,
  ChevronDown,
  Info,
  CheckCircle2,
} from "lucide-react";

type ConcreteCategoryKey = Exclude<ServiceCategoryKey, "popular">;

interface UnifiedServiceItem extends PassportServiceEntry {
  categoryKey: ConcreteCategoryKey;
  categoryLabel: string;
}

const PAN_SERVICES = panServicesRaw as PassportServiceEntry[];

const CATEGORY_META: Array<{
  key: ServiceCategoryKey;
  tabLabel: string;
  badgeLabel: string;
  count: number;
}> = [
  { key: "popular", tabLabel: "Popular", badgeLabel: "Popular", count: 16 },
  {
    key: "passport",
    tabLabel: "Passport",
    badgeLabel: "Passport",
    count: PASSPORT_SERVICES.length,
  },
  {
    key: "pan",
    tabLabel: "PAN Card",
    badgeLabel: "PAN Card",
    count: PAN_SERVICES.length,
  },
  {
    key: "apostille",
    tabLabel: "Apostille",
    badgeLabel: "Apostille",
    count: APOSTILLE_SERVICES.length,
  },
  {
    key: "visa",
    tabLabel: "Visa",
    badgeLabel: "Visa & FRRO",
    count: VISA_SERVICES.length,
  },
  {
    key: "voter",
    tabLabel: "Voter ID",
    badgeLabel: "Voter ID",
    count: VOTER_SERVICES.length,
  },
  {
    key: "gazette",
    tabLabel: "Gazette",
    badgeLabel: "Gazette",
    count: GAZETTE_SERVICES.length,
  },
  {
    key: "msme",
    tabLabel: "MSME",
    badgeLabel: "MSME",
    count: MSME_SERVICES.length,
  },
  {
    key: "loc",
    tabLabel: "LOC",
    badgeLabel: "LOC Legal",
    count: LOC_SERVICES.length,
  },
];

const VALID_CATEGORY_KEYS = new Set<ServiceCategoryKey>(
  CATEGORY_META.map((c) => c.key)
);

function tagServices(
  list: PassportServiceEntry[],
  categoryKey: ConcreteCategoryKey,
  categoryLabel: string
): UnifiedServiceItem[] {
  return list.map((s) => ({ ...s, categoryKey, categoryLabel }));
}

const ALL_UNIFIED_SERVICES: UnifiedServiceItem[] = [
  ...tagServices(PASSPORT_SERVICES, "passport", "Passport"),
  ...tagServices(PAN_SERVICES, "pan", "PAN Card"),
  ...tagServices(APOSTILLE_SERVICES, "apostille", "Apostille"),
  ...tagServices(VISA_SERVICES, "visa", "Visa & FRRO"),
  ...tagServices(VOTER_SERVICES, "voter", "Voter ID"),
  ...tagServices(GAZETTE_SERVICES, "gazette", "Gazette"),
  ...tagServices(MSME_SERVICES, "msme", "MSME"),
  ...tagServices(LOC_SERVICES, "loc", "LOC Legal"),
];

const SERVICES_BY_CAT: Record<ConcreteCategoryKey, UnifiedServiceItem[]> = {
  passport: tagServices(PASSPORT_SERVICES, "passport", "Passport"),
  pan: tagServices(PAN_SERVICES, "pan", "PAN Card"),
  apostille: tagServices(APOSTILLE_SERVICES, "apostille", "Apostille"),
  visa: tagServices(VISA_SERVICES, "visa", "Visa & FRRO"),
  voter: tagServices(VOTER_SERVICES, "voter", "Voter ID"),
  gazette: tagServices(GAZETTE_SERVICES, "gazette", "Gazette"),
  msme: tagServices(MSME_SERVICES, "msme", "MSME"),
  loc: tagServices(LOC_SERVICES, "loc", "LOC Legal"),
};

const POPULAR_SPECS: Array<{
  categoryKey: ConcreteCategoryKey;
  sno?: number;
  slug?: string;
}> = [
  { categoryKey: "passport", sno: 1 },
  { categoryKey: "passport", sno: 3 },
  { categoryKey: "passport", sno: 5 },
  { categoryKey: "passport", sno: 10 },
  { categoryKey: "pan", slug: "/new-pan-card" },
  { categoryKey: "pan", slug: "/pan-card-correction" },
  { categoryKey: "apostille", slug: "/apostille-services-india" },
  { categoryKey: "apostille", slug: "/mea-apostille-educational-documents" },
  { categoryKey: "visa", slug: "/uae-dubai-tourist-visa" },
  { categoryKey: "visa", slug: "/usa-tourist-visa-b1-b2" },
  { categoryKey: "visa", slug: "/oci-card-new-application" },
  { categoryKey: "voter", slug: "/voter-id-new-application" },
  { categoryKey: "voter", slug: "/voter-id-correction" },
  { categoryKey: "gazette", slug: "/gazette-name-change-adult-major" },
  { categoryKey: "msme", slug: "/msme-udyam-registration" },
  { categoryKey: "loc", slug: "/loc-removal-withdrawal-assistance" },
];

const POPULAR_SERVICES: UnifiedServiceItem[] = POPULAR_SPECS.map((spec) => {
  const bucket = SERVICES_BY_CAT[spec.categoryKey];
  if (spec.sno !== undefined) {
    return bucket.find((s) => s.sno === spec.sno);
  }
  return bucket.find((s) => s.slug === spec.slug);
}).filter((s): s is UnifiedServiceItem => s !== undefined);

const PAGE_SIZE = 12;

export default function ServicesDirectoryClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const directoryBarRef = useRef<HTMLDivElement | null>(null);
  const didInitialScrollRef = useRef(false);

  const paramCat = searchParams.get("category") as ServiceCategoryKey | null;
  const initialCat: ServiceCategoryKey =
    paramCat && VALID_CATEGORY_KEYS.has(paramCat) ? paramCat : "popular";

  const [activeCategory, setActiveCategory] =
    useState<ServiceCategoryKey>(initialCat);
  const [activeSubCategory, setActiveSubCategory] = useState<string>("ALL");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [modalService, setModalService] = useState<ApplyModalService | null>(
    null
  );

  // Sync tab when URL ?category= changes (e.g., arriving from Homepage sliders)
  useEffect(() => {
    const raw = searchParams.get("category") as ServiceCategoryKey | null;
    if (raw && VALID_CATEGORY_KEYS.has(raw)) {
      setActiveCategory(raw);
      setActiveSubCategory("ALL");
      setVisibleCount(PAGE_SIZE);
      if (!didInitialScrollRef.current && directoryBarRef.current) {
        didInitialScrollRef.current = true;
        window.setTimeout(() => {
          directoryBarRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 120);
      }
    } else if (!raw) {
      setActiveCategory("popular");
    }
  }, [searchParams]);

  const handleSelectCategory = (key: ServiceCategoryKey) => {
    setActiveCategory(key);
    setActiveSubCategory("ALL");
    setVisibleCount(PAGE_SIZE);
    const nextUrl = key === "popular" ? "/services" : `/services?category=${key}`;
    router.replace(nextUrl, { scroll: false });
  };

  const normalizedQuery = query.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  // Sub-categories for the currently selected non-popular tab
  const subCategories = useMemo(() => {
    if (activeCategory === "popular") return [];
    const seen = new Set<string>();
    for (const s of SERVICES_BY_CAT[activeCategory]) {
      if (s.subCategory) seen.add(s.subCategory);
    }
    return Array.from(seen);
  }, [activeCategory]);

  // Filtered list: Global search overrides active tab so all 179 services match instantly
  const matchedServices = useMemo(() => {
    if (isSearching) {
      return ALL_UNIFIED_SERVICES.filter(
        (s) =>
          String(s.sno) === normalizedQuery ||
          s.name.toLowerCase().includes(normalizedQuery) ||
          s.shortDescription.toLowerCase().includes(normalizedQuery) ||
          s.categoryLabel.toLowerCase().includes(normalizedQuery) ||
          s.subCategory.toLowerCase().includes(normalizedQuery) ||
          (s.seo?.keywords ?? "").toLowerCase().includes(normalizedQuery) ||
          (s.seo?.hindiKeywords ?? "").toLowerCase().includes(normalizedQuery)
      );
    }

    if (activeCategory === "popular") {
      return POPULAR_SERVICES;
    }

    const bucket = SERVICES_BY_CAT[activeCategory];
    if (activeSubCategory === "ALL") return bucket;
    return bucket.filter((s) => s.subCategory === activeSubCategory);
  }, [isSearching, normalizedQuery, activeCategory, activeSubCategory]);

  const displayedServices = useMemo(() => {
    if (activeCategory === "popular" && !isSearching) {
      return matchedServices; // Show all 16 on Popular tab
    }
    return matchedServices.slice(0, visibleCount);
  }, [matchedServices, activeCategory, isSearching, visibleCount]);

  const remainingCount = Math.max(
    0,
    matchedServices.length - displayedServices.length
  );

  const openApplyModal = (service: UnifiedServiceItem) => {
    setModalService({
      name: service.name,
      slug: service.slug,
      categoryKey: service.categoryKey,
      categoryLabel: service.categoryLabel,
      govtFeeShort: service.govtFeeShort,
      hideGovtFee: service.hideGovtFee,
      serviceCharge: service.serviceCharge,
    });
  };

  return (
    <SitePageShell
      shellClassName="home-uidai"
      whatsappContext="Hello The Passports Experts, I need help choosing the right Passport, Legal, or Government service."
    >
      {(actions) => (
        <>
          <main className="home-uidai flex-1 bg-[#FFFFFF] text-[#333333] pb-16">
            {/* A) Compact Hero + 3-Step "How It Works" Strip */}
            <section className="hero-mesh-bg w-full overflow-x-clip py-8 sm:py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="space-y-3 max-w-4xl">
                  <nav
                    aria-label="Breadcrumb"
                    className="text-xs font-semibold text-[#555555]"
                  >
                    <Link href="/" className="hover:text-[#0B3A75] hover:underline">
                      Home
                    </Link>{" "}
                    / <span className="text-[#0B3A75] font-bold">Services</span>
                  </nav>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={GOOGLE_WRITE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Leave a Google Review"
                      aria-label="Write a Google Review for The Passports Experts"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[11px] font-bold text-[#0B3A75] cursor-pointer hover:opacity-85 transition-opacity"
                    >
                      <Star
                        className="w-3.5 h-3.5 fill-[#FDB913] text-[#FDB913]"
                        aria-hidden="true"
                      />
                      <span>{BUSINESS_CONFIG.ratingBadgeShort}</span>
                    </a>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#D4AF37]/60 text-[11px] font-bold uppercase tracking-wider text-[#0B3A75]">
                      <ShieldCheck
                        className="w-3.5 h-3.5 text-[#0B3A75]"
                        aria-hidden="true"
                      />
                      <span>Pay After Work</span>
                    </span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[11px] font-bold text-[#475569]">
                      179 All-India Services · 8 Categories
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0B3A75] tracking-tight leading-tight">
                    All India Passport, Legal &amp; Government Services
                  </h1>
                  <p className="text-xs sm:text-sm text-[#555555] leading-relaxed max-w-2xl">
                    Browse all 179 documentation &amp; filing services in one place. Transparent separated fees, instant WhatsApp pre-check, and pan-India assistance.
                  </p>
                </div>

                {/* Slim 3-Step Horizontal Strip */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      step: "1",
                      title: "Choose Service",
                      desc: "Pick from 179 services or search in English/Hinglish",
                    },
                    {
                      step: "2",
                      title: "Free Pre-Check",
                      desc: "Share basic details on WhatsApp/Call for document check",
                    },
                    {
                      step: "3",
                      title: "File & Pay After Work",
                      desc: "Official govt fees paid on govt portals; our charge only after work",
                    },
                  ].map((s) => (
                    <div
                      key={s.step}
                      className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] p-3.5 flex items-start gap-3"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#0B3A75] text-[#F5D061] text-xs font-extrabold flex items-center justify-center shrink-0">
                        {s.step}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-extrabold text-[#0B3A75]">
                          {s.title}
                        </div>
                        <p className="text-[11px] sm:text-xs text-[#555555] leading-snug mt-0.5">
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* B) Sticky Global Search + Category Tab Bar */}
            <div
              ref={directoryBarRef}
              className="sticky top-[92px] lg:top-[110px] z-30 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-xs scroll-mt-[114px]"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-3">
                {/* Global Search */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <div className="relative flex-1">
                    <Search
                      className="w-4 h-4 text-[#555555] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      placeholder="Search all 179 services (e.g. Tatkaal, PAN, UAE Visa, Gazette, Udyam, LOC, Hindi keyword)..."
                      aria-label="Search all 179 services"
                      className="w-full min-h-[44px] pl-10 pr-24 rounded-xl bg-[#F5F6F8] border border-[#CBD5E1] focus:bg-[#FFFFFF] focus:border-[#0B3A75] text-xs sm:text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#0B3A75] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <X className="w-3 h-3" aria-hidden="true" />
                        <span>Clear Search</span>
                      </button>
                    )}
                  </div>
                  <div className="text-xs font-semibold text-[#555555] whitespace-nowrap px-1">
                    {isSearching ? (
                      <span>
                        <strong className="text-[#0B3A75]">
                          {matchedServices.length}
                        </strong>{" "}
                        match{matchedServices.length === 1 ? "" : "es"} across all
                        categories
                      </span>
                    ) : (
                      <span>
                        Showing{" "}
                        <strong className="text-[#0B3A75]">
                          {matchedServices.length}
                        </strong>{" "}
                        services
                      </span>
                    )}
                  </div>
                </div>

                {/* Horizontal Scrollable Category Tabs */}
                <div
                  role="tablist"
                  aria-label="Service categories"
                  className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {CATEGORY_META.map((tab) => {
                    const isActive = !isSearching && activeCategory === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          if (isSearching) setQuery("");
                          handleSelectCategory(tab.key);
                        }}
                        className={`shrink-0 min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                          isActive
                            ? "bg-[#0B3A75] text-white border-[#0B3A75]"
                            : "bg-[#FFFFFF] text-[#0B3A75] border-[#E2E8F0] hover:border-[#0B3A75]"
                        }`}
                      >
                        <span>{tab.tabLabel}</span>
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                            isActive
                              ? "bg-white/20 text-white"
                              : "bg-[#F1F5F9] text-[#475569]"
                          }`}
                        >
                          {tab.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* C) Sub-Category Filter Pills + Unified Service Card Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
              {/* Sub-category Pills (only inside non-Popular category tabs when not searching) */}
              {!isSearching &&
                activeCategory !== "popular" &&
                subCategories.length > 0 && (
                  <div
                    className="flex flex-wrap gap-2"
                    role="tablist"
                    aria-label="Filter by sub-category"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeSubCategory === "ALL"}
                      onClick={() => {
                        setActiveSubCategory("ALL");
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className={`min-h-[32px] px-3 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                        activeSubCategory === "ALL"
                          ? "bg-[#FAF7F2] text-[#0B3A75] border-[#D4AF37]"
                          : "bg-[#FFFFFF] text-[#555555] border-[#E2E8F0] hover:border-[#0B3A75]"
                      }`}
                    >
                      All Sub-Categories ({SERVICES_BY_CAT[activeCategory].length})
                    </button>
                    {subCategories.map((sub) => {
                      const isActive = activeSubCategory === sub;
                      return (
                        <button
                          key={sub}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => {
                            setActiveSubCategory(sub);
                            setVisibleCount(PAGE_SIZE);
                          }}
                          className={`min-h-[32px] px-3 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                            isActive
                              ? "bg-[#FAF7F2] text-[#0B3A75] border-[#D4AF37]"
                              : "bg-[#FFFFFF] text-[#555555] border-[#E2E8F0] hover:border-[#0B3A75]"
                          }`}
                        >
                          {sub}
                        </button>
                      );
                    })}
                  </div>
                )}

              {/* Search Active Notice */}
              {isSearching && (
                <div className="rounded-xl bg-[#FAF7F2] border border-[#D4AF37]/60 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#333333]">
                  <span>
                    Showing search results across <strong>all 8 categories</strong>{" "}
                    for &ldquo;{query.trim()}&rdquo;
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="font-bold text-[#0B3A75] underline cursor-pointer"
                  >
                    Clear Search
                  </button>
                </div>
              )}

              {/* Cards Grid */}
              {displayedServices.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                    {displayedServices.map((service) => {
                      const showCategoryPill =
                        isSearching || activeCategory === "popular";
                      return (
                        <article
                          key={`${service.categoryKey}-${service.slug}`}
                          className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75] p-4 flex flex-col justify-between gap-3.5 transition-all shadow-xs"
                        >
                          {/* Top Meta Row (zero nested <a>) */}
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {showCategoryPill && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#0B3A75] text-white text-[10px] font-bold">
                                    {service.categoryLabel}
                                  </span>
                                )}
                                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F1F5F9] border border-[#CBD5E1] text-[10px] font-mono font-bold text-[#0B3A75]">
                                  #{service.sno}
                                </span>
                              </div>
                              <Link
                                href={service.slug}
                                className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#0B3A75] hover:underline whitespace-nowrap"
                              >
                                <span>Docs &amp; FAQs</span>
                                <ArrowUpRight
                                  className="w-3 h-3 shrink-0"
                                  aria-hidden="true"
                                />
                              </Link>
                            </div>

                            {/* Crawl-able Title Link */}
                            <h2 className="text-sm sm:text-[15px] font-extrabold text-[#0B3A75] leading-snug">
                              <Link
                                href={service.slug}
                                className="hover:underline"
                              >
                                {service.name}
                              </Link>
                            </h2>

                            <p className="text-xs text-[#555555] leading-relaxed line-clamp-2">
                              {service.shortDescription}
                            </p>
                          </div>

                          {/* Fee Strip + 2-Button CTA Row */}
                          <div className="mt-auto space-y-3 pt-2.5 border-t border-[#E2E8F0]">
                            {service.hideGovtFee || !service.govtFeeShort ? (
                              <div className="flex items-center">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#D4AF37]/60 text-[11px] font-extrabold text-[#0B3A75]">
                                  Service Charge: {service.serviceCharge}
                                </span>
                              </div>
                            ) : (
                              <div className="space-y-1.5">
                                <div className="rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] px-3 py-1.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                                  <span className="text-[11px] font-extrabold text-[#0F172A]">
                                    Govt Fee: {service.govtFeeShort}
                                  </span>
                                  {service.govtFeeLink && (
                                    <a
                                      href={service.govtFeeLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#0B3A75] underline hover:text-[#082B57] whitespace-nowrap"
                                    >
                                      <span>
                                        {service.govtFeeLinkLabel || "Official Portal"}
                                      </span>
                                      <ExternalLink
                                        className="w-2.5 h-2.5 shrink-0"
                                        aria-hidden="true"
                                      />
                                    </a>
                                  )}
                                </div>
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#D4AF37]/60 text-[11px] font-extrabold text-[#0B3A75]">
                                  Service Charge: {service.serviceCharge}
                                </span>
                              </div>
                            )}

                            {/* Equal 2-Button CTA Row */}
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => openApplyModal(service)}
                                className="min-h-[40px] px-3 py-2 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-[#F5D061] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                              >
                                <CheckCircle2
                                  className="w-3.5 h-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>Apply Now</span>
                              </button>
                              <Link
                                href={`/book-call?service=${encodeURIComponent(
                                  service.name
                                )}`}
                                className="min-h-[40px] px-3 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F5F6F8] border border-[#0B3A75] text-[#0B3A75] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                              >
                                <Calendar
                                  className="w-3.5 h-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>Book a Call</span>
                              </Link>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* Load More Button */}
                  {remainingCount > 0 && (
                    <div className="pt-2 text-center">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                        className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F5F6F8] border border-[#0B3A75] text-[#0B3A75] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer transition-colors"
                      >
                        <span>
                          Load More Services ({remainingCount} remaining)
                        </span>
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-8 text-center space-y-3">
                  <p className="text-sm font-bold text-[#0B3A75]">
                    No services matched &ldquo;{query.trim()}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setActiveSubCategory("ALL");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs font-bold cursor-pointer"
                  >
                    Clear Search &amp; View Services
                  </button>
                </div>
              )}

              {/* Compliance Disclaimer Strip */}
              <div className="rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] p-3.5 flex items-start gap-2.5 text-xs text-[#475569] leading-relaxed">
                <Info
                  className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  <strong className="text-[#0B3A75]">Private Consultancy:</strong>{" "}
                  {BUSINESS_CONFIG.brandName} is an independent consultancy — not affiliated with Passport Seva, MEA, ECI, UIDAI, Income Tax/PAN, Ministry of MSME, MHA, Bureau of Immigration, VFS Global, or any Embassy. Official statutory fees are paid directly on official government portals.
                </p>
              </div>

              {/* E) Bottom "Not Sure Which Service You Need?" Conversion Strip */}
              <div className="rounded-3xl bg-[#0B3A75] border border-[#D4AF37] p-6 sm:p-8 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-md">
                <div className="space-y-1.5 max-w-2xl">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F5D061]/15 border border-[#D4AF37]/60 text-[#F5D061] text-[10px] font-mono font-bold uppercase tracking-wider">
                    Free 2-Minute Guidance · Open 24/7
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                    Not Sure Which Service You Need?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
                    Confused between Re-issue, Correction, Gazette, or Apostille? Send your document details on WhatsApp for a free 2-minute check.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={`https://wa.me/${BUSINESS_CONFIG.phoneDigits}?text=${encodeURIComponent(
                      "Hello The Passports Experts, I am not sure which service I need. Please help me check my documents."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F5D061] hover:bg-[#e5c051] text-[#071122] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp <span className="notranslate">7082942901</span></span>
                  </a>
                  <Link
                    href="/book-call"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Book a Free Call</span>
                  </Link>
                </div>
              </div>
            </section>
          </main>

          <ApplyServiceModal
            service={modalService}
            onClose={() => setModalService(null)}
          />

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

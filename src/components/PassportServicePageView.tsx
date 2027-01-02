"use client";

import React, { useState } from "react";
import Link from "next/link";
import SitePageShell from "@/components/SitePageShell";
import Footer from "@/components/Footer";
import SeparatedFeeStrip from "@/components/SeparatedFeeStrip";
import { BUSINESS_CONFIG, GOOGLE_WRITE_REVIEW_URL } from "@/lib/businessConfig";
import {
  getPassportServiceBySlug,
  OFFICIAL_FEE_CHART_URL,
  type PassportServiceEntry,
} from "@/lib/passportServices";
import {
  getApostilleServiceBySlug,
  OFFICIAL_MEA_APOSTILLE_URL,
  APOSTILLE_SERVICES,
} from "@/lib/apostilleServices";
import { getVisaServiceBySlug, VISA_SERVICES } from "@/lib/visaServices";
import {
  getVoterServiceBySlug,
  OFFICIAL_ECI_PORTAL_URL,
  VOTER_SERVICES,
} from "@/lib/voterServices";
import {
  getPanServiceBySlug,
  OFFICIAL_PAN_PORTAL_URL,
  PAN_SERVICES,
} from "@/lib/panServices";
import {
  getGazetteServiceBySlug,
  OFFICIAL_GAZETTE_GUIDELINES_URL,
  GAZETTE_SERVICES,
} from "@/lib/gazetteServices";
import {
  getMsmeServiceBySlug,
  OFFICIAL_UDYAM_PORTAL_URL,
  MSME_SERVICES,
} from "@/lib/msmeServices";
import { getLocServiceBySlug, LOC_SERVICES } from "@/lib/locServices";
import {
  ShieldCheck,
  Star,
  Globe,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileCheck2,
  Briefcase,
  BookOpen,
  ArrowRight,
  MessageCircle,
  Calendar,
  ChevronDown,
  Info,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

export default function PassportServicePageView({
  service,
  domain = "passport",
}: {
  service: PassportServiceEntry;
  domain?: "passport" | "pan" | "apostille" | "visa" | "voter" | "gazette" | "msme" | "loc";
}) {
  const isPan = domain === "pan";
  const isApostille = domain === "apostille";
  const isVisa = domain === "visa";
  const isVoter = domain === "voter";
  const isGazette = domain === "gazette";
  const isMsme = domain === "msme";
  const isLoc = domain === "loc";
  const hideGovtFee = Boolean(service.hideGovtFee || !service.govtFeeFull?.trim());
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const waHref = `https://wa.me/${BUSINESS_CONFIG.phoneDigits}?text=${encodeURIComponent(
    `Hello The Passports Experts, I need assistance with ${service.name}. Please share details.`
  )}`;

  const lookupService = isLoc
    ? getLocServiceBySlug
    : isMsme
      ? getMsmeServiceBySlug
      : isGazette
        ? getGazetteServiceBySlug
        : isVoter
          ? getVoterServiceBySlug
          : isPan
            ? getPanServiceBySlug
            : isVisa
              ? getVisaServiceBySlug
              : isApostille
                ? getApostilleServiceBySlug
                : getPassportServiceBySlug;

  const relatedServices = (service.seo?.internalLinkSlugs ?? [])
    .map((s) => lookupService(s))
    .filter((s): s is PassportServiceEntry => s !== undefined && s.slug !== service.slug);

  const isMinorPage =
    !isPan &&
    !isApostille &&
    !isVisa &&
    !isVoter &&
    !isGazette &&
    !isMsme &&
    !isLoc &&
    service.slug === "/minor-passport-below-18";
  const defaultFeeUrl = isMsme
    ? OFFICIAL_UDYAM_PORTAL_URL
    : isGazette
      ? OFFICIAL_GAZETTE_GUIDELINES_URL
      : isVoter
        ? OFFICIAL_ECI_PORTAL_URL
        : isPan
          ? OFFICIAL_PAN_PORTAL_URL
          : isApostille
            ? OFFICIAL_MEA_APOSTILLE_URL
            : OFFICIAL_FEE_CHART_URL;
  const defaultFeeLabel = isMsme
    ? "Official Udyam Portal"
    : isGazette
      ? "Official Govt Guidelines"
      : isVoter
        ? "Official ECI Portal"
        : isPan
          ? "Official Portal"
          : isApostille
            ? "Official MEA Guide"
            : "Official Fee Chart";

  return (
    <SitePageShell
      shellClassName="home-uidai"
      whatsappContext={`Hello The Passports Experts, I need assistance with ${service.name}.`}
    >
      {(actions) => (
        <>
          <main className="home-uidai flex-1 bg-[#FFFFFF] text-[#333333]">
            {/* Hero Section */}
            <section className="hero-mesh-bg w-full overflow-x-clip py-8 sm:py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#555555]">
                  <Link href="/" className="hover:text-[#0B3A75] hover:underline">
                    Home
                  </Link>{" "}
                  /{" "}
                  <Link href="/services" className="hover:text-[#0B3A75] hover:underline">
                    Services
                  </Link>{" "}
                  / <span className="text-[#0B3A75] font-bold">{service.name}</span>
                </nav>

                <div className="space-y-4 max-w-4xl">
                  {/* Trust & Scope Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#D4AF37]/60 text-[11px] font-bold uppercase tracking-wider text-[#0B3A75]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0B3A75]" aria-hidden="true" />
                      <span>Pay After Work</span>
                    </span>
                    <a
                      href={GOOGLE_WRITE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Leave a Google Review"
                      aria-label="Write a Google Review for The Passports Experts"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[11px] font-bold text-[#0B3A75] cursor-pointer hover:opacity-85 transition-opacity"
                    >
                      <Star className="w-3.5 h-3.5 fill-[#FDB913] text-[#FDB913]" aria-hidden="true" />
                      <span>{BUSINESS_CONFIG.ratingBadgeShort}</span>
                    </a>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[11px] font-bold text-[#0B3A75]">
                      <Globe className="w-3.5 h-3.5 text-[#0B3A75]" aria-hidden="true" />
                      <span>All India</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[11px] font-bold text-[#475569]">
                      <span>{service.subCategory}</span>
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B3A75] tracking-tight leading-tight">
                    {service.name}
                  </h1>
                  <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Fee Strip (Single clean block when hideGovtFee is set or govtFeeFull is empty) */}
                {hideGovtFee ? (
                  <div
                    className="max-w-md rounded-2xl bg-[#FAF7F2] border border-[#D4AF37]/60 p-4 flex flex-col justify-between gap-2"
                    aria-label="Consultancy Service Charge"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B3A75]">
                        Our Service Charge (Assistance)
                      </span>
                      <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0B3A75] text-[#F5D061] text-[10px] font-extrabold tracking-wide">
                        <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>Pay After Work</span>
                      </span>
                    </div>
                    <div>
                      <div className="text-base sm:text-lg font-extrabold text-[#0B3A75] leading-snug">
                        Our Service Charge: {service.serviceCharge}
                      </div>
                      <p className="text-[11px] text-[#475569] mt-0.5">
                        Confirmed clearly on WhatsApp or call before we start. Pay After Work applies.
                      </p>
                    </div>
                  </div>
                ) : (
                  <SeparatedFeeStrip
                    govtFee={service.govtFeeFull}
                    serviceCharge={service.serviceCharge}
                    feeChartUrl={service.govtFeeLink || defaultFeeUrl}
                    feeChartLabel={service.govtFeeLinkLabel || defaultFeeLabel}
                  />
                )}

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <Link
                    href="/book-call"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F4EFE6] border border-[#D4AF37]/60 text-[#0B3A75] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Book a Call</span>
                  </Link>
                  {isMinorPage && (
                    <button
                      type="button"
                      onClick={() => actions.openWizard("minor")}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FFFFFF] hover:border-[#0B3A75] border border-[#E2E8F0] text-[#0B3A75] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                      <span>Start Minor Passport Wizard</span>
                    </button>
                  )}
                </div>

                {/* Compliance Disclaimer Strip */}
                <div className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] p-3.5 flex items-start gap-2.5 text-xs text-[#475569] leading-relaxed">
                  <Info className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                  {isLoc ? (
                    <p>
                      <strong className="text-[#0B3A75]">Private Consultancy (Not Legal Advice):</strong>{" "}
                      {BUSINESS_CONFIG.brandName} provides documentation &amp; coordination assistance only — not legal advice, and is not affiliated with MHA, Bureau of Immigration, Police, CBI, ED, or any Court. Please consult a qualified advocate for case-specific legal representation.
                    </p>
                  ) : isMsme ? (
                    <p>
                      <strong className="text-[#0B3A75]">Private Consultancy:</strong>{" "}
                      {BUSINESS_CONFIG.brandName} is not affiliated with the Ministry of MSME, Udyam Registration Portal, SIDBI, or MSEFC. Udyam registration is free on{" "}
                      <a
                        href={OFFICIAL_UDYAM_PORTAL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B3A75] font-semibold underline notranslate"
                      >
                        udyamregistration.gov.in
                      </a>
                      .
                    </p>
                  ) : isGazette ? (
                    <p>
                      <strong className="text-[#0B3A75]">Private Consultancy:</strong>{" "}
                      {BUSINESS_CONFIG.brandName} is not affiliated with the Department of Publication, Controller of Publications, or Gazette of India. Official guidelines &amp; fee rules are published at{" "}
                      <a
                        href={OFFICIAL_GAZETTE_GUIDELINES_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B3A75] font-semibold underline notranslate"
                      >
                        deptpub.gov.in
                      </a>
                      .
                    </p>
                  ) : isVoter ? (
                    <p>
                      <strong className="text-[#0B3A75]">Private Consultancy:</strong>{" "}
                      {BUSINESS_CONFIG.brandName} is not affiliated with the Election Commission of India (ECI) or any State CEO/BLO office. Citizens can apply directly for free at{" "}
                      <a
                        href={OFFICIAL_ECI_PORTAL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B3A75] font-semibold underline notranslate"
                      >
                        voters.eci.gov.in
                      </a>
                      .
                    </p>
                  ) : isPan ? (
                    <p>
                      <strong className="text-[#0B3A75]">Private Consultancy:</strong>{" "}
                      {BUSINESS_CONFIG.brandName} is not affiliated with the Income Tax Department, Protean (NSDL), or UTIITSL. Citizens can verify official PAN fees and apply directly at{" "}
                      <a
                        href={OFFICIAL_PAN_PORTAL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B3A75] font-semibold underline notranslate"
                      >
                        protean-tinpan.com
                      </a>
                      .
                    </p>
                  ) : isVisa ? (
                    <p>
                      <strong className="text-[#0B3A75]">Private Consultancy:</strong>{" "}
                      {BUSINESS_CONFIG.brandName} is not affiliated with any Embassy, Consulate, VFS Global, MHA, or FRRO. Visa approval, duration, and processing timelines remain solely at the discretion of the respective issuing authority.
                    </p>
                  ) : isApostille ? (
                    <p>
                      <strong className="text-[#0B3A75]">Private Consultancy:</strong>{" "}
                      {BUSINESS_CONFIG.brandName} is not affiliated with MEA, e-Sanad, State HRD/Home Dept, or any Embassy. Citizens may check official guidelines directly on{" "}
                      <a
                        href={OFFICIAL_MEA_APOSTILLE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B3A75] font-semibold underline notranslate"
                      >
                        mea.gov.in
                      </a>
                      . Official statutory fees are paid through authorised government/OSP channels.
                    </p>
                  ) : (
                    <p>
                      <strong className="text-[#0B3A75]">Private Consultancy:</strong>{" "}
                      {BUSINESS_CONFIG.brandName} is not affiliated with MEA, Passport Seva, or the Government of India. Citizens may apply directly on{" "}
                      <a
                        href="https://www.passportindia.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B3A75] font-semibold underline notranslate"
                      >
                        passportindia.gov.in
                      </a>
                      . Official statutory fees are paid directly on the government portal.
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Structured Content Sections */}
            <section className="w-full py-10 sm:py-12 bg-[#FFFFFF]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                {/* Eligibility & Timeline */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-5 sm:p-6 space-y-2.5 shadow-xs">
                    <h2 className="text-lg font-extrabold text-[#0B3A75] flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#0B3A75] shrink-0" aria-hidden="true" />
                      <span>Eligibility &amp; Who Needs It</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                      {service.eligibility}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-5 sm:p-6 space-y-2.5 shadow-xs">
                    <h2 className="text-lg font-extrabold text-[#0B3A75] flex items-center gap-2">
                      <Clock className="w-5 h-5 text-[#0B3A75] shrink-0" aria-hidden="true" />
                      <span>Expected Timeline</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                      {service.timeRequired}
                    </p>
                  </div>
                </div>

                {/* Documents Required */}
                <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-5 sm:p-6 space-y-3 shadow-xs">
                  <h2 className="text-xl font-extrabold text-[#0B3A75] flex items-center gap-2">
                    <FileCheck2 className="w-5 h-5 text-[#0B3A75] shrink-0" aria-hidden="true" />
                    <span>Documents Required</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#333333] leading-relaxed whitespace-pre-line">
                    {service.documentsRequired}
                  </p>
                </div>

                {/* What Is NOT Accepted (Calm Ivory/Gold Advisory) */}
                {service.notAccepted && (
                  <div className="rounded-2xl bg-[#FAF6EE] border border-[#D4A037]/45 p-5 sm:p-6 space-y-2.5">
                    <h2 className="text-lg font-extrabold text-[#0B2C5D] flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-[#C5922B] shrink-0" aria-hidden="true" />
                      <span>What Is NOT Accepted</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#334155] leading-relaxed whitespace-pre-line">
                      {service.notAccepted}
                    </p>
                  </div>
                )}

                {/* What to Carry + Annexure / Chain Info */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {service.whatToCarry && (
                    <div className="rounded-2xl bg-[#F1F5F9] border border-[#CBD5E1] p-5 sm:p-6 space-y-2.5">
                      <h2 className="text-lg font-extrabold text-[#0F172A] flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-[#0B3A75] shrink-0" aria-hidden="true" />
                        <span>
                          {isLoc
                            ? "What to Carry / Next Steps"
                            : isMsme
                              ? "Preparation & Details to Keep Ready"
                              : isGazette
                                ? "Submission & What to Carry"
                                : isApostille || isVisa || isVoter || isPan
                                  ? "What to Keep Ready"
                                  : "What to Carry to PSK / POPSK"}
                        </span>
                      </h2>
                      <p className="text-xs sm:text-sm text-[#0F172A] leading-relaxed whitespace-pre-line">
                        {service.whatToCarry}
                      </p>
                    </div>
                  )}

                  {service.annexureInfo && (
                    <div className="rounded-2xl bg-[#FAF7F2] border border-[#D4AF37]/60 p-5 sm:p-6 space-y-2.5">
                      <h2 className="text-lg font-extrabold text-[#0B3A75] flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-[#0B3A75] shrink-0" aria-hidden="true" />
                        <span>
                          {isLoc
                            ? "Legal Framework"
                            : isMsme
                              ? "Official Portal Route"
                              : isGazette
                                ? "Applicable Proforma & Filing Kit"
                                : isVoter
                                  ? "Applicable ECI Form"
                                  : isPan
                                    ? "Applicable PAN Form & Notes"
                                    : isVisa
                                      ? "Process / Visa Type"
                                      : isApostille
                                        ? "Applicable Chain / Notes"
                                        : "Applicable Annexure / Form"}
                        </span>
                      </h2>
                      <p className="text-xs sm:text-sm text-[#333333] leading-relaxed whitespace-pre-line">
                        {service.annexureInfo}
                      </p>
                      {!isPan && !isApostille && !isVisa && !isVoter && !isGazette && !isMsme && !isLoc && (
                        <Link
                          href="/passport-annexures"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0B3A75] underline hover:text-[#082B57] pt-1"
                        >
                          <span>View All Passport Annexures (A–J)</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  )}
                </div>

                {/* Important Note / Calm Advisory Box */}
                {service.importantNote && (
                  <div
                    className={`rounded-xl p-4 flex items-start gap-2.5 text-xs leading-relaxed border ${
                      isLoc
                        ? "bg-[#FAF7F2] border-[#D4AF37]/60 text-[#333333]"
                        : "bg-[#F5F6F8] border-[#E2E8F0] text-[#475569]"
                    }`}
                  >
                    <Info className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      <strong className="text-[#0B3A75]">
                        {isVisa || isLoc ? "Important Advisory:" : "Important Note:"}
                      </strong>{" "}
                      {service.importantNote}
                    </p>
                  </div>
                )}

                {/* Supporting Guide Card (only when relatedGuideUrl exists) */}
                {service.relatedGuideUrl && (
                  <div className="rounded-2xl bg-[#0B3A75] text-white border border-[#D4AF37]/60 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-[#F5D061]">
                        In-Depth Reference Article
                      </span>
                      <h2 className="text-lg font-extrabold text-white">
                        Need step-by-step details? Read our complete guide
                      </h2>
                    </div>
                    <Link
                      href={service.relatedGuideUrl}
                      className="shrink-0 min-h-[42px] px-5 py-2.5 rounded-xl bg-[#F5D061] hover:bg-[#e5c051] text-[#071122] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Read Full Supporting Guide →</span>
                    </Link>
                  </div>
                )}
              </div>
            </section>

            {/* Single FAQ Section (Top 10 FAQs synced with FAQPage JSON-LD) */}
            {service.faqs && service.faqs.length > 0 && (
              <section className="w-full bg-[#F5F6F8] border-y border-[#E2E8F0] py-10 sm:py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                  <div className="text-center space-y-1.5">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[#0B3A75]">
                      Top {service.faqs.length} FAQs
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3A75]">
                      {service.name} — Frequently Asked Questions
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {service.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div
                          key={faq.question}
                          className={`rounded-2xl bg-[#FFFFFF] border transition-colors ${
                            isOpen ? "border-[#0B3A75]/45" : "border-[#E2E8F0]"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                          >
                            <span className="text-sm font-bold text-[#0B3A75]">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#0B3A75] shrink-0 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          <div
                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <div className="overflow-hidden">
                              <p className="px-5 pb-4 text-xs sm:text-sm text-[#555555] leading-relaxed">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* Related Services + Desk Footer Strip */}
            <section className="w-full py-10 sm:py-12 bg-[#FFFFFF]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                {relatedServices.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3A75]">
                        {isLoc
                          ? "Related LOC Services"
                          : isMsme
                            ? "Related Business & MSME (Udyam) Services"
                            : isGazette
                              ? "Related Gazette of India Services"
                              : isVoter
                                ? "Related Voter ID Services"
                                : isPan
                                  ? "Related PAN Card Services"
                                  : isVisa
                                    ? "Related Visa & FRRO Services"
                                    : isApostille
                                      ? "Related MEA Apostille & Attestation Services"
                                      : "Related Passport Services"}
                      </h2>
                      <Link
                        href={
                          isLoc
                            ? "/services?category=loc"
                            : isMsme
                              ? "/services?category=msme"
                              : isGazette
                                ? "/services?category=gazette"
                                : isVoter
                                  ? "/services?category=voter"
                                  : isPan
                                    ? "/services?category=pan"
                                    : isVisa
                                      ? "/services?category=visa"
                                      : isApostille
                                        ? "/services?category=apostille"
                                        : "/services?category=passport"
                        }
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0B3A75] hover:underline"
                      >
                        <span>
                          {isLoc
                            ? `View All ${LOC_SERVICES.length} LOC Services`
                            : isMsme
                              ? `View All ${MSME_SERVICES.length} MSME Services`
                              : isGazette
                                ? `View All ${GAZETTE_SERVICES.length} Gazette Services`
                                : isVoter
                                  ? `View All ${VOTER_SERVICES.length} Voter ID Services`
                                  : isPan
                                    ? `View All ${PAN_SERVICES.length} PAN Card Services`
                                    : isVisa
                                      ? `View All ${VISA_SERVICES.length} Visa & FRRO Services`
                                      : isApostille
                                        ? `View All ${APOSTILLE_SERVICES.length} Apostille Services`
                                        : "View All 62 Services"}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {relatedServices.map((rel) => (
                        <Link
                          key={rel.slug}
                          href={rel.slug}
                          className="group rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75] p-4 flex flex-col justify-between gap-3 transition-colors"
                        >
                          <div className="space-y-1.5">
                            <span className="text-[10px] font-mono font-bold uppercase text-[#555555]">
                              {rel.subCategory}
                            </span>
                            <h3 className="text-sm font-extrabold text-[#0B3A75] group-hover:underline">
                              {rel.name}
                            </h3>
                            <p className="text-xs text-[#555555] line-clamp-2">
                              {rel.shortDescription}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] text-[11px] font-bold">
                            {!rel.hideGovtFee && rel.govtFeeShort ? (
                              <span className="text-[#475569]">Govt: {rel.govtFeeShort}</span>
                            ) : null}
                            <span className="text-[#0B3A75]">Service: {rel.serviceCharge}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Locked Office Contact Strip */}
                <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#333333]">
                  <div className="space-y-1.5">
                    <div className="font-extrabold text-[#0B3A75] text-sm">
                      {BUSINESS_CONFIG.brandName} · Walk-In &amp; Pan-India Online Desk
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{BUSINESS_CONFIG.fullAddress}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 shrink-0 font-bold text-[#0B3A75]">
                    <a
                      href={`tel:+${BUSINESS_CONFIG.phoneDigits}`}
                      className="inline-flex items-center gap-1.5 hover:underline whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span className="notranslate">7082942901</span>
                    </a>
                    <span className="text-[#475569]">{BUSINESS_CONFIG.hoursText}</span>
                    <a
                      href={GOOGLE_WRITE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Leave a Google Review"
                      aria-label="Write a Google Review for The Passports Experts"
                      className="text-[#475569] cursor-pointer hover:opacity-85 transition-opacity hover:underline"
                    >
                      {BUSINESS_CONFIG.ratingBadgeShort}
                    </a>
                  </div>
                </div>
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

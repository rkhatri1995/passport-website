"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import SitePageShell from "@/components/SitePageShell";
import Footer from "@/components/Footer";
import {
  ShieldCheck,
  Calendar,
  ArrowRight,
  FileCheck2,
  Calculator,
  Info,
  ExternalLink,
  MessageCircle,
  BookOpenCheck,
  Briefcase,
} from "lucide-react";

type ChargeCategory = "passport" | "allied";
type FilterTab = "all" | ChargeCategory;

interface ServiceChargeItem {
  id: string;
  category: ChargeCategory;
  title: string;
  subtitle?: string;
  govtFee: string;
  serviceCharge: string;
  payAfterWork?: boolean;
  isQuoteOnWhatsApp?: boolean;
  officialUrl: string;
  officialDomain: string;
  wizardService: string;
}

const PASSPORT_SERVICES_CARDS: ServiceChargeItem[] = [
  {
    id: "fresh-reissue-36p",
    category: "passport",
    title: "Fresh / Re-issue 36p (10 yrs)",
    subtitle: "Standard adult passport booklet — new issue or renewal.",
    govtFee: "₹2,500 Normal / ₹5,000 Tatkaal",
    serviceCharge: "₹499 Normal / ₹999 Tatkaal",
    payAfterWork: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Fresh Passport",
  },
  {
    id: "fresh-reissue-60p",
    category: "passport",
    title: "Fresh / Re-issue 60p (10 yrs)",
    subtitle: "Jumbo 60-page booklet for frequent international flyers.",
    govtFee: "₹3,500 Normal / ₹6,000 Tatkaal",
    serviceCharge: "₹499 Normal / ₹999 Tatkaal",
    payAfterWork: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Fresh Passport",
  },
  {
    id: "renewal-reissue-60p",
    category: "passport",
    title: "Renewal / Re-issue 60p",
    subtitle: "60-page re-issue for exhausted pages, expiry, or endorsements.",
    govtFee: "₹3,500 Normal / ₹6,000 Tatkaal",
    serviceCharge: "Quote on WhatsApp",
    isQuoteOnWhatsApp: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Passport Renewal",
  },
  {
    id: "address-change",
    category: "passport",
    title: "Address Change in Passport",
    subtitle: "Re-issue to update present residential address on booklet.",
    govtFee: "₹2,500",
    serviceCharge: "₹499",
    payAfterWork: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Passport Renewal",
  },
  {
    id: "minor-36p",
    category: "passport",
    title: "Minor (<18 yrs, 36p, 5 yrs / till 18)",
    subtitle: "Includes Annexure D parental consent check & DOB verification.",
    govtFee: "₹1,750 Normal / ₹4,250 Tatkaal",
    serviceCharge: "₹499 Normal / ₹999 Tatkaal",
    payAfterWork: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Minor Passport",
  },
  {
    id: "fresh-minor-rebate",
    category: "passport",
    title: "Fresh Minor (≤8 yrs, 10% rebate)",
    subtitle: "10% statutory fee rebate on fresh passport for children up to 8 years.",
    govtFee: "₹1,575",
    serviceCharge: "₹499",
    payAfterWork: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Minor Passport",
  },
  {
    id: "senior-citizen-rebate",
    category: "passport",
    title: "Senior Citizen (60+, fresh 36p, 10% rebate)",
    subtitle: "10% statutory fee rebate on fresh 36-page application aged 60+.",
    govtFee: "₹2,250",
    serviceCharge: "Quote on WhatsApp",
    isQuoteOnWhatsApp: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Fresh Passport",
  },
  {
    id: "lost-damaged-36p",
    category: "passport",
    title: "Lost / Damaged / Stolen (36p, 10 yr)",
    subtitle: "Includes Police FIR / DDR check & Annexure F declaration.",
    govtFee: "₹5,000 (Tatkaal: Not considered)",
    serviceCharge: "₹499",
    payAfterWork: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Lost / Damaged Passport",
  },
  {
    id: "lost-damaged-minor",
    category: "passport",
    title: "Lost / Damaged Minor (36p, 5 yr)",
    subtitle: "Replacement minor booklet with Annexure F & Annexure D.",
    govtFee: "₹4,250 (Tatkaal: Not considered)",
    serviceCharge: "Quote on WhatsApp",
    isQuoteOnWhatsApp: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Lost / Damaged Passport",
  },
  {
    id: "lost-passport-60p",
    category: "passport",
    title: "Lost Passport (60p)",
    subtitle: "Jumbo 60-page replacement booklet under Lost / Stolen category.",
    govtFee: "₹6,000 (Tatkaal: Not considered)",
    serviceCharge: "₹499",
    payAfterWork: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Lost / Damaged Passport",
  },
  {
    id: "pcc",
    category: "passport",
    title: "Police Clearance Certificate (PCC)",
    subtitle: "For work permits, PR, long-term residence, or foreign employment.",
    govtFee: "₹750 (Tatkaal: Not Applicable)",
    serviceCharge: "₹249",
    payAfterWork: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Police Clearance Certificate (PCC)",
  },
  {
    id: "spouse-parent-correction",
    category: "passport",
    title: "Spouse / Parent Name Correction",
    subtitle: "Complex re-issue file audit, Annexures & Gazette/Marriage check.",
    govtFee: "As per reissue (₹2,500 for 36p)",
    serviceCharge: "₹1,999",
    payAfterWork: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Passport Renewal",
  },
  {
    id: "annexure-cd-drafting",
    category: "passport",
    title: "Annexure C / D Drafting",
    subtitle: "Minor consent & single-parent declaration formatting & review.",
    govtFee: "₹0 (Free)",
    serviceCharge: "₹99",
    payAfterWork: true,
    officialUrl: "https://www.passportindia.gov.in",
    officialDomain: "passportindia.gov.in",
    wizardService: "Minor Passport",
  },
];

const ALLIED_DESK_CARDS: ServiceChargeItem[] = [
  {
    id: "mea-apostille",
    category: "allied",
    title: "MEA Apostille",
    subtitle: "Hague Convention attestation & e-Sanad document legalization.",
    govtFee: "₹50/sticker + ₹84/doc OSP + ₹3/page (e-Sanad: ₹106/doc)",
    serviceCharge: "Quote on WhatsApp (per document)",
    isQuoteOnWhatsApp: true,
    officialUrl: "https://www.mea.gov.in/apostille-menu.htm",
    officialDomain: "mea.gov.in",
    wizardService: "MEA Apostille",
  },
  {
    id: "gazette-name-change",
    category: "allied",
    title: "Gazette Name Change (Adult)",
    subtitle: "Affidavit drafting, newspaper ad formatting, CD & Dept. of Publication dossier.",
    govtFee: "₹1,100 minimum (may vary with print matter; applicant submits personally/by post)",
    serviceCharge: "₹2,999",
    payAfterWork: true,
    officialUrl: "https://deptpub.gov.in",
    officialDomain: "deptpub.gov.in",
    wizardService: "Gazette Name Change",
  },
  {
    id: "newborn-aadhaar",
    category: "allied",
    title: "Newborn Aadhaar (<5 yrs)",
    subtitle: "Baal Aadhaar enrolment checklist using hospital birth certificate.",
    govtFee: "₹0 (Free)",
    serviceCharge: "₹0",
    officialUrl: "https://uidai.gov.in",
    officialDomain: "uidai.gov.in",
    wizardService: "Aadhaar Card Assistance",
  },
  {
    id: "aadhaar-demographic",
    category: "allied",
    title: "Aadhaar Demographic Updates (incl. Address via HoF)",
    subtitle: "Name, DOB, gender, or Head-of-Family (HoF) address update assistance.",
    govtFee: "₹75 (free with biometric update)",
    serviceCharge: "₹75",
    payAfterWork: true,
    officialUrl: "https://myaadhaar.uidai.gov.in",
    officialDomain: "myaadhaar.uidai.gov.in",
    wizardService: "Aadhaar Card Assistance",
  },
  {
    id: "aadhaar-pvc",
    category: "allied",
    title: "Aadhaar PVC Card Order",
    subtitle: "Polyvinyl wallet card order & tracking on myAadhaar portal.",
    govtFee: "₹75 (GST + Speed Post, w.e.f. 1 Jan 2026)",
    serviceCharge: "₹75",
    payAfterWork: true,
    officialUrl: "https://myaadhaar.uidai.gov.in",
    officialDomain: "myaadhaar.uidai.gov.in",
    wizardService: "Aadhaar Card Assistance",
  },
  {
    id: "new-pan-card",
    category: "allied",
    title: "New PAN Card (India address)",
    subtitle: "Form 49A filing & e-KYC / physical dispatch guidance.",
    govtFee: "₹107 physical / ₹101 paperless",
    serviceCharge: "Included (confirm on WhatsApp)",
    isQuoteOnWhatsApp: true,
    officialUrl: "https://www.protean-tinpan.com",
    officialDomain: "protean-tinpan.com",
    wizardService: "PAN Card Assistance",
  },
  {
    id: "pan-correction",
    category: "allied",
    title: "PAN Correction (Name / DOB / Father)",
    subtitle: "Exact character alignment with Aadhaar & passport records.",
    govtFee: "₹107 physical / ₹101 paperless",
    serviceCharge: "₹99",
    payAfterWork: true,
    officialUrl: "https://www.protean-tinpan.com",
    officialDomain: "protean-tinpan.com",
    wizardService: "PAN Card Assistance",
  },
  {
    id: "voter-id",
    category: "allied",
    title: "Voter ID (New / Correction / Name)",
    subtitle: "Form 6 / Form 8 online filing for EPIC card & address sync.",
    govtFee: "₹0 (Free)",
    serviceCharge: "₹199",
    payAfterWork: true,
    officialUrl: "https://voters.eci.gov.in",
    officialDomain: "voters.eci.gov.in",
    wizardService: "Voter ID Assistance",
  },
  {
    id: "income-certificate-haryana",
    category: "allied",
    title: "Income Certificate (Haryana)",
    subtitle: "Saral Haryana Parivar Pehchan Patra / income certificate filing.",
    govtFee: "₹0 online (CSC ~₹30)",
    serviceCharge: "₹99",
    payAfterWork: true,
    officialUrl: "https://saralharyana.gov.in",
    officialDomain: "saralharyana.gov.in",
    wizardService: "State Certificates",
  },
  {
    id: "birth-death-caste-domicile",
    category: "allied",
    title: "Birth / Death / Caste / Domicile (Haryana)",
    subtitle: "Saral Haryana vital record & residency certificate filing.",
    govtFee: "Per official Saral schedule (₹0–₹40 + CSC ₹30 where applicable)",
    serviceCharge: "Quote on WhatsApp",
    isQuoteOnWhatsApp: true,
    officialUrl: "https://saralharyana.gov.in",
    officialDomain: "saralharyana.gov.in",
    wizardService: "State Certificates",
  },
  {
    id: "marriage-certificate-haryana",
    category: "allied",
    title: "Marriage Certificate (Haryana)",
    subtitle: "Haryana marriage registration dossier, witness & Tehsil slot help.",
    govtFee: "₹0 (≤90d) / ₹100 (90–365d) / ₹200 (365d+) + CSC ~₹30",
    serviceCharge: "₹4,999",
    payAfterWork: true,
    officialUrl: "https://saralharyana.gov.in",
    officialDomain: "saralharyana.gov.in",
    wizardService: "Marriage Certificate",
  },
  {
    id: "msme-udyam",
    category: "allied",
    title: "MSME (Udyam) Registration / Reprint",
    subtitle: "Udyam portal registration or certificate reprint assistance.",
    govtFee: "₹0 (Free)",
    serviceCharge: "₹499 Reg. / ₹199 Reprint",
    payAfterWork: true,
    officialUrl: "https://udyamregistration.gov.in",
    officialDomain: "udyamregistration.gov.in",
    wizardService: "MSME Udyam Registration",
  },
];

const GOVT_FEES_TABLE = [
  {
    category: "Fresh / Re-issue 36p (10 yrs)",
    normalFee: "₹2,500",
    tatkaalFee: "₹5,000",
    serviceCharge: "₹499 Normal / ₹999 Tatkaal",
  },
  {
    category: "Fresh / Re-issue 60p (10 yrs)",
    normalFee: "₹3,500",
    tatkaalFee: "₹6,000",
    serviceCharge: "₹499 Normal / ₹999 Tatkaal",
  },
  {
    category: "Renewal / Re-issue 60p",
    normalFee: "₹3,500",
    tatkaalFee: "₹6,000",
    serviceCharge: "Quote on WhatsApp",
  },
  {
    category: "Address Change in Passport (36p)",
    normalFee: "₹2,500",
    tatkaalFee: "₹5,000",
    serviceCharge: "₹499",
  },
  {
    category: "Minor (<18 yrs, 36p, 5 yrs / till 18)",
    normalFee: "₹1,750",
    tatkaalFee: "₹4,250",
    serviceCharge: "₹499 Normal / ₹999 Tatkaal",
  },
  {
    category: "Fresh Minor (≤8 yrs, 10% rebate)",
    normalFee: "₹1,575",
    tatkaalFee: "Normal rebate applies (Tatkaal ₹4,250)",
    serviceCharge: "₹499",
  },
  {
    category: "Senior Citizen (60+, fresh 36p, 10% rebate)",
    normalFee: "₹2,250",
    tatkaalFee: "Normal rebate applies (Tatkaal ₹5,000)",
    serviceCharge: "Quote on WhatsApp",
  },
  {
    category: "Lost / Damaged / Stolen (36p, 10 yr)",
    normalFee: "₹5,000",
    tatkaalFee: "Tatkaal: Not considered",
    serviceCharge: "₹499",
  },
  {
    category: "Lost / Damaged Minor (36p, 5 yr)",
    normalFee: "₹4,250",
    tatkaalFee: "Tatkaal: Not considered",
    serviceCharge: "Quote on WhatsApp",
  },
  {
    category: "Lost Passport (60p)",
    normalFee: "₹6,000",
    tatkaalFee: "Tatkaal: Not considered",
    serviceCharge: "₹499",
  },
  {
    category: "Police Clearance Certificate (PCC)",
    normalFee: "₹750",
    tatkaalFee: "Not Applicable",
    serviceCharge: "₹249",
  },
  {
    category: "Spouse / Parent Name Correction",
    normalFee: "As per reissue (₹2,500 for 36p)",
    tatkaalFee: "₹5,000 (subject to PSK eligibility)",
    serviceCharge: "₹1,999",
  },
  {
    category: "Annexure C / D Drafting",
    normalFee: "₹0 (Free)",
    tatkaalFee: "—",
    serviceCharge: "₹99",
  },
];

function ServiceChargeCard({
  item,
  onUpload,
}: {
  item: ServiceChargeItem;
  onUpload: (serviceName: string) => void;
}) {
  const waHref = `https://wa.me/917082942901?text=${encodeURIComponent(
    `Hello The Passports Experts, I would like assistance and fee confirmation for: ${item.title}`
  )}`;

  return (
    <article className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-5 shadow-xs flex flex-col justify-between gap-4 hover:border-[#0B3A75]/45 transition-colors">
      <div className="space-y-3">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#0B3A75] leading-snug">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="text-xs text-[#555555] mt-1 leading-relaxed">
              {item.subtitle}
            </p>
          )}
        </div>

        {/* Two visually separate fee blocks side-by-side (stacked on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Block A: Official Govt Fee */}
          <div className="rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] p-3.5 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                Official Govt Fee (Paid on Portal)
              </div>
              <div className="text-sm font-extrabold text-[#0F172A] mt-1.5 leading-snug">
                {item.govtFee}
              </div>
            </div>
            <a
              href={item.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B3A75] underline hover:text-[#082B57] w-fit"
            >
              <span>Verify on {item.officialDomain}</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Block B: Our Service Charge */}
          <div className="rounded-xl bg-[#FAF7F2] border border-[#D4AF37]/50 p-3.5 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B3A75]">
                Our Service Charge (Assistance)
              </span>
              {item.payAfterWork && (
                <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-md bg-[#0B3A75] text-[#F5D061] text-[10px] font-extrabold tracking-wide">
                  Pay After Work
                </span>
              )}
            </div>
            <div className="mt-1.5">
              <div className="text-sm font-extrabold text-[#0B3A75] leading-snug">
                {item.serviceCharge}
              </div>
              {item.isQuoteOnWhatsApp && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B3A75] underline hover:text-[#082B57]"
                >
                  <MessageCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>Confirm on WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onUpload(item.wizardService)}
          className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Upload Documents</span>
        </button>
        <Link
          href="/book-call"
          className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#F5F6F8] hover:bg-[#E2E8F0] border border-[#E2E8F0] text-[#0B3A75] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
        >
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Book 10 Min Call</span>
        </Link>
      </div>
    </article>
  );
}

export default function ChargesPageClient() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const showPassport = useMemo(
    () => activeTab === "all" || activeTab === "passport",
    [activeTab]
  );
  const showAllied = useMemo(
    () => activeTab === "all" || activeTab === "allied",
    [activeTab]
  );

  return (
    <SitePageShell
      shellClassName="home-uidai"
      whatsappContext="Hello The Passports Experts, I would like to clarify the consultancy charges and official statutory fees."
    >
      {(actions) => (
        <>
          <main className="home-uidai flex-1 bg-[#FFFFFF] text-[#333333]">
            {/* Top Header Band */}
            <section className="w-full bg-[#F5F6F8] border-b border-[#E2E8F0] py-8 sm:py-11">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
                <div className="text-xs font-semibold text-[#555555]">
                  <Link href="/" className="hover:text-[#0B3A75] hover:underline">
                    Home
                  </Link>{" "}
                  / <span className="text-[#0B3A75] font-bold">Charges &amp; Fees</span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                  <div className="space-y-2.5 max-w-3xl">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#D4AF37]/50 text-[#0B3A75]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0B3A75]" aria-hidden="true" />
                      <span>Updated Gazette G.S.R. 516(E) · w.e.f. 1 July 2026</span>
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B3A75] tracking-tight">
                      Transparent Consultancy Charges vs. Official Government Fees
                    </h1>
                    <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                      Every service displays two completely separate blocks: the{" "}
                      <strong className="text-[#333333]">Official Govt Fee</strong> payable directly on the government portal and{" "}
                      <strong className="text-[#0B3A75]">Our Service Charge</strong> for private documentation assistance—never bundled into one hidden total.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => actions.openWizard("Fresh Passport")}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                      <span>Upload Documents</span>
                    </button>
                    <Link
                      href="/book-call"
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#E2E8F0]/60 border border-[#D4AF37]/60 text-[#0B3A75] text-xs font-bold inline-flex items-center gap-2 transition-colors"
                    >
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>Book 10 Min Call</span>
                    </Link>
                    <a
                      href="#official-govt-fees"
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FFFFFF] hover:border-[#0B3A75] border border-[#E2E8F0] text-[#0B3A75] text-xs font-bold inline-flex items-center gap-2 transition-colors"
                    >
                      <Calculator className="w-4 h-4" aria-hidden="true" />
                      <span>Open Govt Fee Table</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* 1. Grouped Service Cards (Passport Services first, Allied & Local Desk second) */}
            <section className="w-full py-10 sm:py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                {/* Category Filter Tabs + Pay After Work Callout */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
                  <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service fee categories">
                    {[
                      {
                        key: "all" as FilterTab,
                        label: `All Services (${PASSPORT_SERVICES_CARDS.length + ALLIED_DESK_CARDS.length})`,
                      },
                      {
                        key: "passport" as FilterTab,
                        label: `Passport Services (${PASSPORT_SERVICES_CARDS.length})`,
                      },
                      {
                        key: "allied" as FilterTab,
                        label: `Allied & Local Desk (${ALLIED_DESK_CARDS.length})`,
                      },
                    ].map((tab) => {
                      const isActive = activeTab === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveTab(tab.key)}
                          className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                            isActive
                              ? "bg-[#0B3A75] text-white border-[#0B3A75]"
                              : "bg-[#FFFFFF] text-[#0B3A75] border-[#E2E8F0] hover:border-[#0B3A75]"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#D4AF37]/50 text-xs font-bold text-[#0B3A75]">
                    <ShieldCheck className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                    <span>Pay After Work — pay consultancy charge after form &amp; slot review</span>
                  </div>
                </div>

                {/* Group 1: Passport Services */}
                {showPassport && (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#F5F6F8] border border-[#E2E8F0] text-[#0B3A75]">
                          <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Group 1 · Passport Services</span>
                        </span>
                        <h2 className="text-2xl font-extrabold text-[#0B3A75]">
                          Passport Seva &amp; MEA Passport Categories
                        </h2>
                      </div>
                      <p className="text-xs text-[#555555]">
                        Govt fee rates effective w.e.f. 1 July 2026 under Gazette Notification G.S.R. 516(E).
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      {PASSPORT_SERVICES_CARDS.map((item) => (
                        <ServiceChargeCard
                          key={item.id}
                          item={item}
                          onUpload={actions.openWizard}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Group 2: Allied & Local Desk */}
                {showAllied && (
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#D4AF37]/50 text-[#0B3A75]">
                          <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Group 2 · Allied &amp; Local Desk</span>
                        </span>
                        <h2 className="text-2xl font-extrabold text-[#0B3A75]">
                          Apostille, Gazette, Aadhaar, PAN, Voter ID &amp; Haryana Certificates
                        </h2>
                      </div>
                      <p className="text-xs text-[#555555]">
                        Independent documentation support; verify statutory portal fees via the official link inside each card.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      {ALLIED_DESK_CARDS.map((item) => (
                        <ServiceChargeCard
                          key={item.id}
                          item={item}
                          onUpload={actions.openWizard}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* 2. Official Government Fee Reference Table */}
            <section
              id="official-govt-fees"
              className="w-full bg-[#F5F6F8] border-y border-[#E2E8F0] py-10 sm:py-12 scroll-mt-24"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[#0B3A75]">
                      Statutory MEA Charges · G.S.R. 516(E)
                    </span>
                    <h2 className="text-2xl font-extrabold text-[#0B3A75]">
                      Official Passport Seva Government Fees (w.e.f. 1 July 2026)
                    </h2>
                  </div>
                  <a
                    href="https://egazette.nic.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FFFFFF] hover:border-[#0B3A75] border border-[#E2E8F0] text-[#0B3A75] text-xs font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
                  >
                    <Calculator className="w-4 h-4" aria-hidden="true" />
                    <span>Verify Gazette G.S.R. 516(E)</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] overflow-x-auto shadow-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FAF7F2] border-b border-[#E2E8F0] text-[11px] font-bold uppercase tracking-wider text-[#0B3A75]">
                        <th className="py-3.5 px-4 sm:px-6">Application Category</th>
                        <th className="py-3.5 px-4 sm:px-6">Normal Scheme (Govt Fee)</th>
                        <th className="py-3.5 px-4 sm:px-6">Tatkaal Scheme (Govt Fee)</th>
                        <th className="py-3.5 px-4 sm:px-6">Our Service Charge</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] text-xs sm:text-sm text-[#333333]">
                      {GOVT_FEES_TABLE.map((row) => (
                        <tr key={row.category} className="hover:bg-[#F5F6F8]/60">
                          <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#0B3A75]">
                            {row.category}
                          </td>
                          <td className="py-3.5 px-4 sm:px-6 font-bold">{row.normalFee}</td>
                          <td className="py-3.5 px-4 sm:px-6 font-bold">{row.tatkaalFee}</td>
                          <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#0B3A75]">
                            {row.serviceCharge}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] flex items-start gap-2.5 text-xs text-[#555555] leading-relaxed">
                  <Info className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <p className="text-[#333333] font-medium">
                      Statutory government fees effective as per official notifications (Passport: G.S.R. 516(E) w.e.f. 1 July 2026). Paid directly on the official portal and non-refundable. Private consultancy only; no guarantee of approval or slot.
                    </p>
                    <p>
                      Verify official Passport Seva fees directly on{" "}
                      <a
                        href="https://www.passportindia.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B3A75] font-semibold underline"
                      >
                        passportindia.gov.in
                      </a>{" "}
                      or review the Gazette of India notification on{" "}
                      <a
                        href="https://egazette.nic.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0B3A75] font-semibold underline"
                      >
                        egazette.nic.in
                      </a>
                      .
                    </p>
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

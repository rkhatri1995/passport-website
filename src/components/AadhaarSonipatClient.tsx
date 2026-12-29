"use client";

import React, { useState } from "react";
import Link from "next/link";
import SitePageShell from "@/components/SitePageShell";
import Footer from "@/components/Footer";
import { BUSINESS_CONFIG } from "@/lib/businessConfig";
import {
  Baby,
  MapPin,
  Smartphone,
  UserPen,
  Fingerprint,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Phone,
  ShieldCheck,
  Clock,
  Star,
  ArrowRight,
  ChevronDown,
  Info,
} from "lucide-react";

interface AadhaarServiceCard {
  id: string;
  number: string;
  title: string;
  badge?: string;
  description: string;
  icon: React.ElementType;
  documents: { heading?: string; items: string[] }[];
  officialUrl: string;
  officialLabel: string;
  whatsappText: string;
}

const AADHAAR_SERVICES: AadhaarServiceCard[] = [
  {
    id: "baal-aadhaar",
    number: "01",
    title: "Newborn Baby Aadhaar (Below 5 Years / Baal Aadhaar)",
    badge: "Below 5 Years",
    description:
      "Enrolment document guidance for infants and toddlers under 5 years linked to a parent or guardian's Aadhaar.",
    icon: Baby,
    documents: [
      {
        items: [
          "Birth Certificate issued by Municipal Corporation / Registrar of Births & Deaths",
          "Aadhaar of at least one parent / legal guardian (HoF authentication)",
          "Baby's facial photograph (no fingerprints or iris scans are captured below age 5)",
        ],
      },
    ],
    officialUrl: "https://uidai.gov.in",
    officialLabel: "uidai.gov.in",
    whatsappText:
      "Hello The Passports Experts, I need guidance for Newborn Baby Aadhaar (Baal Aadhaar) in Sonipat. Please share details.",
  },
  {
    id: "address-update",
    number: "02",
    title: "Address Update",
    badge: "PoA & HoF",
    description:
      "Checklist review and form assistance for updating your residential address using a valid Proof of Address or Head of Family (HoF) route.",
    icon: MapPin,
    documents: [
      {
        heading: "Standard Proof of Address (any one valid document)",
        items: [
          "Passport, Voter ID, Driving Licence, or Ration Card",
          "Bank / Post Office Passbook or Account Statement",
          "Electricity, Water, Gas, or Landline bill from the last 3 months",
          "Registered Rent / Lease Agreement, Property Tax Receipt, or Govt address letter",
        ],
      },
      {
        heading: "HoF-Based Address Update (alternative)",
        items: [
          "Head of Family (HoF) Aadhaar card",
          "Valid Proof of Relationship document + HoF consent",
        ],
      },
    ],
    officialUrl: "https://myaadhaar.uidai.gov.in",
    officialLabel: "myaadhaar.uidai.gov.in",
    whatsappText:
      "Hello The Passports Experts, I need help with Aadhaar Address Update in Sonipat. Please share details.",
  },
  {
    id: "mobile-email-update",
    number: "03",
    title: "Mobile Number & Email Update",
    badge: "No Document Needed",
    description:
      "Guidance on linking or updating your active mobile number and email address for OTP, e-Aadhaar, and Passport Seva verification.",
    icon: Smartphone,
    documents: [
      {
        items: [
          "No supporting document required",
          "Physical presence and biometric verification at the authorised centre (or official app route where applicable)",
        ],
      },
    ],
    officialUrl: "https://myaadhaar.uidai.gov.in",
    officialLabel: "myaadhaar.uidai.gov.in",
    whatsappText:
      "Hello The Passports Experts, I need guidance for Aadhaar Mobile Number / Email Update in Sonipat. Please share details.",
  },
  {
    id: "name-dob-gender-update",
    number: "04",
    title: "Name, Date of Birth (DOB) & Gender Update",
    badge: "PoI / PoB",
    description:
      "Careful document alignment before submission so your Aadhaar particulars match your Passport, PAN, and school certificates.",
    icon: UserPen,
    documents: [
      {
        heading: "Name (Proof of Identity — PoI)",
        items: [
          "Passport, Voter ID, PAN Card, Driving Licence, or Govt / PSU Photo ID",
          "Gazette Notification (for major name change)",
        ],
      },
      {
        heading: "Date of Birth (Proof of Birth — PoB)",
        items: [
          "Birth Certificate or 10th / SSLC Board Certificate / Marksheet",
          "Passport, PAN Card, or Govt / PSU Photo ID with DOB",
        ],
      },
      {
        heading: "Gender",
        items: ["As per official UIDAI update guidelines"],
      },
    ],
    officialUrl: "https://uidai.gov.in",
    officialLabel: "uidai.gov.in",
    whatsappText:
      "Hello The Passports Experts, I need help with Aadhaar Name / DOB / Gender Update in Sonipat. Please share details.",
  },
  {
    id: "mbu-update",
    number: "05",
    title: "Free Mandatory Biometric Updates (MBU)",
    badge: "Free Ages 5–17",
    description:
      "Mandatory at ages 5 and 15; free for ages 5–17 till 30 September 2027 per UIDAI.",
    icon: Fingerprint,
    documents: [
      {
        items: [
          "Existing Aadhaar card / letter of the child",
          "Mandatory physical presence of the child at an authorised centre (fresh photo, fingerprints, and iris scans)",
          "Mandatory at ages 5 and 15 — free for ages 5–17 till 30 September 2027 per UIDAI",
        ],
      },
    ],
    officialUrl: "https://uidai.gov.in",
    officialLabel: "uidai.gov.in",
    whatsappText:
      "Hello The Passports Experts, I need guidance for Free Mandatory Biometric Updates (MBU) for a child in Sonipat. Please share details.",
  },
];

export interface AadhaarFaqItem {
  q: string;
  a: string;
}

export default function AadhaarSonipatClient({
  faqs,
}: {
  faqs: AadhaarFaqItem[];
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <SitePageShell
      shellClassName="home-uidai"
      whatsappContext="Hello The Passports Experts, I need guidance for Aadhaar card services in Sonipat. Please share details."
    >
      {(actions) => (
        <>
          <main className="home-uidai flex-1 bg-[#FFFFFF] text-[#333333]">
            {/* Hero Section */}
            <section className="w-full bg-[#F5F6F8] border-b border-[#E2E8F0] py-10 sm:py-14">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#555555]">
                  <Link href="/" className="hover:text-[#0B3A75] hover:underline">
                    Home
                  </Link>{" "}
                  /{" "}
                  <Link
                    href="/passport-agent-sonipat"
                    className="hover:text-[#0B3A75] hover:underline"
                  >
                    Sonipat Hub
                  </Link>{" "}
                  / <span className="text-[#0B3A75] font-bold">Aadhaar Services Sonipat</span>
                </nav>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="space-y-3 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#D4AF37]/50 text-[11px] font-bold uppercase tracking-wider text-[#0B3A75]">
                        <MapPin className="w-3.5 h-3.5 text-[#0B3A75]" aria-hidden="true" />
                        <span>Model Town · Near POPSK Sonipat</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[11px] font-bold text-[#0B3A75]">
                        <Star className="w-3.5 h-3.5 fill-[#FDB913] text-[#FDB913]" aria-hidden="true" />
                        <span>{BUSINESS_CONFIG.ratingBadgeShort}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E2E8F0] text-[11px] font-bold text-[#0B3A75]">
                        <Clock className="w-3.5 h-3.5 text-[#0B3A75]" aria-hidden="true" />
                        <span>{BUSINESS_CONFIG.hoursText}</span>
                      </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#0B3A75] tracking-tight leading-tight">
                      Aadhaar Card Services in Sonipat — Model Town, Near POPSK
                    </h1>
                    <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                      Document checklist pre-audit and step-by-step guidance for Baal Aadhaar, address updates, mobile/email linking, demographic corrections, and mandatory biometric updates for children.
                    </p>
                  </div>

                  {/* Hero CTAs */}
                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <a
                      href={`https://wa.me/${BUSINESS_CONFIG.phoneDigits}?text=${encodeURIComponent(
                        "Hello The Passports Experts, I need guidance for Aadhaar Card Services in Sonipat. Please share details."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Contact on WhatsApp</span>
                    </a>
                    <a
                      href={`tel:+${BUSINESS_CONFIG.phoneDigits}`}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F4EFE6] border border-[#D4AF37]/60 text-[#0B3A75] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call 7082942901</span>
                    </a>
                  </div>
                </div>

                {/* Compliance Disclaimer Strip */}
                <div className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] p-3.5 sm:p-4 flex items-start gap-2.5 text-xs text-[#475569] leading-relaxed">
                  <Info className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <strong className="text-[#0B3A75]">Disclaimer:</strong> Private consultancy assisting with documentation &amp; guidance. Not affiliated with UIDAI or any government office. Official biometric capture takes place at authorised Aadhaar centres / ASKs.
                  </p>
                </div>
              </div>
            </section>

            {/* 5 Official UIDAI Service Cards */}
            <section className="w-full py-10 sm:py-14 bg-[#FFFFFF]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#F5F6F8] border border-[#E2E8F0] text-[#0B3A75]">
                      Official UIDAI Document Checklists
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3A75]">
                      5 Aadhaar Services We Guide You On in Sonipat
                    </h2>
                  </div>
                  <p className="text-xs text-[#555555] max-w-sm">
                    Contact on WhatsApp / Call for details about documentation, appointments, and current timelines.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {AADHAAR_SERVICES.map((service) => {
                    const Icon = service.icon;
                    const waUrl = `https://wa.me/${BUSINESS_CONFIG.phoneDigits}?text=${encodeURIComponent(
                      service.whatsappText
                    )}`;

                    return (
                      <article
                        key={service.id}
                        className={`rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75]/45 p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5 transition-colors ${
                          service.id === "mbu-update" ? "lg:col-span-2" : ""
                        }`}
                      >
                        <div className="space-y-4">
                          {/* Card Header */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <div className="w-11 h-11 rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] flex items-center justify-center shrink-0">
                                <Icon className="w-5 h-5 text-[#0B3A75]" aria-hidden="true" />
                              </div>
                              <div>
                                <div className="text-[11px] font-bold uppercase tracking-wider text-[#555555]">
                                  Service {service.number}
                                </div>
                                <h3 className="text-lg font-extrabold text-[#0B3A75] leading-snug">
                                  {service.title}
                                </h3>
                              </div>
                            </div>
                            {service.badge && (
                              <span className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#D4AF37]/50 text-[#0B3A75] text-[11px] font-bold">
                                {service.badge}
                              </span>
                            )}
                          </div>

                          <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                            {service.description}
                          </p>

                          {/* Official Documents Required Box */}
                          <div className="rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] p-4 space-y-3">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                              Official Documents Required
                            </div>
                            <div className="space-y-3">
                              {service.documents.map((group, gi) => (
                                <div key={gi} className="space-y-1.5">
                                  {group.heading && (
                                    <div className="text-xs font-bold text-[#0F172A]">
                                      {group.heading}
                                    </div>
                                  )}
                                  <ul className="space-y-1.5">
                                    {group.items.map((doc) => (
                                      <li
                                        key={doc}
                                        className="flex items-start gap-2 text-xs sm:text-[13px] text-[#0F172A] leading-relaxed"
                                      >
                                        <CheckCircle2
                                          className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5"
                                          aria-hidden="true"
                                        />
                                        <span>{doc}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>

                            <a
                              href={service.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B3A75] underline hover:text-[#082B57] w-fit"
                            >
                              <span>Verify on {service.officialLabel}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </a>
                          </div>
                        </div>

                        {/* CTA Footer */}
                        <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2.5">
                          <span className="text-xs font-medium text-[#555555]">
                            Contact on WhatsApp / Call for details
                          </span>
                          <div className="flex flex-wrap gap-2">
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>WhatsApp</span>
                            </a>
                            <a
                              href={`tel:+${BUSINESS_CONFIG.phoneDigits}`}
                              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F4EFE6] border border-[#D4AF37]/60 text-[#0B3A75] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                            >
                              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Call Now</span>
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Office Details + Cross-Links */}
            <section className="w-full bg-[#F5F6F8] border-y border-[#E2E8F0] py-10 sm:py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-6 space-y-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#D4AF37]/50 text-[#0B3A75]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0B3A75]" aria-hidden="true" />
                    <span>Visit Our Sonipat Desk</span>
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#0B3A75]">
                    The Passports Experts — Model Town, Sonipat
                  </h2>
                  <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                    Private documentation consultancy helping residents across Sonipat, Kundli, Murthal, Rai, Ganaur, and Gohana align Aadhaar records smoothly before passport or certificate applications.
                  </p>

                  <div className="rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] p-4 space-y-2 text-xs sm:text-sm text-[#0F172A]">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{BUSINESS_CONFIG.fullAddress}</span>
                    </div>
                    <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                      <a
                        href={`tel:+${BUSINESS_CONFIG.phoneDigits}`}
                        className="inline-flex items-center gap-1.5 font-bold text-[#0B3A75] hover:underline"
                      >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span>7082942901</span>
                      </a>
                      <span className="inline-flex items-center gap-1.5 text-[#475569] font-medium">
                        <Clock className="w-4 h-4 text-[#0B3A75]" aria-hidden="true" />
                        <span>{BUSINESS_CONFIG.hoursText}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#475569] font-medium">
                        <Star className="w-4 h-4 fill-[#FDB913] text-[#FDB913]" aria-hidden="true" />
                        <span>{BUSINESS_CONFIG.ratingBadgeShort}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Useful Internal Links */}
                <div className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <h2 className="text-lg font-extrabold text-[#0B3A75]">
                      Related Services &amp; Pages
                    </h2>
                    <div className="space-y-2.5">
                      <Link
                        href="/passport-agent-sonipat"
                        className="p-3.5 rounded-xl bg-[#F5F6F8] hover:bg-[#FAF7F2] border border-[#E2E8F0] hover:border-[#D4AF37]/60 flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="text-xs font-extrabold text-[#0B3A75]">
                            Passport Agent in Sonipat
                          </div>
                          <div className="text-[11px] text-[#555555]">
                            Fresh, Renewal, Tatkaal &amp; POPSK desk support
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                      </Link>

                      <Link
                        href="/charges"
                        className="p-3.5 rounded-xl bg-[#F5F6F8] hover:bg-[#FAF7F2] border border-[#E2E8F0] hover:border-[#D4AF37]/60 flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="text-xs font-extrabold text-[#0B3A75]">
                            Charges &amp; Official Fee Schedule
                          </div>
                          <div className="text-[11px] text-[#555555]">
                            See separated official portal &amp; assistance tables
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                      </Link>

                      <Link
                        href="/"
                        className="p-3.5 rounded-xl bg-[#F5F6F8] hover:bg-[#FAF7F2] border border-[#E2E8F0] hover:border-[#D4AF37]/60 flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="text-xs font-extrabold text-[#0B3A75]">
                            Back to Home
                          </div>
                          <div className="text-[11px] text-[#555555]">
                            Explore all passport &amp; document services
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#555555] leading-relaxed">
                    Private consultancy assisting with documentation &amp; guidance. Not affiliated with UIDAI or any government office. Official biometric capture takes place at authorised Aadhaar centres / ASKs.
                  </p>
                </div>
              </div>
            </section>

            {/* FAQs Section */}
            <section className="w-full py-10 sm:py-14 bg-[#FFFFFF]">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="text-center space-y-1.5">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#F5F6F8] border border-[#E2E8F0] text-[#0B3A75]">
                    Frequently Asked Questions
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3A75]">
                    Aadhaar Services in Sonipat — FAQs
                  </h2>
                </div>

                <div className="space-y-3">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.q}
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
                            {faq.q}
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
                              {faq.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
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

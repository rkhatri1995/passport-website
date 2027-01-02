"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GOOGLE_WRITE_REVIEW_URL } from "@/lib/businessConfig";
import {
  MapPin,
  CheckCircle2,
  Calendar,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  FileCheck2,
  Zap,
  RefreshCw,
  Baby,
  ShieldAlert,
  UserCheck,
  BookOpen,
  HelpCircle,
  Factory,
  Building2,
  Landmark,
  FileText,
  Users,
} from "lucide-react";
import SitePageShell from "@/components/SitePageShell";
import GoogleReviewBanner from "@/components/GoogleReviewBanner";
import { FooterSocialLinks, BackToTopButton } from "@/components/FooterExtras";
import {
  SONIPAT_PLACES,
  DEFAULT_SONIPAT_FAQS,
  type SonipatPlace,
  type SonipatFaqItem,
} from "@/data/sonipatPlaces";

export type { SonipatFaqItem };

interface SonipatTemplateProps {
  faqs?: SonipatFaqItem[];
  place?: SonipatPlace;
}

const SONIPAT_SERVICES = [
  {
    title: "Fresh / New Passport",
    desc: "First-time applications, document pre-audit & POPSK slot booking.",
    topic: "Fresh / New Passport",
    icon: FileCheck2,
  },
  {
    title: "Tatkaal Passport (Urgent)",
    desc: "Priority file vetting & fastest available Tatkaal appointment scheduling.",
    topic: "Tatkaal Passport",
    icon: Zap,
  },
  {
    title: "Passport Renewal / Re-issue",
    desc: "Expiring, full booklet, or damaged passport renewal with zero-defect checks.",
    topic: "Passport Renewal / Re-issue",
    icon: RefreshCw,
  },
  {
    title: "Minor / Newborn Passport",
    desc: "Annexure D preparation, parent consent affidavits & fast counter guidance.",
    topic: "Minor / Newborn Passport",
    icon: Baby,
  },
  {
    title: "Lost / Duplicate Passport",
    desc: "FIR/NCR documentation, Annexure F & re-issue clearance.",
    topic: "Lost / Duplicate Passport",
    icon: ShieldAlert,
  },
  {
    title: "Name / Address Change & ECNR",
    desc: "Spelling mismatch fixes, Central Gazette notification & ECNR stamp assistance.",
    topic: "Name / Address Change & ECNR",
    icon: UserCheck,
  },
];

const DOCUMENT_TIMELINE_ROWS = [
  {
    service: "Normal Fresh / Renewal",
    timeline: "7–15 Working Days (post-PV)",
    docs: "Aadhaar Card, PAN / Voter ID, 10th Marksheet (for ECNR), Old Passport (for Renewal)",
  },
  {
    service: "Tatkaal (Urgent)",
    timeline: "1–3 Working Days",
    docs: "Any 3 of 13 MEA-approved documents (Aadhaar, PAN, Voter ID, Driving License, Bank Passbook, etc.)",
  },
  {
    service: "Minor (<15 Yrs)",
    timeline: "5–10 Working Days",
    docs: "Birth Certificate, Both Parents' Passports, Annexure D (joint parent consent)",
  },
  {
    service: "Name / Surname Correction",
    timeline: "2–4 Weeks (with Gazette)",
    docs: "2 Newspaper Publications, Central Gazette Notification, Affidavit & Supporting IDs",
  },
];

const SONIPAT_CLUSTERS = [
  {
    title: "Central Sonipat & Core HUDA",
    areas:
      "Model Town (beside POPSK), Sector 12, Sector 13, Sector 14, Sector 15, Sector 23, Adarsh Nagar.",
  },
  {
    title: "GT Road / NH-44 & Highway Belt",
    areas:
      "Sector 7, Sector 8, Sector 26, Sector 27, Murthal, Bahalgarh, Gohana Road, Rohtak Road.",
  },
  {
    title: "Education City & NCR Border",
    areas:
      "Sectors 33–35 (Jindal Global City / RGEC), Rai, Kundli / TDI City, Ganaur.",
  },
];

const HELPFUL_GUIDES = [
  {
    title: "Document Checklist",
    desc: "Complete Fresh, Renewal, Minor, Tatkaal & ECNR document requirements.",
    href: "/passport-document-checklist",
  },
  {
    title: "Tatkaal vs. Normal (3-of-13 Rule)",
    desc: "Official 13-document MEA list, eligibility & fast-track timelines.",
    href: "/tatkaal-3-out-of-13-documents-rule",
  },
  {
    title: "Name Change, Gazette & Annexures",
    desc: "Required affidavits, Annexure C–J formats & spelling mismatch fixes.",
    href: "/passport-annexures",
  },
];

const SONIPAT_PSK_LIST = [
  "POPSK Sonipat, Head Post Office",
  "PSK Ambala / RPO Chandigarh Liaison",
  "PSK Jhandewalan (Tatkaal)",
  "PSK Shalimar Place, Delhi",
];

const SONIPAT_MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2000!2d77.02605565355395!3d28.986896510506625!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390db1eb02ce6be7%3A0x368787778138b9f3!2sThe%20Passports%20Experts!5e0!3m2!1sen!2sin!4v1795449017817!5m2!1sen!2sin";

const INDUSTRIAL_PLACES = SONIPAT_PLACES.filter(
  (p) => p.category === "Industrial Estate"
);
const URBAN_PLACES = SONIPAT_PLACES.filter(
  (p) => p.category === "Urban Sector & Locality"
);
const NANGAL_PLACES = SONIPAT_PLACES.filter(
  (p) => p.category === "Nangal Village"
);

const TEHSIL_GROUPS = [
  "Sonipat Tehsil",
  "Rai Sub-Tehsil",
  "Ganaur Tehsil",
  "Gohana Tehsil",
  "Khanpur Kalan Sub-Tehsil",
  "Kharkhoda Tehsil",
].map((unit) => ({
  unit,
  places: SONIPAT_PLACES.filter(
    (p) => p.category === "Tehsil Village" && p.tehsilOrZone === unit
  ),
}));

type DirectoryTabId = "industrial" | "urban" | "tehsils";

function getNearbyPlaces(current: SonipatPlace, limit = 8): SonipatPlace[] {
  const seen = new Set<string>([current.slug]);
  const picked: SonipatPlace[] = [];

  const addFrom = (candidates: SonipatPlace[]) => {
    for (const item of candidates) {
      if (picked.length >= limit) break;
      if (seen.has(item.slug)) continue;
      seen.add(item.slug);
      picked.push(item);
    }
  };

  addFrom(SONIPAT_PLACES.filter((p) => p.tehsilOrZone === current.tehsilOrZone));
  addFrom(SONIPAT_PLACES.filter((p) => p.category === current.category));
  addFrom(SONIPAT_PLACES);

  return picked;
}

export default function SonipatTemplate({
  faqs = DEFAULT_SONIPAT_FAQS,
  place,
}: SonipatTemplateProps) {
  const [mapInteractive, setMapInteractive] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeDirectoryTab, setActiveDirectoryTab] =
    useState<DirectoryTabId>("industrial");
  const [openTehsilUnit, setOpenTehsilUnit] = useState<string | null>(null);

  const areaLabel = place ? `${place.name}, ${place.tehsilOrZone}` : "Sonipat (Haryana)";
  const industrialAndZonePlaces = [...INDUSTRIAL_PLACES, ...NANGAL_PLACES];
  const totalTehsilVillages = TEHSIL_GROUPS.reduce(
    (sum, grp) => sum + grp.places.length,
    0
  );
  const nearbyPlaces = place ? getNearbyPlaces(place, 8) : [];

  return (
    <SitePageShell whatsappContext={`Hi, I need passport guidance in ${areaLabel}.`}>
      {({ openWizard }) => (
        <>
          <main className="flex-1">
            {/* 1. Hero Section */}
            <section className="pt-8 sm:pt-12 pb-10 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="max-w-4xl mx-auto text-center space-y-4">
                {place && (
                  <nav
                    aria-label="Breadcrumb"
                    className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-[#94A3B8] pb-1"
                  >
                    <Link href="/" className="hover:text-[#F3D078] transition-colors">
                      Home
                    </Link>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <Link
                      href="/passport-agent-sonipat"
                      className="hover:text-[#F3D078] transition-colors"
                    >
                      Sonipat
                    </Link>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="text-[#F3D078] font-semibold">{place.name}</span>
                  </nav>
                )}

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(212,175,55,0.10)] border border-[rgba(212,175,55,0.40)] text-[#F3D078] text-xs font-semibold tracking-[0.08em] uppercase">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#F3D078] shadow-[0_0_6px_rgba(243,208,120,0.85)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {place
                      ? `WALK-IN DESK • ${place.name.toUpperCase()}`
                      : "WALK-IN DESK • SONIPAT"}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-[#F8FAFC] tracking-tight leading-tight uppercase">
                  {place
                    ? `Passport Agent in ${place.name}, ${place.tehsilOrZone}`
                    : "Trusted Passport Agent in Sonipat (Private Consultant)"}
                </h1>

                <div className="space-y-2 max-w-2xl mx-auto">
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed font-medium">
                    {place
                      ? `Serving ${place.name} (${place.category}) in ${place.tehsilOrZone} from our Model Town POPSK headquarters. Fast-track assistance for Fresh, Renewal, Tatkaal, Minor & complex passport clearances.`
                      : "Headquarters right beside the Sonipat POPSK in Model Town. Fast-track assistance for Fresh, Renewal, Tatkaal, Minor & complex passport clearances."}
                  </p>
                  {place && (
                    <p className="text-xs sm:text-sm text-[#F3D078] font-medium">
                      Local Context: {place.details}
                    </p>
                  )}
                  <p className="text-xs text-[#94A3B8] font-medium">
                    Also assisting with PAN, Aadhaar updates, Birth Certificates &amp; Legal Affidavits.
                  </p>
                </div>

                {/* Trust Badge & CTAs */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={GOOGLE_WRITE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Leave a Google Review"
                    aria-label="Write a Google Review for The Passports Experts"
                    className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] hover:border-[rgba(245,208,97,0.5)] text-xs font-bold text-[#F8FAFC] shadow-xs cursor-pointer hover:opacity-85 transition-opacity"
                  >
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    <span className="text-[#F5D061]">4.8★</span>
                    <span>(506+ Reviews)</span>
                  </a>

                  <Link
                    href="/book-call"
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-bold shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                    style={{
                      background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                      color: "#071122",
                    }}
                  >
                    <Calendar className="w-4 h-4 shrink-0" style={{ color: "#071122" }} aria-hidden="true" />
                    <span>Book a Call</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => openWizard(`Passport Assistance in ${areaLabel}`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#0F213E] hover:bg-[#13294B] text-[#F8FAFC] border-[1.5px] border-[rgba(243,208,120,0.65)] text-xs font-bold shadow-md transition-colors cursor-pointer"
                  >
                    <span>Apply Now</span>
                  </button>
                </div>
              </div>
            </section>

            {/* 2. Sonipat Office & Standard Roadmap Map (65% Info / 35% Map) */}
            <section className="py-8 sm:py-10 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-[1.85fr_1fr] gap-7 items-stretch">
                <div className="flex flex-col justify-between">
                  <div className="p-6 sm:p-8 rounded-3xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] shadow-xl space-y-4 h-full flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(212,175,55,0.10)] border border-[rgba(212,175,55,0.40)] text-[#F3D078] text-[11px] font-semibold tracking-[0.08em] uppercase">
                        <MapPin className="w-3.5 h-3.5 text-[#F3D078] shrink-0" aria-hidden="true" />
                        <span>SONIPAT OFFICE</span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-black text-[#F8FAFC]">
                        Visit Our Sonipat Office
                      </h2>

                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                        {place
                          ? `Serving applicants from ${place.name} (${place.tehsilOrZone}). Walk in for on-the-spot document verification, Tatkaal slot booking, and error-free file submission.`
                          : "Walk in for on-the-spot document verification, Tatkaal slot booking, and error-free file submission."}
                      </p>

                      <div className="p-3 rounded-xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.22)] text-xs text-[#CBD5E1]">
                        <span className="font-mono text-[10px] text-[#94A3B8] uppercase font-bold block mb-0.5">
                          OFFICE ADDRESS:
                        </span>
                        <span className="font-medium text-[#F8FAFC]">
                          Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001
                        </span>
                      </div>

                      <div className="pt-1">
                        <div className="text-[11px] font-mono font-bold text-[#94A3B8] uppercase tracking-wider mb-2">
                          SUPPORTED POPSK &amp; RPO CENTERS:
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {SONIPAT_PSK_LIST.map((psk) => (
                            <div
                              key={psk}
                              className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.2)] text-xs font-semibold text-[#F8FAFC]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#F5D061] shrink-0" aria-hidden="true" />
                              <span>{psk}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[rgba(212,175,55,0.22)] flex items-center gap-3">
                      <a
                        href={`https://wa.me/917082942901?text=${encodeURIComponent(
                          `Hello The Passports Experts, I am located in ${areaLabel} and need assistance.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Chat on WhatsApp"
                        aria-label="Chat on WhatsApp"
                        className="w-[44px] h-[44px] rounded-[10px] bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shrink-0 shadow-xs transition-all duration-200 hover:brightness-105"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="w-5 h-5 fill-current text-white"
                          aria-hidden="true"
                        >
                          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.328-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.312.609-.391.813-.391.203 0 .406 0 .594.016.188.016.453-.078.703.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.391-.422.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.703.797 2 .953.297.156.484.219.563.344.078.125.078.734-.172 1.438Z" />
                        </svg>
                      </a>

                      <Link
                        href="/book-call"
                        className="flex-1 min-h-[44px] py-2.5 px-5 rounded-[10px] font-bold text-xs flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 shadow-md"
                        style={{
                          background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                          color: "#071122",
                        }}
                      >
                        <Calendar className="w-4 h-4 shrink-0" style={{ color: "#071122" }} aria-hidden="true" />
                        <span>Book a Call</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Standard Roadmap Google Map with click-to-interact */}
                <div className="rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.12)] shadow-xl bg-[#0B1D3A] flex flex-col justify-between min-h-[280px] lg:min-h-0 h-full">
                  <div
                    onClick={() => setMapInteractive(true)}
                    onMouseLeave={() => setMapInteractive(false)}
                    className="w-full h-full min-h-[280px] lg:min-h-full relative cursor-pointer"
                  >
                    <iframe
                      src={SONIPAT_MAP_EMBED_URL}
                      width="100%"
                      height="100%"
                      className={`w-full h-full min-h-[280px] lg:min-h-full border-0 block ${
                        mapInteractive ? "pointer-events-auto" : "pointer-events-none"
                      }`}
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      title="The Passports Experts Sonipat Map"
                    />
                    {!mapInteractive && (
                      <div className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#060B14]/85 border border-[rgba(212,175,55,0.35)] text-[11px] font-semibold text-[#F3D078] shadow-md">
                        Click map to zoom &amp; pan
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Clickable "Passport Services in Sonipat" (3x2 Lead Trigger Grid) */}
            <section className="py-8 sm:py-10 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl font-black text-[#F8FAFC] tracking-tight">
                  {place ? `Passport Services in ${place.name}` : "Passport Services in Sonipat"}
                </h2>
                <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                  Select a service to connect with our Model Town POPSK desk via WhatsApp or a quick call.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                {SONIPAT_SERVICES.map((srv) => {
                  const Icon = srv.icon;
                  const waText = `Hi, I need ${srv.topic} assistance in ${areaLabel}.`;
                  const waHref = `https://wa.me/917082942901?text=${encodeURIComponent(waText)}`;
                  return (
                    <div
                      key={srv.title}
                      className="group p-5 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] hover:border-[rgba(245,208,97,0.6)] flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                    >
                      <div className="space-y-2.5">
                        <div className="w-10 h-10 rounded-xl bg-[#13294B] border border-[rgba(212,175,55,0.28)] flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[#F5D061]" aria-hidden="true" />
                        </div>
                        <h3 className="text-base font-extrabold text-[#F8FAFC]">
                          {srv.title}
                        </h3>
                        <p className="text-xs text-[#CBD5E1] leading-relaxed">
                          {srv.desc}
                        </p>
                      </div>

                      <div className="pt-[14px] border-t border-[rgba(255,255,255,0.08)] flex items-center justify-between gap-3">
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Chat on WhatsApp"
                          aria-label={`Chat on WhatsApp about ${srv.title}`}
                          className="w-[38px] h-[38px] rounded-[10px] bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shrink-0 shadow-xs transition-all duration-200 hover:brightness-105"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="w-5 h-5 fill-current text-white"
                            aria-hidden="true"
                          >
                            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.328-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.312.609-.391.813-.391.203 0 .406 0 .594.016.188.016.453-.078.703.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.391-.422.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.703.797 2 .953.297.156.484.219.563.344.078.125.078.734-.172 1.438Z" />
                          </svg>
                        </a>

                        <Link
                          href="/book-call"
                          className="px-3.5 py-2 min-h-[38px] rounded-[10px] bg-[#13294B] border border-[rgba(212,175,55,0.45)] text-[#F3D078] hover:bg-[#D4AF37] hover:text-[#071122] hover:border-[#F5D061] text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-200 whitespace-nowrap"
                        >
                          <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Book a Call</span>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3B. Essential Documents in Sonipat (Highlighted on Main Hub) */}
            {!place && (
              <section className="py-6 sm:py-8 px-4 sm:px-8 max-w-7xl mx-auto">
                <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-[#F8FAFC] tracking-tight">
                      Essential Documents in Sonipat
                    </h2>
                    <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                      Dedicated Model Town desk assistance for high-demand family &amp; identity registrations before your passport application.
                    </p>
                  </div>
                </div>

                {/* Top 2 Highlighted Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                  <Link
                    href="/sonipat/newborn-baby-aadhaar-card"
                    className="group p-6 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.38)] hover:border-[#F5D061] flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-10 h-10 rounded-xl bg-[#13294B] border border-[rgba(212,175,55,0.35)] flex items-center justify-center">
                          <Baby className="w-5 h-5 text-[#F5D061]" aria-hidden="true" />
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-[rgba(212,175,55,0.12)] border border-[rgba(212,175,55,0.38)] text-[10px] font-mono font-bold uppercase tracking-wider text-[#F3D078]">
                          UNDER 5 YEARS • NO BIOMETRICS
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#F8FAFC]">
                        Newborn Baby Aadhaar Card (Baal Aadhaar)
                      </h3>
                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                        Zero fingerprint or iris biometrics until age 5. Hospital birth certificate &amp; parent Aadhaar pre-audit in Sonipat so spellings align with future child passports.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5D061]">
                      <span>View Documents &amp; Process</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>

                  <Link
                    href="/sonipat/marriage-certificate"
                    className="group p-6 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.38)] hover:border-[#F5D061] flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-10 h-10 rounded-xl bg-[#13294B] border border-[rgba(212,175,55,0.35)] flex items-center justify-center">
                          <Users className="w-5 h-5 text-[#F5D061]" aria-hidden="true" />
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-[rgba(212,175,55,0.12)] border border-[rgba(212,175,55,0.38)] text-[10px] font-mono font-bold uppercase tracking-wider text-[#F3D078]">
                          NORMAL &amp; URGENT FILING
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#F8FAFC]">
                        Marriage Certificate Registration
                      </h3>
                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                        Haryana Marriage Certificate registration in Sonipat for spouse visas and passport spouse-name updates — covering witness rules, wedding proofs, and affidavits.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5D061]">
                      <span>View Normal vs. Urgent Guide</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </div>

                {/* Compact Other Documents Row */}
                <div className="mt-4 p-4 sm:px-5 rounded-2xl bg-[#081428] border border-[rgba(212,175,55,0.22)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#F3D078] shrink-0">
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Other Documents:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href="/book-call"
                      className="px-3 py-1.5 rounded-lg bg-[#0F213E] border border-[rgba(212,175,55,0.25)] hover:border-[#F5D061] text-xs font-semibold text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors"
                    >
                      Birth Certificate
                    </Link>
                    <Link
                      href="/police-clearance-certificate-pcc"
                      className="px-3 py-1.5 rounded-lg bg-[#0F213E] border border-[rgba(212,175,55,0.25)] hover:border-[#F5D061] text-xs font-semibold text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors"
                    >
                      PCC
                    </Link>
                    <Link
                      href="/apostille-services-india"
                      className="px-3 py-1.5 rounded-lg bg-[#0F213E] border border-[rgba(212,175,55,0.25)] hover:border-[#F5D061] text-xs font-semibold text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors"
                    >
                      Apostille
                    </Link>
                    <Link
                      href="/book-call"
                      className="px-3 py-1.5 rounded-lg bg-[#0F213E] border border-[rgba(212,175,55,0.25)] hover:border-[#F5D061] text-xs font-semibold text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors"
                    >
                      PAN / ID Assistance
                    </Link>
                    <Link
                      href="/passport-annexures"
                      className="px-3 py-1.5 rounded-lg bg-[#0F213E] border border-[rgba(212,175,55,0.25)] hover:border-[#F5D061] text-xs font-semibold text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors"
                    >
                      Annexures &amp; Affidavits
                    </Link>
                  </div>
                </div>
              </section>
            )}

            {/* 4. Quick Document & Timeline Guide */}
            <section className="py-8 sm:py-10 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="mb-5">
                <h2 className="text-2xl sm:text-3xl font-black text-[#F8FAFC] tracking-tight">
                  Quick Document &amp; Timeline Guide
                </h2>
                <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                  Overview of standard processing windows and mandatory documents for {place ? place.name : "Sonipat"} applicants.
                </p>
              </div>

              <div className="hidden sm:block rounded-2xl overflow-hidden border border-[rgba(212,175,55,0.28)] bg-[#0F213E] shadow-lg">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#081428] border-b border-[rgba(212,175,55,0.25)]">
                        <th className="py-3.5 px-5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#F3D078]">
                          Service Type
                        </th>
                        <th className="py-3.5 px-5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#F3D078]">
                          Typical Processing
                        </th>
                        <th className="py-3.5 px-5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#F3D078]">
                          Key Documents Required
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(212,175,55,0.15)] text-xs sm:text-sm">
                      {DOCUMENT_TIMELINE_ROWS.map((row) => (
                        <tr key={row.service} className="hover:bg-[#13294B]/60 transition-colors">
                          <td className="py-3.5 px-5 font-bold text-[#F8FAFC] whitespace-nowrap">
                            {row.service}
                          </td>
                          <td className="py-3.5 px-5 font-semibold text-[#F5D061] whitespace-nowrap">
                            {row.timeline}
                          </td>
                          <td className="py-3.5 px-5 text-[#CBD5E1] leading-relaxed">
                            {row.docs}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="sm:hidden space-y-3">
                {DOCUMENT_TIMELINE_ROWS.map((row) => (
                  <div
                    key={row.service}
                    className="p-4 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#F8FAFC]">{row.service}</span>
                      <span className="text-[11px] font-semibold text-[#F5D061] shrink-0">
                        {row.timeline}
                      </span>
                    </div>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">{row.docs}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Sonipat Sectors & Areas We Serve (3 Clean Clusters) */}
            <section className="py-8 sm:py-10 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="mb-5">
                <h2 className="text-2xl sm:text-3xl font-black text-[#F8FAFC] tracking-tight">
                  Sonipat Sectors &amp; Areas We Serve
                </h2>
                <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                  Dedicated walk-in and WhatsApp document verification across all Sonipat residential sectors, highways, and NCR border hubs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                {SONIPAT_CLUSTERS.map((cluster) => (
                  <div
                    key={cluster.title}
                    className="p-5 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] space-y-2 shadow-md"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#F5D061] shrink-0" aria-hidden="true" />
                      <h3 className="text-sm sm:text-base font-extrabold text-[#F8FAFC]">
                        {cluster.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      {cluster.areas}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Full-Width Google My Business Strip */}
            <div id="sonipat-reviews">
              <GoogleReviewBanner />
            </div>

            {/* 7. On-Page Sonipat FAQs (4 Expandable Accordions with Smooth Ease) */}
            <section className="py-8 sm:py-10 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#F8FAFC] tracking-tight">
                    {place ? `${place.name} Passport FAQs` : "Sonipat Passport FAQs"}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                    Quick answers for applicants visiting our Model Town POPSK desk.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.q}
                      className={`rounded-2xl bg-[#0F213E] border transition-colors duration-300 overflow-hidden ${
                        isOpen
                          ? "border-[rgba(212,175,55,0.4)] shadow-lg"
                          : "border-[rgba(212,175,55,0.22)] hover:border-[rgba(212,175,55,0.38)]"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#13294B]/60 transition-colors"
                      >
                        <span className="text-sm sm:text-base font-bold text-[#F8FAFC]">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#F5D061] shrink-0 transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-5 pb-4 pt-2 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed border-t border-[rgba(212,175,55,0.14)]">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex justify-start sm:justify-end">
                <Link
                  href="/faqs"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#0F213E] hover:bg-[#13294B] border border-[rgba(212,175,55,0.4)] text-xs font-bold text-[#F3D078] transition-colors"
                >
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>View All Detailed Passport FAQs →</span>
                </Link>
              </div>
            </section>

            {/* 8. Sonipat Local Coverage: Compact Nearby Navigation on Sub-Pages vs Full Tabbed/Collapsible Directory on Hub */}
            {place ? (
              <section
                id="sonipat-nearby"
                className="py-6 sm:py-8 px-4 sm:px-8 max-w-7xl mx-auto"
              >
                <div className="p-5 sm:p-6 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3.5 border-b border-[rgba(212,175,55,0.16)]">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F3D078]">
                        Nearby Sonipat Coverage
                      </p>
                      <h2 className="text-base sm:text-lg font-extrabold text-[#F8FAFC] mt-0.5">
                        Areas Around {place.name} ({place.tehsilOrZone})
                      </h2>
                    </div>
                    <Link
                      href="/passport-agent-sonipat"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1D3A] hover:bg-[#13294B] border border-[rgba(212,175,55,0.4)] text-xs font-bold text-[#F3D078] transition-colors shrink-0 self-start sm:self-auto"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Back to Sonipat Passport Services Hub</span>
                    </Link>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {nearbyPlaces.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/sonipat/sonipat_places/${item.slug}`}
                        className="px-3 py-1.5 rounded-lg bg-[#0B1D3A] border border-[rgba(212,175,55,0.22)] hover:border-[#F5D061] text-xs font-semibold text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            ) : (
              <section
                id="sonipat-directory"
                className="py-8 sm:py-10 px-4 sm:px-8 max-w-7xl mx-auto"
              >
                <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-[#F8FAFC] tracking-tight">
                      Sonipat District Local Coverage Directory
                    </h2>
                    <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                      Explore dedicated passport guidance across {SONIPAT_PLACES.length} Sonipat industrial zones, urban sectors, colonies, and revenue villages.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(212,175,55,0.10)] border border-[rgba(212,175,55,0.35)] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F3D078] shrink-0 self-start sm:self-auto">
                    {SONIPAT_PLACES.length} Locations
                  </span>
                </div>

                <div className="rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] overflow-hidden">
                  {/* Category Tabs */}
                  <div
                    role="tablist"
                    aria-label="Sonipat Coverage Categories"
                    className="flex flex-wrap gap-2 p-4 sm:px-6 bg-[#081428] border-b border-[rgba(212,175,55,0.22)]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeDirectoryTab === "industrial"}
                      onClick={() => setActiveDirectoryTab("industrial")}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                        activeDirectoryTab === "industrial"
                          ? "bg-[#D4AF37] text-[#071122] border-[#F5D061]"
                          : "bg-[#0B1D3A] text-[#CBD5E1] border-[rgba(212,175,55,0.22)] hover:border-[rgba(212,175,55,0.5)] hover:text-[#F8FAFC]"
                      }`}
                    >
                      <Factory className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Industrial Areas &amp; Zones</span>
                      <span className="opacity-80">({industrialAndZonePlaces.length})</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeDirectoryTab === "urban"}
                      onClick={() => setActiveDirectoryTab("urban")}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                        activeDirectoryTab === "urban"
                          ? "bg-[#D4AF37] text-[#071122] border-[#F5D061]"
                          : "bg-[#0B1D3A] text-[#CBD5E1] border-[rgba(212,175,55,0.22)] hover:border-[rgba(212,175,55,0.5)] hover:text-[#F8FAFC]"
                      }`}
                    >
                      <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Urban Sectors &amp; Colonies</span>
                      <span className="opacity-80">({URBAN_PLACES.length})</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeDirectoryTab === "tehsils"}
                      onClick={() => setActiveDirectoryTab("tehsils")}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                        activeDirectoryTab === "tehsils"
                          ? "bg-[#D4AF37] text-[#071122] border-[#F5D061]"
                          : "bg-[#0B1D3A] text-[#CBD5E1] border-[rgba(212,175,55,0.22)] hover:border-[rgba(212,175,55,0.5)] hover:text-[#F8FAFC]"
                      }`}
                    >
                      <Landmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Tehsils &amp; Villages</span>
                      <span className="opacity-80">({totalTehsilVillages})</span>
                    </button>
                  </div>

                  {/* All 3 panels stay mounted in the DOM so every /sonipat/sonipat_places/[slug] link remains crawlable */}
                  <div className="p-4 sm:p-6">
                    {/* Panel 1: Industrial Areas & Zones */}
                    <div
                      role="tabpanel"
                      className={activeDirectoryTab === "industrial" ? "block" : "hidden"}
                    >
                      <div className="flex flex-wrap gap-2">
                        {industrialAndZonePlaces.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/sonipat/sonipat_places/${item.slug}`}
                            className="px-3 py-1.5 rounded-lg bg-[#0B1D3A] text-[#CBD5E1] border border-[rgba(212,175,55,0.22)] hover:border-[#F5D061] hover:text-[#F8FAFC] text-xs font-semibold transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Panel 2: Urban Sectors & Colonies */}
                    <div
                      role="tabpanel"
                      className={activeDirectoryTab === "urban" ? "block" : "hidden"}
                    >
                      <div className="flex flex-wrap gap-2">
                        {URBAN_PLACES.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/sonipat/sonipat_places/${item.slug}`}
                            className="px-3 py-1.5 rounded-lg bg-[#0B1D3A] text-[#CBD5E1] border border-[rgba(212,175,55,0.22)] hover:border-[#F5D061] hover:text-[#F8FAFC] text-xs font-semibold transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Panel 3: Tehsils & Villages (Collapsed by default) */}
                    <div
                      role="tabpanel"
                      className={activeDirectoryTab === "tehsils" ? "block" : "hidden"}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {TEHSIL_GROUPS.map((grp) => {
                          const isOpen = openTehsilUnit === grp.unit;
                          return (
                            <div
                              key={grp.unit}
                              className={`rounded-xl bg-[#0B1D3A] border transition-colors duration-300 ${
                                isOpen
                                  ? "border-[rgba(212,175,55,0.45)]"
                                  : "border-[rgba(212,175,55,0.20)] hover:border-[rgba(212,175,55,0.35)]"
                              }`}
                            >
                              <button
                                type="button"
                                aria-expanded={isOpen}
                                onClick={() =>
                                  setOpenTehsilUnit(isOpen ? null : grp.unit)
                                }
                                className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left"
                              >
                                <span className="text-xs sm:text-sm font-bold text-[#F3D078]">
                                  {grp.unit}{" "}
                                  <span className="text-[#94A3B8] font-semibold">
                                    ({grp.places.length})
                                  </span>
                                </span>
                                <ChevronDown
                                  className={`w-4 h-4 text-[#F5D061] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                    isOpen ? "rotate-180" : "rotate-0"
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>

                              <div
                                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                  isOpen
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0"
                                }`}
                              >
                                <div className="overflow-hidden">
                                  <div className="px-4 pb-3.5 pt-2.5 border-t border-[rgba(212,175,55,0.14)] flex flex-wrap gap-1.5 max-h-60 overflow-y-auto">
                                    {grp.places.map((v) => (
                                      <Link
                                        key={v.slug}
                                        href={`/sonipat/sonipat_places/${v.slug}`}
                                        className="px-2.5 py-1 rounded-md bg-[#0F213E] text-[#CBD5E1] border border-[rgba(212,175,55,0.18)] hover:border-[#F5D061] hover:text-[#F8FAFC] text-[11px] font-medium transition-colors"
                                      >
                                        {v.name}
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* 9. Helpful Guides Strip */}
            <section className="pb-10 sm:pb-12 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="mb-4">
                <h2 className="text-lg sm:text-xl font-black text-[#F8FAFC] tracking-tight">
                  Helpful Passport Guides
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                {HELPFUL_GUIDES.map((guide) => (
                  <Link
                    key={guide.href}
                    href={guide.href}
                    className="group p-4 rounded-2xl bg-[#0F213E] border border-[rgba(212,175,55,0.25)] hover:border-[rgba(245,208,97,0.55)] flex flex-col justify-between gap-3 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#F3D078]">
                        <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>GUIDE</span>
                      </div>
                      <h3 className="text-sm font-extrabold text-[#F8FAFC]">
                        {guide.title}
                      </h3>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed">
                        {guide.desc}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#F5D061]">
                      <span>Read Guide</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </main>

          {/* Footer with 88px clearance for floating WhatsApp & AI widgets */}
          <footer className="w-full bg-[#060B14] border-t border-[rgba(212,175,55,0.28)] text-[#CBD5E1] text-xs pt-8 pb-[88px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-5">
              <div className="text-center lg:text-left">
                © {new Date().getFullYear()} The Passports Experts ({place ? `${place.name}, Sonipat` : "Sonipat Desk"}). India&apos;s Trusted Document Consultancy.
              </div>

              <FooterSocialLinks />

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Link href="/" className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold">
                  Home
                </Link>
                <Link
                  href="/passport-services-in-haryana"
                  className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold"
                >
                  All Haryana Centers
                </Link>
                <Link href="/services" className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold">
                  Services
                </Link>
                <Link href="/#why-us" className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold">
                  Reviews
                </Link>
                <Link
                  href="/faqs"
                  className="min-h-[44px] px-2 flex items-center hover:text-[#F8FAFC] font-semibold"
                >
                  FAQ
                </Link>
                <BackToTopButton />
                <Link
                  href="/book-call"
                  className="min-h-[44px] px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                    color: "#071122",
                  }}
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" style={{ color: "#071122" }} aria-hidden="true" />
                  <span>Book a Call</span>
                </Link>
              </div>
            </div>
          </footer>
        </>
      )}
    </SitePageShell>
  );
}

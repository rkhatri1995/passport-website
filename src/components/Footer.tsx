"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FooterSocialLinks, BackToTopButton } from "./FooterExtras";
import MsmeBadge from "./MsmeBadge";
import { LEGAL_LINKS } from "./LegalDocumentLayout";
import { GOOGLE_WRITE_REVIEW_URL } from "@/lib/businessConfig";
import {
  Phone,
  Mail,
  MapPin,
  Shield,
  Clock,
  Navigation,
  Calendar,
  Star,
  ChevronDown,
} from "lucide-react";

interface FooterProps {
  onOpenWizard: (service?: string) => void;
  onOpenTatkaalChecker: () => void;
  onOpenAI: () => void;
}

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=THE+PASSPORT+EXPERTS+PASSPORT+AGENT+CSC+PASSPORT+SEVA+KENDRA&oq=THE+PASSPORT+EXPERTS+PASSPORT+AGENT+CSC+PASSPORT+SEVA+KENDRA&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQIRigATIHCAIQIRigATIHCAMQIRigATIHCAQQIRiSAzIHCAUQIRiSAzIHCAYQIRiSAzIHCAcQIRiSA9IBBzkyNmowajeoAgCwAgA&sourceid=chrome&ie=UTF-8#sv=CAwS8gMKBmxjbF9wdhJ2CgNwdnESb0NnMHZaeTh4TVd4ek5HSTJiR0o0SWtJS1BGUklSU0JRUVZOVFVFOVNWQ0JGV0ZCRlVsUlRJRkJCVTFOUVQxSlVJRUZIUlU1VUlFTlRReUJRUVZOVFVFOVNWQ0JUUlZaQklFdEZUa1JTUVJBQ0dBTRKEAgoDbHFpEvwBQ2p4VVNFVWdVRUZUVTFCUFVsUWdSVmhRUlZKVVV5QlFRVk5UVUU5U1ZDQkJSMFZPVkNCRFUwTWdVRUZUVTFCUFVsUWdVMFZXUVNCTFJVNUVVa0ZJM0pLTnhlQ3lnSUFJV21JUUFCQUJFQUlRQXhBRUVBVVFCaEFIRUFnWUFCZ0JHQUlZQXhnRUdBVVlCaGdIR0FnaVBIUm9aU0J3WVhOemNHOXlkQ0JsZUhCbGNuUnpJSEJoYzNOd2IzSjBJR0ZuWlc1MElHTnpZeUJ3WVhOemNHOXlkQ0J6WlhaaElHdGxibVJ5WVpJQkRuQmhjM053YjNKMFgyRm5aVzUwEhIKA3RicxILbHJmOiEzc0lBRT0SQQoBcRI8VEhFIFBBU1NQT1JUIEVYUEVSVFMgUEFTU1BPUlQgQUdFTlQgQ1NDIFBBU1NQT1JUIFNFVkEgS0VORFJBGhJsb2NhbC1wbGFjZS12aWV3ZXIYCiD89rT6Cg";

const SONIPAT_MAPS_URL =
  "https://www.google.com/maps/place/The+Passports+Experts/@28.9868965,77.0260557,19z/data=!4m6!3m5!1s0x390db1eb02ce6be7:0x368787778138b9f3!8m2!3d28.9868965!4d77.0260557!16s%2Fg%2F11v5k9h7_x";

const TOP_PRIORITY_HUBS = [
  { href: "/passport-agent-sonipat", label: "Sonipat HQ" },
  { href: "/passport-agent-delhi", label: "Delhi NCR" },
  { href: "/passport-services-in-haryana", label: "Haryana" },
  { href: "/passport-services-in-punjab", label: "Punjab" },
  { href: "/passport-agent-mumbai", label: "Mumbai" },
  { href: "/passport-agent-bangalore", label: "Bengaluru" },
  { href: "/passport-agent-hyderabad", label: "Hyderabad" },
  { href: "/passport-agent-pune", label: "Pune" },
  { href: "/passport-agent-chennai", label: "Chennai" },
  { href: "/passport-agent-kolkata", label: "Kolkata" },
];

const REMAINING_STATES_AND_UTS = [
  { href: "/passport-services-in-uttar-pradesh", label: "Uttar Pradesh (75 Districts)" },
  { href: "/passport-services-in-maharashtra", label: "Maharashtra (36 Districts)" },
  { href: "/passport-services-in-gujarat", label: "Gujarat (33 Districts)" },
  { href: "/passport-services-in-karnataka", label: "Karnataka (31 Districts)" },
  { href: "/passport-services-in-tamil-nadu", label: "Tamil Nadu (38 Districts)" },
  { href: "/passport-services-in-kerala", label: "Kerala (14 Districts)" },
  { href: "/passport-services-in-delhi", label: "Delhi (11 Districts)" },
  { href: "/passport-services-in-telangana", label: "Telangana (33 Districts)" },
  { href: "/passport-services-in-andhra-pradesh", label: "Andhra Pradesh (26 Districts)" },
  { href: "/passport-services-in-west-bengal", label: "West Bengal (23 Districts)" },
  { href: "/passport-services-in-rajasthan", label: "Rajasthan (33 Districts)" },
  { href: "/passport-services-in-bihar", label: "Bihar (38 Districts)" },
  { href: "/passport-services-in-madhya-pradesh", label: "Madhya Pradesh (55 Districts)" },
  { href: "/passport-services-in-odisha", label: "Odisha (30 Districts)" },
  { href: "/passport-services-in-jharkhand", label: "Jharkhand (24 Districts)" },
  { href: "/passport-services-in-assam", label: "Assam (35 Districts)" },
  { href: "/passport-services-in-chhattisgarh", label: "Chhattisgarh (33 Districts)" },
  { href: "/passport-services-in-uttarakhand", label: "Uttarakhand (13 Districts)" },
  { href: "/passport-services-in-himachal-pradesh", label: "Himachal Pradesh (12 Districts)" },
  { href: "/passport-services-in-jammu-and-kashmir", label: "Jammu & Kashmir (20 Districts)" },
  { href: "/passport-services-in-goa", label: "Goa (3 Districts / 12 Talukas)" },
  { href: "/passport-services-in-chandigarh", label: "Chandigarh (UT & Tricity)" },
  { href: "/passport-services-in-sikkim", label: "Sikkim (6 Districts)" },
  { href: "/passport-services-in-nagaland", label: "Nagaland (17 Districts)" },
  { href: "/passport-services-in-mizoram", label: "Mizoram (11 Districts)" },
  { href: "/passport-services-in-arunachal-pradesh", label: "Arunachal Pradesh (28 Districts)" },
  { href: "/passport-services-in-puducherry", label: "Puducherry (4 Enclaves)" },
  { href: "/passport-services-in-ladakh", label: "Ladakh (7 Districts)" },
  { href: "/passport-services-in-dadra-nagar-haveli-daman-diu", label: "DNH & Daman Diu (3 Districts)" },
  { href: "/passport-services-in-andaman-and-nicobar-islands", label: "Andaman & Nicobar (3 Districts)" },
  { href: "/passport-services-in-lakshadweep", label: "Lakshadweep (10 Islands)" },
  { href: "/passport-services-in-manipur", label: "Manipur (16 Districts)" },
  { href: "/passport-services-in-meghalaya", label: "Meghalaya (12 Districts)" },
  { href: "/passport-services-in-tripura", label: "Tripura (8 Districts)" },
];

export default function Footer({ onOpenWizard }: FooterProps) {
  const [showAllStates, setShowAllStates] = useState(false);
  const linkClass =
    "text-sm text-[#333333] hover:text-[#0B3A75] hover:underline transition-colors text-left block";

  return (
    <footer className="site-footer-navy w-full pt-10 pb-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        {/* Balanced 4-Column Utility Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {/* Column 1: Brand & Sonipat HQ */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] p-1 flex items-center justify-center shrink-0">
                <img
                  src="/logo.png"
                  alt="The Passports Experts Logo"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div className="text-sm font-extrabold text-[#0B3A75] tracking-tight leading-tight">
                The Passports Experts
              </div>
            </div>

            <p className="text-sm text-[#555555] leading-snug">
              Private passport &amp; civil documentation consultancy since 2011.
            </p>

            <div>
              <a
                href={GOOGLE_WRITE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="Leave a Google Review"
                aria-label="Write a Google Review for The Passports Experts"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B3A75] hover:underline hover:opacity-85 transition-opacity cursor-pointer"
              >
                <Star className="w-4 h-4 fill-[#FDB913] text-[#FDB913] shrink-0" aria-hidden="true" />
                <span>4.8★ (506+ Reviews)</span>
              </a>
            </div>

            <div className="pt-1 space-y-1.5 text-sm">
              <div className="flex items-start gap-2 text-[#333333]">
                <MapPin className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-snug">
                  Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001
                </span>
              </div>
              <a
                href={SONIPAT_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B3A75] hover:underline pl-6"
              >
                <span>Open on Google Maps ↗</span>
              </a>
            </div>

            <div className="flex flex-col gap-1.5 text-sm pt-1">
              <a
                href="tel:+917082942901"
                className="inline-flex items-center gap-2 font-semibold text-[#0B3A75] hover:underline whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                <span className="notranslate">+91-70829-42901</span>
              </a>
            </div>

            <div className="flex flex-col gap-1.5 text-sm pt-0.5">
              <a
                href="mailto:infotech@thepassportsexperts.com"
                className="inline-flex items-center gap-2 text-[#333333] hover:text-[#0B3A75] hover:underline break-all"
              >
                <Mail className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                <span>infotech@thepassportsexperts.com</span>
              </a>
              <div className="inline-flex items-center gap-2 text-[#555555]">
                <Clock className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                <span>Open 24/7</span>
              </div>
            </div>
          </div>

          {/* Column 2: Passport Services */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B3A75] pb-2 border-b border-[#E2E8F0]">
              Passport Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/fresh-passport-india" className={linkClass}>
                  Fresh / Normal Passport
                </Link>
              </li>
              <li>
                <Link href="/tatkaal-passport-assistance" className={linkClass}>
                  Tatkaal Fast-Track
                </Link>
              </li>
              <li>
                <Link href="/passport-renewal-india" className={linkClass}>
                  Renewal &amp; Re-issue
                </Link>
              </li>
              <li>
                <Link href="/minor-passport-below-18" className={linkClass}>
                  Minor Passport
                </Link>
              </li>
              <li>
                <Link href="/lost-damaged-passport-india" className={linkClass}>
                  Lost or Damaged Booklet
                </Link>
              </li>
              <li>
                <Link href="/police-clearance-certificate-pcc" className={linkClass}>
                  Police Clearance (PCC)
                </Link>
              </li>
              <li>
                <Link href="/apostille-services-india" className={linkClass}>
                  MEA Apostille
                </Link>
              </li>
              <li>
                <Link href="/passport-police-verification-guide" className={linkClass}>
                  Police Verification
                </Link>
              </li>
              <li>
                <Link href="/#passport-types" className={linkClass}>
                  Official Passport Types Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Allied & Local Desk */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B3A75] pb-2 border-b border-[#E2E8F0]">
              Allied &amp; Local Desk
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWizard("Gazette Notification")}
                  className={`${linkClass} cursor-pointer`}
                >
                  Gazette Name Change
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWizard("PAN Card Services")}
                  className={`${linkClass} cursor-pointer`}
                >
                  PAN Card (New &amp; Updates)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWizard("Aadhaar HOF Update")}
                  className={`${linkClass} cursor-pointer`}
                >
                  Aadhaar Address via HOF
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWizard("Birth & Death CRS Certificates")}
                  className={`${linkClass} cursor-pointer`}
                >
                  Birth &amp; Death CRS Certificates
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWizard("Caste & Income Certificates")}
                  className={`${linkClass} cursor-pointer`}
                >
                  Caste &amp; Income Certificates
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenWizard("EWS Reservation Certificate")}
                  className={`${linkClass} cursor-pointer`}
                >
                  EWS Reservation Certificate
                </button>
              </li>
              <li>
                <Link href="/sonipat/marriage-certificate" className={linkClass}>
                  Marriage Certificate (Sonipat)
                </Link>
              </li>
              <li>
                <Link href="/sonipat/newborn-baby-aadhaar-card" className={linkClass}>
                  Newborn Baby Aadhaar Card
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Desk & Guides */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B3A75] pb-2 border-b border-[#E2E8F0]">
              Desk &amp; Guides
            </h3>

            <Link
              href="/book-call"
              className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-[#FFFFFF] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book a Call</span>
            </Link>

            <ul className="space-y-2 text-sm pt-1">
              <li>
                <a
                  href="https://wa.me/917082942901?text=Hi%2C%20I%20need%20expert%20help%20with%20my%20passport."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp Desk
                </a>
              </li>
              <li>
                <Link href="/tatkaal-3-out-of-13-documents-rule" className={linkClass}>
                  Tatkaal 3-of-13 Rule Guide
                </Link>
              </li>
              <li>
                <Link href="/charges" className={linkClass}>
                  Charges / Fee
                </Link>
              </li>
              <li>
                <Link href="/passport-document-checklist" className={linkClass}>
                  Document Checklist
                </Link>
              </li>
              <li>
                <Link href="/passport-annexures" className={linkClass}>
                  All Annexures
                </Link>
              </li>
              <li>
                <Link href="/passport-annexure-j" className={linkClass}>
                  Annexure J Guide
                </Link>
              </li>
              <li>
                <Link href="/faqs" className={linkClass}>
                  FAQs
                </Link>
              </li>
              <li>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Google Reviews
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Regional Corridors & Top Service Hubs */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
              <span className="font-bold text-[#0B3A75] uppercase tracking-wider text-[11px]">
                Regional Corridors &amp; 100% Online Service Hubs
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowAllStates((prev) => !prev)}
              aria-expanded={showAllStates}
              aria-controls="footer-all-states-grid"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B3A75] hover:text-[#082B57] hover:underline cursor-pointer self-start sm:self-auto"
            >
              <span>
                {showAllStates
                  ? "Hide All States & UTs"
                  : "View all 28 States & 8 UTs"}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showAllStates ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Single Compact Priority Hubs Row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
            {TOP_PRIORITY_HUBS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#0B3A75] hover:underline whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Remaining States & UTs (Always in DOM for SEO; visually toggled smoothly) */}
          <div
            id="footer-all-states-grid"
            className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
              showAllStates
                ? "grid-rows-[1fr] opacity-100 pt-3 border-t border-[#E2E8F0]"
                : "grid-rows-[0fr] opacity-0 pointer-events-none"
            }`}
          >
            <div className="overflow-hidden">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-2 text-xs">
                {REMAINING_STATES_AND_UTS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    tabIndex={showAllStates ? 0 : -1}
                    className="text-[#555555] hover:text-[#0B3A75] hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Verified Enterprise Registration Badge + Statutory Disclaimer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-4 flex flex-col gap-2">
            <MsmeBadge
              urn={process.env.NEXT_PUBLIC_UDYAM_URN || "UDYAM-HR-18-0043903"}
              certificateUrl={
                process.env.NEXT_PUBLIC_MSME_CERTIFICATE_URL ||
                "/docs/msme-udyam-certificate.pdf"
              }
              compact={true}
              className="w-full"
            />
            <a
              href="/docs/msme-udyam-certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-semibold text-[#0B3A75] hover:underline px-1"
            >
              MSME Registered (Udyam No:{" "}
              <span className="notranslate font-mono">UDYAM-HR-18-0043903</span>)
            </a>
          </div>

          <div className="lg:col-span-8 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] text-[11px] text-[#555555] leading-relaxed flex items-start gap-2.5">
            <Shield className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#0B3A75]">Private Consultancy Notice:</strong> The Passports Experts is not affiliated with the Ministry of External Affairs (MEA), Regional Passport Offices (RPO), or Government of India. Citizens may apply directly at{" "}
              <a
                href="https://www.passportindia.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0B3A75] font-semibold underline"
              >
                passportindia.gov.in
              </a>
              . Consultancy charges are separate from statutory government fees.
            </p>
          </div>
        </div>

        {/* Bottom Copyright, Legal Links & Utilities Bar */}
        <div className="border-t border-[#E2E8F0] pt-4 mt-6 pb-20 space-y-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-[#555555] text-center lg:text-left">
            <div className="font-medium text-[#333333]">
              &copy; 2026 The Passports Experts
            </div>

            <nav
              aria-label="Legal policies"
              className="flex flex-wrap items-center justify-center lg:justify-end gap-x-5 gap-y-2 text-xs font-semibold text-[#0B3A75]"
            >
              {LEGAL_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:underline whitespace-nowrap transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pt-3 border-t border-[#E2E8F0]/70 text-[11px] text-[#555555]">
            <FooterSocialLinks />
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3 font-medium">
              <span>Model Town, Sonipat, Haryana 131001</span>
              <span aria-hidden="true">·</span>
              <span>Open 24/7</span>
              <BackToTopButton />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

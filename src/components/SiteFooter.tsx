"use client";

import React from "react";
import Link from "next/link";
import MsmeBadge from "@/components/MsmeBadge";
import { FooterSocialLinks, BackToTopButton } from "@/components/FooterExtras";
import { LEGAL_LINKS } from "@/components/LegalDocumentLayout";
import { MapPin, Phone, Mail, ShieldCheck } from "lucide-react";

const MSME_URN = process.env.NEXT_PUBLIC_UDYAM_URN?.trim() || "";
const MSME_CERT_URL =
  process.env.NEXT_PUBLIC_MSME_CERTIFICATE_URL?.trim() || "/about-us#credentials";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-[#F5F6F8] border-t border-[#E2E8F0] text-[#333333] pt-10 pb-24 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Office Details */}
          <div className="space-y-3 text-xs">
            <div className="text-sm font-extrabold text-[#0B3A75]">
              The Passports Experts
            </div>
            <div className="flex items-start gap-2 text-[#333333]">
              <MapPin className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
              <a href="tel:+917082942901" className="font-bold text-[#0B3A75] hover:underline">
                +91-70829-42901
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
              <a href="mailto:infotech@thepassportsexperts.com" className="text-[#333333] hover:text-[#0B3A75] hover:underline">
                infotech@thepassportsexperts.com
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-2.5 text-xs">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0B3A75]">
              Quick Navigation
            </div>
            <ul className="grid grid-cols-2 gap-2 text-[#333333]">
              <li><Link href="/services" className="hover:text-[#0B3A75] hover:underline">Services</Link></li>
              <li><Link href="/book-call" className="hover:text-[#0B3A75] hover:underline">Book a Call</Link></li>
              <li><Link href="/passport-fees-india" className="hover:text-[#0B3A75] hover:underline">Passport Fees</Link></li>
              <li><Link href="/passport-annexures" className="hover:text-[#0B3A75] hover:underline">Annexures</Link></li>
              <li><Link href="/about-us" className="hover:text-[#0B3A75] hover:underline">About Us</Link></li>
              <li><Link href="/faqs" className="hover:text-[#0B3A75] hover:underline">FAQs</Link></li>
            </ul>
          </div>

          {/* Compact High-Contrast MSME Badge */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0B3A75]">
              Business Verification
            </div>
            <MsmeBadge
              urn={MSME_URN}
              certificateUrl={MSME_CERT_URL}
              compact={true}
            />
          </div>
        </div>

        {/* Non-Affiliation Disclosure */}
        <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] text-[11px] text-[#555555] flex items-start gap-2.5 leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Private consultancy — not affiliated with MEA or Govt. of India. Official portal:{" "}
            <a
              href="https://www.passportindia.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0B3A75] font-semibold underline"
            >
              passportindia.gov.in
            </a>
            . Consultancy charges separate from statutory government fees.
          </p>
        </div>

        {/* Bottom Strip */}
        <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-[11px] text-[#555555]">
            <div>
              &copy; 2026 The Passports Experts. Registered Private Consultancy, Sonipat, Haryana.
            </div>
            <FooterSocialLinks />
            <BackToTopButton />
          </div>
          <nav
            aria-label="Legal policies"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[11px] font-semibold text-[#555555]"
          >
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#0B3A75] hover:underline whitespace-nowrap transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

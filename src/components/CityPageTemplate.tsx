"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GOOGLE_WRITE_REVIEW_URL } from "@/lib/businessConfig";
import { 
  MapPin, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  Globe, 
  Star,
  Zap,
  Calendar
} from "lucide-react";
import SitePageShell from "./SitePageShell";
import CheckOutFaqsLink from "./CheckOutFaqsLink";
import GoogleReviewBanner from "./GoogleReviewBanner";
import { FooterSocialLinks, BackToTopButton } from "./FooterExtras";

export interface CityPageProps {
  cityName: string;
  stateOrRegion: string;
  isPhysicalHub: boolean;
  mapEmbedUrl?: string;
  addressOrCoverage: string;
  pskList: string[];
  metaDescription?: string;
  heroHeadline: string;
  heroDescription: string;
  faqs?: { q: string; a: string }[];
  faqSlug?: string;
}

const STATE_HUB_ROUTES: Record<string, { label: string; href: string }> = {
  Haryana: { label: "All Haryana Centers", href: "/passport-services-in-haryana" },
  Punjab: { label: "All Punjab Centers", href: "/passport-services-in-punjab" },
  "Uttar Pradesh": { label: "All Uttar Pradesh Centers", href: "/passport-services-in-uttar-pradesh" },
  Maharashtra: { label: "All Maharashtra Centers", href: "/passport-services-in-maharashtra" },
  Gujarat: { label: "All Gujarat Centers", href: "/passport-services-in-gujarat" },
  Karnataka: { label: "All Karnataka Centers", href: "/passport-services-in-karnataka" },
  "Tamil Nadu": { label: "All Tamil Nadu Centers", href: "/passport-services-in-tamil-nadu" },
  Kerala: { label: "All Kerala Centers", href: "/passport-services-in-kerala" },
  Telangana: { label: "All Telangana Centers", href: "/passport-services-in-telangana" },
  "Andhra Pradesh": { label: "All Andhra Pradesh Centers", href: "/passport-services-in-andhra-pradesh" },
  "West Bengal": { label: "All West Bengal Centers", href: "/passport-services-in-west-bengal" },
  Rajasthan: { label: "All Rajasthan Centers", href: "/passport-services-in-rajasthan" },
  Bihar: { label: "All Bihar Centers", href: "/passport-services-in-bihar" },
  "Madhya Pradesh": { label: "All Madhya Pradesh Centers", href: "/passport-services-in-madhya-pradesh" },
  Odisha: { label: "All Odisha Centers", href: "/passport-services-in-odisha" },
  Jharkhand: { label: "All Jharkhand Centers", href: "/passport-services-in-jharkhand" },
  Assam: { label: "All Assam Centers", href: "/passport-services-in-assam" },
  Chhattisgarh: { label: "All Chhattisgarh Centers", href: "/passport-services-in-chhattisgarh" },
  Uttarakhand: { label: "All Uttarakhand Centers", href: "/passport-services-in-uttarakhand" },
  "Himachal Pradesh": { label: "All Himachal Pradesh Centers", href: "/passport-services-in-himachal-pradesh" },
  "Jammu & Kashmir": { label: "All Jammu & Kashmir Centers", href: "/passport-services-in-jammu-and-kashmir" },
  Goa: { label: "All Goa Centers", href: "/passport-services-in-goa" },
  Chandigarh: { label: "All Chandigarh Centers", href: "/passport-services-in-chandigarh" },
  Sikkim: { label: "All Sikkim Centers", href: "/passport-services-in-sikkim" },
  Nagaland: { label: "All Nagaland Centers", href: "/passport-services-in-nagaland" },
  Mizoram: { label: "All Mizoram Centers", href: "/passport-services-in-mizoram" },
  "Arunachal Pradesh": { label: "All Arunachal Pradesh Centers", href: "/passport-services-in-arunachal-pradesh" },
  Puducherry: { label: "All Puducherry Centers", href: "/passport-services-in-puducherry" },
  Ladakh: { label: "All Ladakh Centers", href: "/passport-services-in-ladakh" },
  "Dadra & Nagar Haveli and Daman & Diu": {
    label: "All DNH & Daman Diu Centers",
    href: "/passport-services-in-dadra-nagar-haveli-daman-diu",
  },
  "Andaman & Nicobar Islands": {
    label: "All Andaman & Nicobar Centers",
    href: "/passport-services-in-andaman-and-nicobar-islands",
  },
  Lakshadweep: { label: "All Lakshadweep Centers", href: "/passport-services-in-lakshadweep" },
  Manipur: { label: "All Manipur Centers", href: "/passport-services-in-manipur" },
  Meghalaya: { label: "All Meghalaya Centers", href: "/passport-services-in-meghalaya" },
  Tripura: { label: "All Tripura Centers", href: "/passport-services-in-tripura" },
  Delhi: { label: "All Delhi Centers", href: "/passport-services-in-delhi" },
  "Delhi (NCT)": { label: "All Delhi Centers", href: "/passport-services-in-delhi" },
  "National Capital Region": { label: "All Delhi Centers", href: "/passport-services-in-delhi" },
};

export default function CityPageTemplate({
  cityName,
  stateOrRegion,
  isPhysicalHub,
  mapEmbedUrl,
  addressOrCoverage,
  pskList,
  heroHeadline,
  heroDescription,
  faqSlug
}: CityPageProps) {
  const pathname = usePathname();
  const [mapInteractive, setMapInteractive] = useState(false);
  const cityFaqHref = faqSlug
    ? `/faqs/${faqSlug}`
    : pathname && pathname !== "/"
    ? `/faqs${pathname}`
    : "/faqs";

  return (
    <SitePageShell
      whatsappContext={`Hi, I need passport guidance in ${cityName} (${stateOrRegion}).`}
    >
      {({ openWizard }) => (
        <>
          <main className="flex-1">
            {/* Hero Section */}
            <section className="pt-8 sm:pt-12 pb-10 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="max-w-4xl mx-auto text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.35)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[11px] font-semibold tracking-[0.08em] uppercase text-[#F3D078]">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#F3D078] shadow-[0_0_6px_rgba(243,208,120,0.85)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {isPhysicalHub ? `WALK-IN & EXPEDITED CORRIDOR: ${cityName.toUpperCase()}` : `100% ONLINE SERVICES: ${cityName.toUpperCase()}`}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight leading-tight uppercase">
                  {heroHeadline}
                </h1>

                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-medium max-w-3xl mx-auto">
                  {heroDescription}
                </p>

                {/* Supporting Documents Pill */}
                <div className="pt-1 flex flex-wrap items-center justify-center gap-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-black text-white text-xs font-semibold shadow-xs">
                    <span>Also assisting with PAN, Aadhaar updates, Birth Certificates &amp; Legal Affidavits.</span>
                  </div>
                </div>

                {/* Trust Badges & Action Bar */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={GOOGLE_WRITE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Leave a Google Review"
                    aria-label="Write a Google Review for The Passports Experts"
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl bg-white border border-neutral-300 text-xs font-bold text-black shadow-xs cursor-pointer hover:opacity-85 transition-opacity"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.8★ (506+ Reviews)</span>
                  </a>
                  <div className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl bg-black text-white text-xs font-bold shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Pan-India online document support</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openWizard("Tatkaal Passport")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold shadow-md cursor-pointer transition-colors"
                  >
                    <Zap className="w-3.5 h-3.5 fill-white" />
                    <span>Start {cityName} Application</span>
                  </button>
                  <Link
                    href="/book-call"
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl bg-white border border-neutral-300 hover:border-black text-black text-xs font-bold shadow-xs transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Book a Call</span>
                  </Link>
                </div>
              </div>
            </section>

            {/* 100% Online Services Workflow or Physical Desk Details */}
            <section className="py-8 sm:py-12 px-4 sm:px-8 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Left Column: Local Coverage & 3-Step Process */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                  <div className="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200 shadow-xl space-y-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 border border-neutral-300 text-black text-xs font-mono font-bold">
                      {isPhysicalHub ? <MapPin className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
                      <span>{isPhysicalHub ? "LOCAL LOCATION DETAILS" : "100% DIGITAL WORKFLOW"}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-black text-black">
                      {isPhysicalHub ? `${cityName} Branch & Jurisdiction` : `Zero Branch Visits Required in ${cityName}`}
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {isPhysicalHub 
                        ? `Our senior consultants handle pre-verification, Tatkaal scheduling, and file vetting for all applicants across ${cityName} and adjoining corridors.` 
                        : `Citizens residing in ${cityName} can complete their entire passport documentation process online. Submit your papers securely via WhatsApp or our online intake form, and our document specialists audit every line to help reduce avoidable errors at your appointment.`
                      }
                    </p>

                    <div className="p-3 rounded-xl bg-[#FAF7F2] border border-neutral-200 text-xs text-neutral-800">
                      <span className="font-mono text-[10px] text-neutral-500 uppercase font-bold block mb-0.5">Area Coverage &amp; Jurisdiction:</span>
                      <span className="font-medium">{addressOrCoverage}</span>
                    </div>

                    {/* PSK Coverage List */}
                    <div className="pt-2">
                      <div className="text-[11px] font-mono font-bold text-neutral-500 uppercase tracking-wider mb-2">
                        Covered PSK &amp; RPO Centers in {cityName}:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {pskList.map((psk, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAF7F2] border border-neutral-200 text-xs font-semibold text-black">
                            <CheckCircle2 className="w-3.5 h-3.5 text-black shrink-0" />
                            <span>{psk}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Direct Action Hotlines */}
                    <div className="pt-4 border-t border-neutral-200 flex flex-wrap gap-3">
                      <a
                        href="tel:+917082942901"
                        className="flex-1 min-w-[140px] min-h-[44px] py-2.5 px-4 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-black font-bold text-xs flex items-center justify-center gap-2 border border-neutral-300 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-black" />
                        <span>Call Hotline</span>
                      </a>
                      <a
                        href={`https://wa.me/917082942901?text=Hello%20Passport%20Experts%2C%20I%20am%20located%20in%20${encodeURIComponent(cityName)}%20and%20need%20assistance.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[140px] min-h-[44px] py-2.5 px-4 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp Desk</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Column: Google Map Embed or Digital Online Dashboard */}
                <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.12)] shadow-xl bg-[#0B1D3A] flex flex-col justify-between min-h-[360px] lg:min-h-0 h-full">
                  {mapEmbedUrl ? (
                    <div
                      onClick={() => setMapInteractive(true)}
                      onMouseLeave={() => setMapInteractive(false)}
                      className="w-full h-full min-h-[360px] lg:min-h-full relative cursor-pointer"
                    >
                      <iframe
                        src={mapEmbedUrl}
                        width="100%"
                        height="100%"
                        className={`w-full h-full min-h-[360px] lg:min-h-full border-0 block ${
                          mapInteractive ? "pointer-events-auto" : "pointer-events-none"
                        }`}
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        title={`The Passports Experts ${cityName} Map`}
                      />
                      {!mapInteractive && (
                        <div className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#060B14]/85 border border-[rgba(212,175,55,0.35)] text-[11px] font-semibold text-[#F3D078] shadow-md">
                          Click map to zoom &amp; pan
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-6 sm:p-8 flex flex-col justify-between h-full bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white">
                      <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
                          <Globe className="w-3.5 h-3.5 text-emerald-400" />
                          <span>HOW ONLINE PASSPORT SERVICES WORK</span>
                        </div>

                        <h2 className="text-2xl font-black text-white">
                          100% Remote Documentation for {cityName}
                        </h2>

                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          You never have to stand in queues or worry about complex bureaucratic annexures. Our online documentation desk handles everything digitally from start to finish.
                        </p>

                        <div className="space-y-3 pt-2">
                          <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                            <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">1</span>
                            <div>
                              <div className="text-xs font-bold text-white">Send Documents Digitally</div>
                              <p className="text-[11px] text-slate-300">Share your Aadhaar, PAN &amp; 10th certificate photos securely via WhatsApp.</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                            <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">2</span>
                            <div>
                              <div className="text-xs font-bold text-white">Government Audit &amp; Form Filling</div>
                              <p className="text-[11px] text-slate-300">We audit names, spellings, ECR status, and draft mandatory affidavits.</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                            <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">3</span>
                            <div>
                              <div className="text-xs font-bold text-white">Confirmed {cityName} PSK Slot</div>
                              <p className="text-[11px] text-slate-300">We book your appointment slot and deliver your pre-verified application receipt.</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between text-xs text-slate-400 font-mono">
                        <span>Careful Document Pre-Check</span>
                        <span className="text-emerald-400 font-bold">1–3 Days Tatkaal</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Full-Width Google My Business Review Strip */}
            <GoogleReviewBanner />

            {/* Dedicated City FAQ Link */}
            <CheckOutFaqsLink
              href={cityFaqHref}
              contextLabel={`${cityName} Passport Services`}
            />
          </main>

          {/* Footer */}
          <footer className="w-full bg-[#FAF7F2] border-t border-neutral-300 text-black text-xs pt-8 pb-[88px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-5 text-neutral-600">
              <div className="text-center lg:text-left">
                © {new Date().getFullYear()} The Passports Experts ({cityName} Desk). India&apos;s Trusted Document Consultancy.
              </div>
              <FooterSocialLinks />
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <Link href="/" className="min-h-[44px] px-2 flex items-center hover:text-black font-semibold">Home</Link>
                {STATE_HUB_ROUTES[stateOrRegion] && (
                  <Link
                    href={STATE_HUB_ROUTES[stateOrRegion].href}
                    className="min-h-[44px] px-2 flex items-center hover:text-black font-semibold"
                  >
                    {STATE_HUB_ROUTES[stateOrRegion].label}
                  </Link>
                )}
                <Link href="/services" className="min-h-[44px] px-2 flex items-center hover:text-black font-semibold">Services</Link>
                <Link href="/#why-us" className="min-h-[44px] px-2 flex items-center hover:text-black font-semibold">Reviews</Link>
                <Link href={cityFaqHref} className="min-h-[44px] px-2 flex items-center hover:text-black font-semibold">FAQ</Link>
                <BackToTopButton />
                <Link
                  href="/book-call"
                  className="min-h-[44px] px-3 py-1.5 rounded-xl bg-black text-white font-bold flex items-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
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

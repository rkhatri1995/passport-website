"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FooterSocialLinks, BackToTopButton } from "./FooterExtras";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Shield, 
  Clock, 
  ArrowRight, 
  Lock, 
  CheckCircle2, 
  Sparkles, 
  Star, 
  Zap,
  Globe,
  FileText,
  RefreshCw,
  UserCheck,
  AlertTriangle,
  CreditCard,
  Fingerprint,
  Award,
  FileCheck,
  ChevronRight,
  Copy,
  Check,
  Navigation,
  Calendar,
} from "lucide-react";
import type { CalendlyContext } from "@/lib/calendly";

interface FooterProps {
  onOpenWizard: (service?: string) => void;
  onOpenTatkaalChecker: () => void;
  onOpenAI: () => void;
  onOpenCalendly?: (context?: CalendlyContext) => void;
}

const GOOGLE_REVIEWS_URL = "https://www.google.com/search?q=THE+PASSPORT+EXPERTS+PASSPORT+AGENT+CSC+PASSPORT+SEVA+KENDRA&oq=THE+PASSPORT+EXPERTS+PASSPORT+AGENT+CSC+PASSPORT+SEVA+KENDRA&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQIRigATIHCAIQIRigATIHCAMQIRigATIHCAQQIRiSAzIHCAUQIRiSAzIHCAYQIRiSAzIHCAcQIRiSA9IBBzkyNmowajeoAgCwAgA&sourceid=chrome&ie=UTF-8#sv=CAwS8gMKBmxjbF9wdhJ2CgNwdnESb0NnMHZaeTh4TVd4ek5HSTJiR0o0SWtJS1BGUklSU0JRUVZOVFVFOVNWQ0JGV0ZCRlVsUlRJRkJCVTFOUVQxSlVJRUZIUlU1VUlFTlRReUJRUVZOVFVFOVNWQ0JUUlZaQklFdEZUa1JTUVJBQ0dBTRKEAgoDbHFpEvwBQ2p4VVNFVWdVRUZUVTFCUFVsUWdSVmhRUlZKVVV5QlFRVk5UVUU5U1ZDQkJSMFZPVkNCRFUwTWdVRUZUVTFCUFVsUWdVMFZXUVNCTFJVNUVVa0ZJM0pLTnhlQ3lnSUFJV21JUUFCQUJFQUlRQXhBRUVBVVFCaEFIRUFnWUFCZ0JHQUlZQXhnRUdBVVlCaGdIR0FnaVBIUm9aU0J3WVhOemNHOXlkQ0JsZUhCbGNuUnpJSEJoYzNOd2IzSjBJR0ZuWlc1MElHTnpZeUJ3WVhOemNHOXlkQ0J6WlhaaElHdGxibVJ5WVpJQkRuQmhjM053YjNKMFgyRm5aVzUwEhIKA3RicxILbHJmOiEzc0lBRT0SQQoBcRI8VEhFIFBBU1NQT1JUIEVYUEVSVFMgUEFTU1BPUlQgQUdFTlQgQ1NDIFBBU1NQT1JUIFNFVkEgS0VORFJBGhJsb2NhbC1wbGFjZS12aWV3ZXIYCiD89rT6Cg";

const SONIPAT_MAPS_URL = "https://www.google.com/maps/place/The+Passports+Experts/@28.9868965,77.0260557,19z/data=!4m6!3m5!1s0x390db1eb02ce6be7:0x368787778138b9f3!8m2!3d28.9868965!4d77.0260557!16s%2Fg%2F11v5k9h7_x";

/* Authentic Vector App Logos */
const GoogleAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
  </svg>
);

const WhatsAppAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM12.04 3.67C16.59 3.67 20.28 7.37 20.28 11.92C20.28 16.47 16.59 20.16 12.04 20.16C10.61 20.16 9.21 19.78 8 19.06L7.71 18.89L4.6 19.71L5.43 16.67L5.24 16.37C4.46 15.11 4.05 13.53 4.05 11.91C4.05 7.37 7.5 3.67 12.04 3.67ZM16.55 14.36C16.3 14.23 15.08 13.63 14.85 13.55C14.62 13.47 14.46 13.43 14.29 13.68C14.13 13.93 13.65 14.5 13.5 14.67C13.35 14.84 13.2 14.86 12.95 14.73C12.7 14.61 11.9 14.35 10.95 13.5C10.21 12.84 9.71 12.02 9.57 11.77C9.42 11.52 9.55 11.39 9.68 11.26C9.79 11.15 9.93 10.97 10.05 10.83C10.18 10.69 10.22 10.58 10.3 10.42C10.38 10.25 10.34 10.11 10.28 9.98C10.22 9.86 9.73 8.65 9.52 8.16C9.32 7.68 9.12 7.74 8.97 7.73C8.83 7.72 8.66 7.72 8.5 7.72C8.33 7.72 8.06 7.78 7.83 8.03C7.6 8.28 6.95 8.89 6.95 10.13C6.95 11.37 7.85 12.57 7.98 12.74C8.1 12.9 9.75 15.46 12.27 16.55C12.87 16.81 13.33 16.96 13.7 17.08C14.3 17.27 14.85 17.24 15.28 17.18C15.76 17.11 16.77 16.57 16.98 15.97C17.19 15.37 17.19 14.86 17.13 14.75C17.07 14.65 16.92 14.59 16.67 14.47L16.55 14.36Z" />
  </svg>
);

const GoogleMapsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M12 2C7.58 2 4 5.58 4 10c0 5.25 8 12 8 12s8-6.75 8-12c0-4.42-3.58-8-8-8z" fill="#EA4335" />
    <circle cx="12" cy="10" r="3.2" fill="#FFFFFF" />
  </svg>
);

export default function Footer({
  onOpenWizard,
  onOpenAI,
  onOpenCalendly,
}: FooterProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = (number: string) => {
    navigator.clipboard.writeText(number);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <footer className="w-full bg-[#FAF7F2] border-t border-neutral-300 text-black text-xs pt-10 sm:pt-14 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 sm:space-y-10">

        {/* 1. TOP CALLOUT BANNER: URGENT APPLICATION & WALK-IN DESK */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0a1829] via-[#0e203d] to-[#173059] p-6 sm:p-8 text-white shadow-xl border border-[#244374] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#e2c275] text-[11px] font-mono font-bold">
              <Zap className="w-3.5 h-3.5 text-[#e2c275]" />
              <span>URGENT TRAVEL OR BLOCKED APPLICATION?</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Get Your Passport Documents Pre-Checked Online Anywhere in India
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed font-sans">
              Error-free online document audits, form filing, and PSK/POPSK slot guidance across all 36 Indian states &amp; UTs—or walk in at our Sonipat POPSK-adjacent HQ.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenWizard("Tatkaal Passport")}
              className="px-5 py-2.5 rounded-xl bg-[#e2c275] hover:bg-[#d8b560] text-[#0e203d] font-black text-xs flex items-center gap-1.5 transition-all shadow-md hover:shadow-lg font-mono"
            >
              <span>Tatkaal Fast-Track</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href="tel:+917082942901"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2 border border-white/20 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-white" />
              <span>Call Hotline</span>
            </a>
            <a
              href="https://wa.me/917082942901?text=Hi%2C%20I%20need%20urgent%20help%20with%20my%20passport%20application."
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs flex items-center gap-2 transition-colors shadow-xs"
            >
              <WhatsAppAppIcon className="w-4 h-4" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        {/* Highlight Banner (Live Weekly Counter) */}
        <div className="flex justify-center my-4">
          <div className="highlight-banner">
            More than 93 applications done in the last week!
          </div>
        </div>

        {/* 2. RE-ENGINEERED 12-COLUMN MAIN FOOTER GRID WITH INTERACTIVE APP CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">

          {/* Col 1: Brand Authority & Physical Walk-In Hub (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-300 p-1.5 flex items-center justify-center shrink-0 shadow-sm">
                <img 
                  src="/logo.png" 
                  alt="The Passports Experts India Logo" 
                  className="h-full w-auto object-contain" 
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-black text-black tracking-wider uppercase block">
                    The Passports Experts <span className="text-black">India</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] bg-black text-white font-mono font-bold">
                    Experts
                  </span>
                </div>
                <span className="block text-[10px] text-neutral-600 font-mono font-bold tracking-tight">
                  ARCHITECTS OF SPEED &amp; COMPLIANCE
                </span>
              </div>
            </div>

            <p className="text-xs text-neutral-700 leading-relaxed font-medium">
              India&apos;s premier private documentation and statutory compliance consultancy. We ensure your critical passport, biometric, and government applications pass through official channels on the very first attempt with zero rejection risk.
            </p>

            {/* Google Rating Badge with Official Multi-Color Google G */}
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-3.5 py-2 rounded-xl bg-white border border-neutral-200 hover:border-black shadow-xs hover:shadow-md transition-all group"
            >
              <GoogleAppIcon className="w-4 h-4 shrink-0" />
              <div className="flex items-center gap-1">
                <div className="flex text-amber-400 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-mono font-black text-xs text-black ml-1">4.9 / 5.0</span>
              </div>
              <span className="text-[11px] text-neutral-500 font-medium group-hover:text-black transition-colors">
                (250+ Google Reviews ↗)
              </span>
            </a>

            {/* Walk-In Headquarters Interactive Card */}
            <div className="p-3.5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-black shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-black uppercase tracking-wider text-black flex items-center gap-1.5">
                      <span>Walk-In Headquarters</span>
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-mono font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                        <span>OPEN</span>
                      </span>
                    </div>
                    <p className="font-mono text-neutral-700 text-[11px] leading-snug mt-0.5">
                      SCO 2, Model Town, Old DC Road, Beside Post Office &amp; POPSK, Sonipat, Haryana – 131001
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Google Maps Directions Button */}
              <a
                href={SONIPAT_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-1.5 px-3 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-black font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors border border-neutral-300 font-mono"
              >
                <GoogleMapsAppIcon className="w-3.5 h-3.5" />
                <span>Get Directions on Google Maps ↗</span>
              </a>

              {/* Hotlines Grid with Copy Trigger */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-neutral-100">
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF7F2] border border-neutral-200">
                  <a href="tel:+917082942901" className="flex items-center gap-1.5 text-black hover:underline">
                    <Phone className="w-3 h-3 text-black shrink-0" />
                    <span className="font-mono font-bold text-[11px]">+91-70829-42901</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyPhone("+917082942901")}
                    title="Copy phone number"
                    className="p-1 hover:bg-white rounded text-neutral-500 hover:text-black transition-colors"
                  >
                    {copiedPhone ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>

                <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF7F2] border border-neutral-200">
                  <a href="tel:+917082140257" className="flex items-center gap-1.5 text-black hover:underline">
                    <Phone className="w-3 h-3 text-black shrink-0" />
                    <span className="font-mono font-bold text-[11px]">+91-70821-40257</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyPhone("+917082140257")}
                    title="Copy phone number"
                    className="p-1 hover:bg-white rounded text-neutral-500 hover:text-black transition-colors"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Book a Call (Calendly) Trigger */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenCalendly?.({ source: "footer" })}
                  className="w-full min-h-[40px] py-2 px-3 rounded-lg bg-black hover:bg-neutral-800 text-white font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Book a Call</span>
                </button>
                <Link
                  href="/book-call"
                  className="w-full min-h-[40px] py-2 px-3 rounded-lg bg-white hover:bg-neutral-100 text-black font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors border border-neutral-300"
                >
                  <span>Schedule Page</span>
                  <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              {/* Email & Hours */}
              <div className="flex items-center justify-between pt-1 text-[11px] text-neutral-600">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3 h-3 text-black shrink-0" />
                  <a href="mailto:infotech@thepassportsexperts.com" className="font-mono text-black hover:underline font-medium">
                    infotech@thepassportsexperts.com
                  </a>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-neutral-500">
                  <Clock className="w-3 h-3 text-neutral-500" />
                  <span>Mon–Sat (9am–7pm)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Passport Services (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center justify-between font-black text-xs uppercase tracking-wider text-black pb-2 border-b border-neutral-300">
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-black" />
                <span>Passport Services</span>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 font-bold">7 SERVICES</span>
            </div>

            <ul className="space-y-1.5 text-neutral-800 text-xs font-medium">
              <li>
                <button 
                  onClick={() => onOpenWizard("Fresh Passport")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">Fresh / Normal Passport</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500 bg-neutral-100 group-hover:bg-neutral-200 px-1.5 py-0.5 rounded">
                    10–20D
                  </span>
                </button>
              </li>

              {/* Tatkaal Fast-Track Featured Card */}
              <li>
                <button 
                  onClick={() => onOpenWizard("Tatkaal Passport")}
                  className="w-full p-2 rounded-xl bg-black text-white hover:bg-neutral-900 transition-all text-left flex items-center justify-between shadow-xs group"
                >
                  <div className="flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0 fill-amber-400" />
                    <span className="font-bold text-white tracking-tight">Tatkaal Fast-Track</span>
                  </div>
                  <span className="text-[9px] font-mono font-black px-1.5 py-0.5 rounded bg-amber-400 text-black flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                    <span>1–3 DAYS</span>
                  </span>
                </button>
              </li>

              <li>
                <button 
                  onClick={() => onOpenWizard("Passport Renewal")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">Renewal &amp; Re-issue</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">Expired / Damaged</span>
                </button>
              </li>

              <li>
                <button 
                  onClick={() => onOpenWizard("Minor Passport")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">Minor Passport</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">Annexure D</span>
                </button>
              </li>

              <li>
                <button 
                  onClick={() => onOpenWizard("Lost/Damaged Passport")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">Lost or Damaged Booklet</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">Form L</span>
                </button>
              </li>

              <li>
                <button 
                  onClick={() => onOpenWizard("PCC (Police Clearance)")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">Police Clearance (PCC)</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">Embassy</span>
                </button>
              </li>

              <li>
                <a 
                  href="#passport-types"
                  className="w-full p-2 rounded-xl bg-white border border-neutral-200 hover:border-black transition-all text-left flex items-center justify-between shadow-xs group font-bold text-black"
                >
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-black shrink-0" />
                    <span>Official Passport Types Guide</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Allied Government Documentation (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center justify-between font-black text-xs uppercase tracking-wider text-black pb-2 border-b border-neutral-300">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                <span>Allied Documentation</span>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 font-bold">STATUTORY</span>
            </div>

            <ul className="space-y-1.5 text-neutral-800 text-xs font-medium">
              <li>
                <button 
                  onClick={() => onOpenWizard("Gazette Notification")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">Gazette Name Change</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">Govt of India</span>
                </button>
              </li>

              <li>
                <button 
                  onClick={() => onOpenWizard("PAN Card Services")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">PAN Card (New &amp; Updates)</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">NSDL / UTI</span>
                </button>
              </li>

              <li>
                <button 
                  onClick={() => onOpenWizard("Aadhaar HOF Update")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2">
                    <Fingerprint className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">Aadhaar Address via HOF</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">UIDAI</span>
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onOpenWizard("Birth & Death CRS Certificates")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <FileCheck className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">Birth &amp; Death CRS Certificates</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">Municipal</span>
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onOpenWizard("Caste & Income Certificates")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">Caste &amp; Income Certificates</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">Tehsildar</span>
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onOpenWizard("EWS Reservation Certificate")}
                  className="w-full p-2 rounded-xl hover:bg-white hover:border-neutral-300 border border-transparent transition-all text-left flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-neutral-600 group-hover:text-black shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">EWS Reservation Certificate</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">&lt; 8 Lakh</span>
                </button>
              </li>

              {/* Tatkaal 3-of-13 Reading Guide Link */}
              <li>
                <Link
                  href="/tatkaal-3-out-of-13-documents-rule"
                  className="w-full p-2 rounded-xl bg-amber-50 hover:bg-amber-100/80 border border-amber-300/80 transition-all text-left flex items-center justify-between group shadow-2xs"
                >
                  <div className="flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-amber-700 shrink-0 fill-amber-500" />
                    <span className="font-bold text-amber-950">Tatkaal 3-of-13 Rule Guide</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded bg-black text-white text-[9px] font-mono font-bold">
                    READ GUIDE
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Interactive Tools & Apps Suite (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center justify-between font-black text-xs uppercase tracking-wider text-black pb-2 border-b border-neutral-300">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-black" />
                <span>Interactive Apps</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-600 font-bold">ONLINE</span>
            </div>

            {/* App Card 1: WhatsApp Live Desk */}
            <a 
              href="https://wa.me/917082942901?text=Hi%2C%20I%20need%20expert%20help%20with%20my%20passport."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full p-3 rounded-2xl bg-white border border-[#25D366]/40 hover:border-[#25D366] shadow-xs hover:shadow-md transition-all text-left flex items-start gap-3 group relative overflow-hidden"
            >
              <div className="w-9 h-9 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <WhatsAppAppIcon className="w-5 h-5 fill-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-black text-black text-xs block leading-tight">
                    WhatsApp Desk
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-mono font-bold whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    LIVE
                  </span>
                </div>
                <span className="text-[10px] text-neutral-600 block mt-0.5 leading-snug">
                  Direct Advisor Chat &amp; Document Send
                </span>
              </div>
            </a>

            {/* App Card 2: Ask Passport Exp. AI */}
            <button 
              type="button"
              onClick={onOpenAI}
              className="w-full p-3 rounded-2xl bg-gradient-to-br from-neutral-900 to-black text-white hover:from-black hover:to-neutral-900 shadow-sm hover:shadow-md transition-all text-left flex items-start gap-3 group relative overflow-hidden"
            >
              <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 text-amber-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Sparkles className="w-4 h-4 fill-amber-300 text-amber-300" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-black text-white text-xs block leading-tight">
                    Passport AI Bot
                  </span>
                  <span className="shrink-0 px-1.5 py-0.5 rounded bg-amber-400 text-black text-[9px] font-mono font-black whitespace-nowrap">
                    24/7 AI
                  </span>
                </div>
                <span className="text-[10px] text-neutral-300 block mt-0.5 leading-snug">
                  Instant Guidelines &amp; Rules Solver
                </span>
              </div>
            </button>

            {/* App Card 3: Google Reviews */}
            <a 
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full p-3 rounded-2xl bg-white border border-neutral-200 hover:border-blue-400 shadow-xs hover:shadow-md transition-all text-left flex items-start gap-3 group"
            >
              <div className="w-9 h-9 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <GoogleAppIcon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-black text-black text-xs block leading-tight">
                    Google Reviews
                  </span>
                  <span className="shrink-0 font-mono text-amber-600 font-bold text-[10px] whitespace-nowrap">
                    4.9 ★
                  </span>
                </div>
                <span className="text-[10px] text-neutral-600 block mt-0.5 leading-snug">
                  250+ Verified Testimonials ↗
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* 3. NATIONWIDE HUBS QUICK NAVIGATION STRIP */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-black shrink-0" />
              <span className="font-black text-black uppercase tracking-wider text-[11px]">
                Regional Corridors &amp; 100% Online Service Hubs:
              </span>
            </div>
            <span className="text-[11px] font-mono text-neutral-500 font-semibold">
              Sonipat Walk-In HQ • All India PSK/RPO Jurisdiction
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold">
            <Link 
              href="/passport-agent-sonipat"
              className="px-2.5 py-1 rounded-lg bg-black text-white hover:bg-neutral-800 transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Sonipat HQ</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </Link>

            <Link 
              href="/passport-agent-delhi"
              className="px-2.5 py-1 rounded-lg bg-neutral-900 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Delhi NCR</span>
              <span className="text-[9px] text-amber-300 font-bold">PINNED</span>
            </Link>

            <Link 
              href="/passport-services-in-haryana"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Haryana (22 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-punjab"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Punjab (23 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-uttar-pradesh"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Uttar Pradesh (75 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-maharashtra"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Maharashtra (36 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-gujarat"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Gujarat (33 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-karnataka"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Karnataka (31 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-tamil-nadu"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Tamil Nadu (38 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-kerala"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Kerala (14 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-delhi"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Delhi (11 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">UT</span>
            </Link>

            <Link 
              href="/passport-services-in-telangana"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Telangana (33 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-andhra-pradesh"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Andhra Pradesh (26 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-west-bengal"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>West Bengal (23 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-rajasthan"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Rajasthan (33 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-bihar"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Bihar (38 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-madhya-pradesh"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Madhya Pradesh (55 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-odisha"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Odisha (30 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-jharkhand"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Jharkhand (24 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-assam"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Assam (35 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-chhattisgarh"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Chhattisgarh (33 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-uttarakhand"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Uttarakhand (13 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-himachal-pradesh"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Himachal Pradesh (12 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-jammu-and-kashmir"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Jammu &amp; Kashmir (20 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">UT</span>
            </Link>

            <Link 
              href="/passport-services-in-goa"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Goa (3 Districts / 12 Talukas)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-chandigarh"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Chandigarh (UT &amp; Tricity)</span>
              <span className="text-[9px] text-emerald-300 font-bold">UT</span>
            </Link>

            <Link 
              href="/passport-services-in-sikkim"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Sikkim (6 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-nagaland"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Nagaland (17 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-mizoram"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Mizoram (11 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-arunachal-pradesh"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Arunachal Pradesh (28 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-puducherry"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Puducherry (4 Enclaves / 4 RPOs)</span>
              <span className="text-[9px] text-emerald-300 font-bold">UT</span>
            </Link>

            <Link 
              href="/passport-services-in-ladakh"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Ladakh (7 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">UT</span>
            </Link>

            <Link 
              href="/passport-services-in-dadra-nagar-haveli-daman-diu"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>DNH &amp; Daman Diu (3 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">UT</span>
            </Link>

            <Link 
              href="/passport-services-in-andaman-and-nicobar-islands"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Andaman &amp; Nicobar (3 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">UT</span>
            </Link>

            <Link 
              href="/passport-services-in-lakshadweep"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Lakshadweep (10 Islands)</span>
              <span className="text-[9px] text-emerald-300 font-bold">UT</span>
            </Link>

            <Link 
              href="/passport-services-in-manipur"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Manipur (16 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-meghalaya"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Meghalaya (12 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link 
              href="/passport-services-in-tripura"
              className="px-2.5 py-1 rounded-lg bg-emerald-950 text-white hover:bg-black transition-colors flex items-center gap-1 font-mono text-[11px]"
            >
              <span>Tripura (8 Districts)</span>
              <span className="text-[9px] text-emerald-300 font-bold">STATE</span>
            </Link>

            <Link
              href="/apostille-services-india"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold transition-colors text-[11px]"
            >
              MEA Apostille
            </Link>

            <Link
              href="/passport-annexure-j"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold transition-colors text-[11px]"
            >
              Annexure J Guide
            </Link>

            <Link
              href="/passport-annexures"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold transition-colors text-[11px]"
            >
              All Annexures
            </Link>

            <Link
              href="/passport-document-checklist"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold transition-colors text-[11px]"
            >
              Document Checklist
            </Link>

            <Link
              href="/passport-fees-india"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold transition-colors text-[11px]"
            >
              Passport Fees
            </Link>

            <Link
              href="/passport-police-verification-guide"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold transition-colors text-[11px]"
            >
              Police Verification
            </Link>

            <Link 
              href="/passport-agent-mumbai"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors text-[11px]"
            >
              Mumbai (Online)
            </Link>

            <Link 
              href="/passport-agent-bangalore"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors text-[11px]"
            >
              Bengaluru (Online)
            </Link>

            <Link 
              href="/passport-agent-hyderabad"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors text-[11px]"
            >
              Hyderabad (Online)
            </Link>

            <Link 
              href="/passport-agent-pune"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors text-[11px]"
            >
              Pune (Online)
            </Link>

            <Link 
              href="/passport-agent-chennai"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors text-[11px]"
            >
              Chennai (Online)
            </Link>

            <Link 
              href="/passport-agent-kolkata"
              className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors text-[11px]"
            >
              Kolkata (Online)
            </Link>
          </div>
        </div>

        {/* 4. FOUR TRUST & COMPLIANCE BADGES STRIP */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-neutral-200 shadow-xs hover:border-black transition-colors">
            <div className="w-8 h-8 rounded-xl bg-neutral-100 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4 text-black" />
            </div>
            <div>
              <div className="font-bold text-xs text-black leading-tight">Bank-Grade SSL</div>
              <div className="text-[10px] text-neutral-500 font-mono">256-Bit Encrypted Handling</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-neutral-200 shadow-xs hover:border-black transition-colors">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <div className="font-bold text-xs text-black leading-tight">100% Error-Free Pass</div>
              <div className="text-[10px] text-neutral-500 font-mono">Pre-Vetted Counter Clearance</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-neutral-200 shadow-xs hover:border-black transition-colors">
            <div className="w-8 h-8 rounded-xl bg-neutral-100 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-black" />
            </div>
            <div>
              <div className="font-bold text-xs text-black leading-tight">POPSK Adjacent Hub</div>
              <div className="text-[10px] text-neutral-500 font-mono">SCO 2, Model Town Sonipat</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-neutral-200 shadow-xs hover:border-black transition-colors">
            <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            </div>
            <div>
              <div className="font-bold text-xs text-black leading-tight">150K+ Happy Clients</div>
              <div className="text-[10px] text-neutral-500 font-mono">All-India Jurisdiction</div>
            </div>
          </div>
        </div>

        {/* 5. STATUTORY MANDATORY LEGAL DISCLAIMER */}
        <div className="p-6 rounded-3xl bg-white border border-neutral-300 text-[11px] text-neutral-700 leading-relaxed space-y-2 shadow-sm">
          <div className="flex items-center gap-2 text-black font-bold text-xs">
            <Shield className="w-4 h-4 text-black shrink-0" />
            <span>STATUTORY COMPLIANCE &amp; MANDATORY LEGAL DISCLAIMER</span>
          </div>
          <p>
            The Passports Experts is an independent premier private documentation, advisory, and facilitation consultancy. We provide professional document vetting, error-free form filing assistance, affidavit drafting, and expedited appointment orientation services for citizens across India. <strong>We are not a government agency and are not affiliated with the Ministry of External Affairs (MEA), Regional Passport Offices (RPO), or the Government of India.</strong> Official government passport applications can be filed directly by citizens at the official government portal{" "}
            <a 
              href="https://www.passportindia.gov.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-black font-bold underline hover:text-blue-700"
            >
              passportindia.gov.in
            </a>
            . Our consultancy and facilitation fees are entirely separate from the statutory government fees deposited to the MEA.
          </p>
        </div>

        {/* 6. ELEVATED BOTTOM FOOTER STRIP WITH FLOATING WIDGET CLEARANCE */}
        <div className="pt-6 border-t border-neutral-300 flex flex-col lg:flex-row items-center justify-between gap-4 text-neutral-600 text-[11px] px-2 sm:px-12 md:px-20 text-center lg:text-left">
          <div>
            &copy; 2026 The Passports Experts. All rights reserved. Registered Private Documentation Hub, Sonipat, Haryana.
          </div>

          <FooterSocialLinks />
          
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3 font-medium">
            <span className="font-mono text-black font-bold">SCO 2, MODEL TOWN, SONIPAT – 131001</span>
            <span className="text-neutral-400">·</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>POPSK Sonipat Active Desk (Mon–Sat 9AM–7PM)</span>
            </span>
            <BackToTopButton />
          </div>
        </div>

      </div>
    </footer>
  );
}

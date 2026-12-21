"use client";

import React, { useState } from "react";
import { 
  Star, 
  MapPin, 
  Phone, 
  Award, 
  ExternalLink,
  Clock,
  Lock,
  Zap,
  Globe,
  Users
} from "lucide-react";
import reviewsJson from "@/data/reviews.json";

interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  text: string;
  badge: string;
  location: string;
  service: string;
  source: string;
}

const REVIEWS: ReviewItem[] = reviewsJson as ReviewItem[];
const GOOGLE_WRITE_REVIEW_URL = "https://g.page/r/CfO5OIF3h4c2EAE/review";

const GOOGLE_REVIEWS_URL = "https://www.google.com/search?q=THE+PASSPORT+EXPERTS+PASSPORT+AGENT+CSC+PASSPORT+SEVA+KENDRA&oq=THE+PASSPORT+EXPERTS+PASSPORT+AGENT+CSC+PASSPORT+SEVA+KENDRA&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQIRigATIHCAIQIRigATIHCAMQIRigATIHCAQQIRiSAzIHCAUQIRiSAzIHCAYQIRiSAzIHCAcQIRiSA9IBBzkyNmowajeoAgCwAgA&sourceid=chrome&ie=UTF-8#sv=CAwS8gMKBmxjbF9wdhJ2CgNwdnESb0NnMHZaeTh4TVd4ek5HSTJiR0o0SWtJS1BGUklSU0JRUVZOVFVFOVNWQ0JGV0ZCRlVsUlRJRkJCVTFOUVQxSlVJRUZIUlU1VUlFTlRReUJRUVZOVFVFOVNWQ0JUUlZaQklFdEZUa1JTUVJBQ0dBTRKEAgoDbHFpEvwBQ2p4VVNFVWdVRUZUVTFCUFVsUWdSVmhRUlZKVVV5QlFRVk5UVUU5U1ZDQkJSMFZPVkNCRFUwTWdVRUZUVTFCUFVsUWdVMFZXUVNCTFJVNUVVa0ZJM0pLTnhlQ3lnSUFJV21JUUFCQUJFQUlRQXhBRUVBVVFCaEFIRUFnWUFCZ0JHQUlZQXhnRUdBVVlCaGdIR0FnaVBIUm9aU0J3WVhOemNHOXlkQ0JsZUhCbGNuUnpJSEJoYzNOd2IzSjBJR0ZuWlc1MElHTnpZeUJ3WVhOemNHOXlkQ0J6WlhaaElHdGxibVJ5WVpJQkRuQmhjM053YjNKMFgyRm5aVzUwEhIKA3RicxILbHJmOiEzc0lBRT0SQQoBcRI8VEhFIFBBU1NQT1JUIEVYUEVSVFMgUEFTU1BPUlQgQUdFTlQgQ1NDIFBBU1NQT1JUIFNFVkEgS0VORFJBGhJsb2NhbC1wbGFjZS12aWV3ZXIYCiD89rT6Cg";

function renderReviewCard(review: ReviewItem) {
  const starCount = Math.max(1, Math.min(5, Math.round(review.rating || 5)));

  return (
    <div
      key={review.id}
      className="p-5 rounded-2xl bg-white border border-neutral-200 flex flex-col shadow-md hover:shadow-lg transition-shadow h-full"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex text-amber-400 gap-0.5 shrink-0">
          {[...Array(starCount)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          ))}
        </div>
        {review.badge ? (
          <span className="text-[10px] font-mono text-white bg-black px-2 py-0.5 rounded font-bold shrink-0">
            {review.badge}
          </span>
        ) : null}
      </div>

      <p className="text-xs text-neutral-700 leading-relaxed italic mb-4">
        &quot;{review.text}&quot;
      </p>

      <div className="mt-auto pt-3 border-t border-neutral-200 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="font-bold text-xs text-black truncate">{review.name}</div>
          {review.location ? (
            <div className="text-[11px] text-neutral-600 font-mono mt-0.5 truncate">
              {review.location}
            </div>
          ) : null}
        </div>
        {review.service ? (
          <span className="text-[11px] font-mono font-bold text-black text-right shrink-0">
            {review.service}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export default function TestimonialsAndTrust() {
  const [activeLocationTab, setActiveLocationTab] = useState<"sonipat" | "delhi">("sonipat");

  return (
    <section id="why-us" className="py-8 sm:py-12 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* 1. WHY CHOOSE US - THE DEFINITIVE ADVANTAGE (White Background = Black Text) */}
      <div className="rounded-3xl bg-white border border-neutral-200 p-6 sm:p-10 mb-8 sm:mb-12 shadow-xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Copy & Stats */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-black border border-neutral-300 text-xs font-mono font-bold mb-4 shadow-sm">
                <Award className="w-3.5 h-3.5 text-black" />
                <span>THE DEFINITIVE ADVANTAGE</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-black tracking-tight leading-tight">
                We Are Not Mere Agents—We Are Your Architects of Speed &amp; Compliance.
              </h2>

              <p className="text-xs sm:text-sm text-neutral-600 mt-4 leading-relaxed font-sans">
                Government documentation rules in India are strict and unforgiving. A single character mismatch between your Aadhaar card and 10th marksheet, or a minor error on an Annexure, can result in your appointment being turned away at the Passport Seva Kendra counter.
              </p>

              {/* Static Pan-India Trust Highlight */}
              <div className="mt-5">
                <div className="highlight-banner">
                  All-India Online Document Pre-Check • 36 States &amp; UTs
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-neutral-200 text-left">
              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#0f172a] border border-[#1e293b] shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#1e293b] flex items-center justify-center shrink-0 border border-[#334155]/60">
                  <Lock className="w-6 h-6 text-[#38bdf8]" />
                </div>
                <div>
                  <div className="text-2xl font-black text-white font-mono leading-none tracking-tight">Pre-Check</div>
                  <div className="text-xs font-semibold text-[#CBD5E1] mt-1">Before Submission</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#0f172a] border border-[#1e293b] shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#1e293b] flex items-center justify-center shrink-0 border border-[#334155]/60">
                  <Zap className="w-6 h-6 text-[#38bdf8]" />
                </div>
                <div>
                  <div className="text-2xl font-black text-white font-mono leading-none tracking-tight">Guidance</div>
                  <div className="text-xs font-semibold text-[#CBD5E1] mt-1">At Every Step</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#0f172a] border border-[#1e293b] shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#1e293b] flex items-center justify-center shrink-0 border border-[#334155]/60">
                  <Globe className="w-6 h-6 text-[#38bdf8]" />
                </div>
                <div>
                  <div className="text-2xl font-black text-white font-mono leading-none tracking-tight">All India</div>
                  <div className="text-xs font-semibold text-[#CBD5E1] mt-1">PSK/RPO Jurisdiction</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#0f172a] border border-[#1e293b] shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#1e293b] flex items-center justify-center shrink-0 border border-[#334155]/60">
                  <Users className="w-6 h-6 text-[#38bdf8]" />
                </div>
                <div>
                  <div className="text-2xl font-black text-white font-mono leading-none tracking-tight">Pan-India</div>
                  <div className="text-xs font-semibold text-[#CBD5E1] mt-1">Clients Served Online</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Passport Services Boardroom Presentation Image */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full rounded-2xl overflow-hidden border border-neutral-200 shadow-xl group">
              <img
                src="/assets/passport-advantage.png"
                alt="The Passports Experts Boardroom Presentation"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. REPUTATION & REAL CLIENT STORIES */}
      <div className="mb-8 sm:mb-12">
        <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
          <div className="flex items-center justify-center gap-1 text-black mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
            <span className="text-xs font-bold text-black ml-2 font-mono">4.8 / 5.0 Google Rating</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black text-black">
            Real Stories, Real Success
          </h3>
          <p className="text-xs text-neutral-600 mt-1">
            Verified experiences from citizens who received their passports &amp; government documents with zero defects.
          </p>
        </div>

        {/* Seamless Google My Business Summary Strip */}
        <div className="w-full border-y border-[rgba(255,255,255,0.08)] py-5 sm:py-6 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Left Side: Google G Icon + Label + 4.8 + Stars + Verified Reviews */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
            <div className="flex items-center gap-2.5">
              <svg className="w-7 h-7 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
              <span className="text-sm sm:text-base font-bold text-neutral-900">
                Google My Business
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black text-neutral-900 font-mono leading-none">
                4.8
              </span>
              <div className="flex text-amber-400 gap-0.5" aria-label="4.8 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            <span className="text-xs font-semibold text-neutral-600">
              Based on 496 Google Reviews
            </span>
          </div>

          {/* Right Side: Action Buttons */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-end gap-2.5 shrink-0">
            <a
              href={GOOGLE_WRITE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] py-2 px-4 rounded-xl bg-white hover:bg-neutral-100 border border-[#3B82F6]/60 text-[#F8FAFC] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-xs whitespace-nowrap"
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
              <span>Write a Google Review</span>
            </a>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] py-2 px-4 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-sm whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
              <span>Read All Reviews</span>
            </a>
          </div>
        </div>

        {/* Unified Equal-Height Responsive Review Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {REVIEWS.map((rev) => renderReviewCard(rev))}
        </div>
      </div>

      {/* 3. PAN-INDIA ONLINE COVERAGE + WALK-IN HUBS */}
      <div id="location" className="rounded-3xl bg-white border border-[#CBD5E1] p-6 sm:p-10 shadow-xl space-y-8">
        {/* Pan-India Online Services Callout FIRST (Primary National Position) */}
        <div className="p-6 rounded-2xl bg-[#0F172A] text-white border border-[#1E293B] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.35)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[11px] font-semibold tracking-[0.08em] uppercase text-[#F3D078]">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#F3D078] shadow-[0_0_6px_rgba(243,208,120,0.85)] shrink-0"
                aria-hidden="true"
              />
              <span>PAN INDIA SERVICE AVAILABLE</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white">
              Online Passport Assistance Across India&apos;s Major Metro Cities
            </h3>
            <p className="text-xs sm:text-sm text-[#CBD5E1] max-w-2xl leading-relaxed">
              Zero physical office visits required. We audit your documents digitally over WhatsApp and prepare your application for your nearest PSK or POPSK across India&apos;s top metro hubs—with full PAN-India support.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 sm:gap-3 shrink-0 justify-center md:justify-end md:max-w-[430px] lg:max-w-[490px]">
            {[
              { name: "Mumbai", slug: "mumbai" },
              { name: "Delhi NCR", slug: "delhi" },
              { name: "Bangalore", slug: "bangalore" },
              { name: "Hyderabad", slug: "hyderabad" },
              { name: "Pune", slug: "pune" },
              { name: "Chennai", slug: "chennai" },
              { name: "Kolkata", slug: "kolkata" },
            ].map((c) => (
              <a
                key={c.slug}
                href={`/passport-agent-${c.slug}`}
                className="group min-h-[42px] px-3.5 py-2 flex items-center justify-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold border border-white/15 hover:border-[rgba(212,175,55,0.5)] transition-all duration-200 whitespace-nowrap"
              >
                <span>{c.name}</span>
                <span
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 text-[#F3D078]"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Walk-In City Tab Switcher (Secondary Physical HQ) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.35)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[11px] font-semibold tracking-[0.08em] uppercase text-[#F3D078]">
              <MapPin className="w-3.5 h-3.5 text-[#F3D078] shrink-0" aria-hidden="true" />
              <span>WALK-IN HQ &amp; NCR DESK</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight mt-2">
              Prefer Visiting in Person? Walk-In Offices (Sonipat &amp; Delhi NCR)
            </h4>
          </div>

          <div className="w-full sm:w-auto grid grid-cols-2 sm:flex items-center gap-2 p-1.5 rounded-xl bg-neutral-100 border border-neutral-200">
            <button
              type="button"
              onClick={() => setActiveLocationTab("sonipat")}
              className={`min-h-[44px] flex items-center justify-center text-center px-3 sm:px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeLocationTab === "sonipat"
                  ? "bg-black text-white shadow-sm font-black"
                  : "bg-transparent text-neutral-600 hover:text-black hover:bg-neutral-200/50"
              }`}
            >
              Sonipat (Headquarters)
            </button>
            <button
              type="button"
              onClick={() => setActiveLocationTab("delhi")}
              className={`min-h-[44px] flex items-center justify-center text-center px-3 sm:px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeLocationTab === "delhi"
                  ? "bg-black text-white shadow-sm font-black"
                  : "bg-transparent text-neutral-600 hover:text-black hover:bg-neutral-200/50"
              }`}
            >
              Delhi NCR (Regional Desk)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="flex flex-col justify-center space-y-4">
            {activeLocationTab === "sonipat" ? (
              <>
                <h4 className="text-2xl font-black text-black tracking-tight">
                  Located Right Beside the Sonipat POPSK
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Our primary walk-in consultation office is situated strategically right adjacent to the Post Office Passport Seva Kendra (POPSK) in Model Town, Sonipat. Walk in for instant document photocopying, notarization, affidavit drafting, and direct appointment orientation.
                </p>

                <div className="space-y-3 pt-2 text-xs text-black">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FAF7F2] border border-neutral-200">
                    <MapPin className="w-4 h-4 text-black shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-black">Physical Address:</strong>
                      <div className="font-mono text-neutral-700 mt-0.5">
                        Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-[#FAF7F2] border border-neutral-200 flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-black shrink-0" />
                      <div>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase block font-bold">Hotline</span>
                        <a href="tel:+917082942901" className="font-bold text-black hover:underline">
                          +91-70829-42901
                        </a>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FAF7F2] border border-neutral-200 flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-black shrink-0" />
                      <div>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase block font-bold">Walk-in Hours</span>
                        <span className="font-bold text-black">Mon - Sun (6am - 10pm)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h4 className="text-2xl font-black text-black tracking-tight">
                  Priority Tatkaal &amp; RPO Delhi Liaison Desk
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Dedicated expedited support across Delhi NCR, serving applicants visiting RPO Delhi (Bhikaji Cama Place), PSK Jhandewalan, PSK Shalimar Place, and PSK Gurugram. Fast-track Tatkaal appointments and complex mismatch clearance.
                </p>

                <div className="space-y-3 pt-2 text-xs text-black">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FAF7F2] border border-neutral-200">
                    <MapPin className="w-4 h-4 text-black shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-black">Coverage Jurisdiction:</strong>
                      <div className="font-mono text-neutral-700 mt-0.5">
                        Central Delhi, South Delhi, West Delhi, North Delhi, Gurugram, Noida &amp; NCR
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-[#FAF7F2] border border-neutral-200 flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-black shrink-0" />
                      <div>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase block font-bold">Delhi Helpline</span>
                        <a href="tel:+917082942901" className="font-bold text-black hover:underline">
                          +91-70829-42901
                        </a>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FAF7F2] border border-neutral-200 flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-black shrink-0" />
                      <div>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase block font-bold">Tatkaal Window</span>
                        <span className="font-bold text-black">1–3 Days Fast-Track</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Interactive Embedded Official Google Maps (Standard Roadmap View, Switches between Sonipat & Delhi) */}
          <div className="rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.12)] shadow-md relative min-h-[360px] lg:min-h-0 h-full bg-[#0B1D3A] isolate z-0">
            {activeLocationTab === "sonipat" ? (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2000!2d77.02605565355395!3d28.986896510506625!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390db1eb02ce6be7%3A0x368787778138b9f3!2sThe%20Passports%20Experts!5e0!3m2!1sen!2sin!4v1795449017817!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="w-full h-full min-h-[360px] lg:min-h-full border-0 block"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="The Passports Experts Sonipat Location"
              />
            ) : (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5000!2d77.43156985092241!3d28.401095614135688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41c80f65e59b39fb%3A0x77ae63d82fd69197!2sThe%20Passports%20Experts!5e0!3m2!1sen!2sin!4v1795610894401!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="w-full h-full min-h-[360px] lg:min-h-full border-0 block"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="The Passports Experts Delhi Location"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

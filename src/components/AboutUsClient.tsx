"use client";

import React from "react";
import Link from "next/link";
import SitePageShell from "@/components/SitePageShell";
import Footer from "@/components/Footer";
import MsmeBadge from "@/components/MsmeBadge";
import { GOOGLE_WRITE_REVIEW_URL } from "@/lib/businessConfig";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Calendar,
  ArrowRight,
  Star,
  ExternalLink,
  CheckCircle2,
  Building2,
} from "lucide-react";

interface AboutUsClientProps {
  msmeUrn?: string;
  msmeCertificateUrl?: string;
}

export default function AboutUsClient({
  msmeUrn = "",
  msmeCertificateUrl = "",
}: AboutUsClientProps) {
  return (
    <SitePageShell whatsappContext="Hello The Passports Experts, I would like to learn more about your consultancy desk.">
      {(actions) => (
        <>
          <main className="home-uidai flex-1 bg-[#FFFFFF] text-[#333333]">
            <section className="w-full bg-[#F5F6F8] border-b border-[#E2E8F0] py-8 sm:py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
                <div className="text-xs font-semibold text-[#555555]">
                  <Link href="/" className="hover:text-[#0B3A75] hover:underline">
                    Home
                  </Link>{" "}
                  / <span className="text-[#0B3A75] font-bold">About Us</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B3A75] tracking-tight">
                  About The Passports Experts
                </h1>
                <p className="text-sm sm:text-base text-[#555555] max-w-2xl leading-relaxed">
                  Independent private passport &amp; civil documentation consultancy founded in 2011 by Rohit Khatri, situated right beside the Sonipat Model Town POPSK.
                </p>
              </div>
            </section>

            <section className="w-full py-10 sm:py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Overview */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-6 space-y-3">
                    <h2 className="text-xl font-bold text-[#0B3A75]">
                      Our Documentation Pre-Audit Standard
                    </h2>
                    <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                      Indian passport rules enforce zero-tolerance character matching across Aadhaar, PAN, Class 10th marksheets, and annexures. Our desk reviews documents line-by-line before submission—helping applicants across India avoid counter holds at Passport Seva Kendras (PSKs) and Post Office PSKs (POPSKs).
                    </p>
                    <div className="pt-2 flex flex-wrap gap-2.5">
                      <Link
                        href="/book-call"
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-[#FFFFFF] text-xs font-bold inline-flex items-center gap-2"
                      >
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <span>Book 10-Min Consultation</span>
                      </Link>
                      <Link
                        href="/passport-agent-sonipat"
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-[#F5F6F8] hover:bg-[#E2E8F0] border border-[#E2E8F0] text-[#0B3A75] text-xs font-bold inline-flex items-center gap-2"
                      >
                        <span>Visit Sonipat Desk</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-6 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <h2 className="text-sm font-bold text-[#0B3A75]">
                        Independent Private Consultancy Notice
                      </h2>
                      <p className="text-xs text-[#555555] leading-relaxed">
                        The Passports Experts is not affiliated with the Ministry of External Affairs (MEA), Regional Passport Offices, or Government of India. Citizens can submit applications directly on{" "}
                        <a
                          href="https://www.passportindia.gov.in"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#0B3A75] font-semibold underline"
                        >
                          passportindia.gov.in
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Business Credentials & Walk-In HQ */}
                <aside className="lg:col-span-5 space-y-5">
                  <div
                    id="credentials"
                    className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-6 space-y-4 shadow-xs"
                  >
                    <div className="flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-[#0B3A75]" aria-hidden="true" />
                      <h2 className="text-lg font-bold text-[#0B3A75]">
                        Business Credentials
                      </h2>
                    </div>

                    <div className="space-y-2.5 text-xs text-[#333333]">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong>Operating Entity:</strong> The Passports Experts (Private Documentation Consultancy, Est. 2011)
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#0B3A75] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong>Headquarters:</strong> Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001
                        </span>
                      </div>
                    </div>

                    <MsmeBadge urn={msmeUrn} certificateUrl={msmeCertificateUrl} />

                    <a
                      href={GOOGLE_WRITE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Leave a Google Review"
                      aria-label="Write a Google Review for The Passports Experts"
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] hover:border-[#0B3A75] hover:opacity-85 text-xs font-semibold transition-opacity cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Star className="w-4 h-4 fill-[#FDB913] text-[#FDB913]" aria-hidden="true" />
                        <span className="text-[#0B3A75] font-bold">4.8★</span>
                        <span className="text-[#555555]">(506+ Reviews)</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#0B3A75] shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-5 space-y-2.5 text-xs text-[#333333]">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                      <a href="tel:+917082942901" className="font-bold text-[#0B3A75] hover:underline">
                        +91-70829-42901
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                      <a href="mailto:infotech@thepassportsexperts.com" className="hover:text-[#0B3A75] hover:underline">
                        infotech@thepassportsexperts.com
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-[#555555]">
                      <Clock className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                      <span>Open 24/7</span>
                    </div>
                  </div>
                </aside>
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

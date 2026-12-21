"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  X,
  ArrowRight,
  BookOpenCheck,
  FileBadge2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface WelcomeServicesPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const MAJOR_SERVICES = [
  {
    title: "Passport Services",
    subtitle: "Fresh, Renewal, Tatkaal & Government Documents",
    imageSrc: "/images/quick-cards/apply-passport.jpg?v=2",
    imageAlt: "Republic of India Passport booklet and Indian flag",
    badge: "ACTIVE PAN-INDIA",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-200",
    href: "/services",
    cta: "Explore Passport Services",
    icon: BookOpenCheck,
    accent: "bg-black text-white",
  },
  {
    title: "Apostilles",
    subtitle: "MEA Document Legalization & Attestation",
    imageSrc: "/images/quick-cards/apostilles.jpg?v=2",
    imageAlt: "MEA Apostille Services for Personal, Educational & Commercial Documents",
    badge: "ACTIVE PAN-INDIA",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-200",
    href: "/apostilles",
    cta: "Open Apostille Guidelines",
    icon: FileBadge2,
    accent: "bg-[#F8FAFC] text-black border border-neutral-300",
  },
  {
    title: "PCC",
    subtitle: "MEA PCC Guidelines & Document Checklist",
    imageSrc: "/images/quick-cards/pcc.jpg?v=2",
    imageAlt: "Police Clearance Certificate (PCC) for International Travel & Employment",
    badge: "ACTIVE PAN-INDIA",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-200",
    href: "/pcc",
    cta: "Open PCC Guidelines",
    icon: ShieldCheck,
    accent: "bg-[#F8FAFC] text-black border border-neutral-300",
  },
];

export default function WelcomeServicesPopup({
  isOpen: controlledOpen,
  onClose,
}: WelcomeServicesPopupProps) {
  const [internalOpen, setInternalOpen] = useState(true);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const handleClose = () => {
    if (onClose) onClose();
    else setInternalOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-services-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F2] border border-neutral-300 shadow-2xl p-5 sm:p-7 text-black"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close service selector popup"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white hover:bg-neutral-100 border border-neutral-300 flex items-center justify-center text-black cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2 pr-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-neutral-300 text-[11px] font-mono font-bold text-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
            <span>The Passports Experts India</span>
          </div>
          <h2
            id="welcome-services-modal-title"
            className="text-xl sm:text-3xl font-black tracking-tight text-black leading-tight"
          >
            Choose a Service to Get Started
          </h2>
          <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed max-w-2xl">
            Select one of our three core service pillars below, or close this window to browse our Pan-India guides and jurisdiction hubs.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {MAJOR_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                onClick={handleClose}
                className="group rounded-2xl bg-white border border-neutral-300 hover:border-black overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <div className="flex flex-col">
                  <div className="relative w-full aspect-[3/2] overflow-hidden border-b border-neutral-200 bg-[#FAF7F2]">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.accent}`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span
                        className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full border ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-black text-black leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-4 sm:px-5 pb-4 sm:pb-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-black group-hover:translate-x-0.5 transition-transform">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[11px] text-neutral-600 leading-relaxed">
            Private consultancy assisting citizens across India. Official portal:{" "}
            <a
              href="https://www.passportindia.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-black"
            >
              passportindia.gov.in
            </a>
            .
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-neutral-200 hover:bg-neutral-300 text-black font-bold text-xs cursor-pointer transition-colors shrink-0"
          >
            Continue to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}

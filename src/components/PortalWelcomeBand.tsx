"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  ArrowRight,
  FileCheck2,
  BookOpen,
  Zap,
  FileBadge,
  IndianRupee,
  Upload,
  Calendar,
  ChevronDown,
} from "lucide-react";
import { getAllSearchRoutes, filterSearchRoutes } from "@/data/searchRoutes";

interface PortalWelcomeBandProps {
  onOpenWizard: (service?: string) => void;
}

export default function PortalWelcomeBand({ onOpenWizard }: PortalWelcomeBandProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const allRoutes = useMemo(() => getAllSearchRoutes(), []);
  const matchingRoutes = useMemo(
    () => filterSearchRoutes(query, allRoutes, 7),
    [query, allRoutes]
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    if (matchingRoutes.length > 0) {
      router.push(matchingRoutes[0].href);
    } else {
      router.push("/services");
    }
  };

  return (
    <section
      aria-labelledby="welcome-portal-heading"
      className="w-full bg-[#F5F6F8] border-y border-[#E2E8F0] py-8 sm:py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
        {/* 1. Centered Headline + Subtext + Rounded Search Bar */}
        <div
          style={{ "--portal-delay": "0ms" } as React.CSSProperties}
          className="portal-rise relative z-20 max-w-2xl mx-auto text-center space-y-3"
        >
          <div className="space-y-1">
            <h2
              id="welcome-portal-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#0B3A75] tracking-tight"
            >
              Welcome to thepassportsexperts
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#555555]">
              What do you want to do today?
            </p>
          </div>

          <div ref={searchBoxRef} className="relative w-full text-left pt-1">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="flex items-center w-full rounded-full bg-[#FFFFFF] border border-[#E2E8F0] focus-within:border-[#0B3A75] focus-within:ring-2 focus-within:ring-[#0B3A75]/15 shadow-sm p-1.5 pl-4 transition-all"
            >
              <Search
                className="w-4 h-4 text-[#555555] shrink-0 mr-2.5"
                aria-hidden="true"
              />
              <input
                type="text"
                inputMode="search"
                value={query}
                onFocus={() => setIsSearchOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                placeholder="Search services (e.g. Tatkaal, Renewal, PCC, Marriage Certificate, Fee)"
                aria-label="Search services"
                className="flex-1 min-w-0 bg-transparent text-sm text-[#333333] placeholder:text-[#555555]/80 focus:outline-none py-1.5"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="p-1.5 mr-1 rounded-full text-[#555555] hover:text-[#0B3A75] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="submit"
                aria-label="Search services"
                className="min-h-[40px] px-4 sm:px-5 rounded-full bg-[#0B3A75] hover:bg-[#082B57] text-[#FFFFFF] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Search</span>
              </button>
            </form>

            {isSearchOpen && (
              <div
                role="listbox"
                aria-label="Filtered passport and civil document services"
                className="absolute left-0 right-0 mt-2 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-2xl p-2 z-50 max-h-72 overflow-y-auto space-y-1"
              >
                <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#555555]">
                  {query.trim() ? "Matching Services & Routes" : "Popular Services"}
                </div>
                {matchingRoutes.length > 0 ? (
                  matchingRoutes.map((item) => (
                    <Link
                      key={item.href + item.label}
                      href={item.href}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F5F6F8] transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-[#0B3A75] truncate group-hover:underline">
                          {item.label}
                        </div>
                        <div className="text-[11px] text-[#555555] truncate">
                          {item.desc}
                        </div>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#0B3A75] shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  ))
                ) : (
                  <div className="px-3 py-3 text-xs text-[#555555]">
                    No direct match found.{" "}
                    <Link
                      href="/services"
                      onClick={() => setIsSearchOpen(false)}
                      className="text-[#0B3A75] font-bold underline"
                    >
                      Browse all services
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 2. Five Balanced Action Tiles */}
        <div
          style={{ "--portal-delay": "90ms" } as React.CSSProperties}
          className="portal-rise relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4"
        >
          {/* Tile 1: Free Document Checklist (Interactive Inline Toggle) */}
          <div
            className={`rounded-2xl bg-[#FFFFFF] border p-4 shadow-xs transition-all flex flex-col justify-between gap-3 ${
              isChecklistOpen
                ? "border-[#0B3A75] ring-2 ring-[#0B3A75]/15"
                : "border-[#E2E8F0] hover:border-[#0B3A75]"
            }`}
          >
            <button
              type="button"
              aria-expanded={isChecklistOpen}
              onClick={() => setIsChecklistOpen((prev) => !prev)}
              className="w-full text-left flex flex-col gap-2.5 cursor-pointer focus:outline-none"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] flex items-center justify-center text-[#0B3A75] shrink-0">
                  <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#0B3A75] transition-transform duration-200 ${
                    isChecklistOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0B3A75] leading-snug">
                  Free Document Checklist
                </div>
                <p className="text-[11px] text-[#555555] mt-1 leading-relaxed">
                  Upload docs or book a call for a pre-submission audit.
                </p>
              </div>
            </button>

            <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] font-bold text-[#0B3A75]">
              <button
                type="button"
                onClick={() => setIsChecklistOpen((prev) => !prev)}
                className="hover:underline cursor-pointer"
              >
                {isChecklistOpen ? "Hide Options" : "Open Quick Actions"}
              </button>
              <Link href="/passport-document-checklist" className="hover:underline">
                Full List →
              </Link>
            </div>
          </div>

          {/* Tile 2: Fresh & Re-issue */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75] p-4 shadow-xs transition-all flex flex-col justify-between gap-3">
            <Link href="/fresh-passport-india" className="flex flex-col gap-2.5 group">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] flex items-center justify-center text-[#0B3A75] shrink-0">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#0B3A75] opacity-70 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0B3A75] leading-snug group-hover:underline">
                  Fresh &amp; Re-issue
                </div>
                <p className="text-[11px] text-[#555555] mt-1 leading-relaxed">
                  New adult/minor applications, expiry &amp; lost re-issue.
                </p>
              </div>
            </Link>

            <div className="pt-2 border-t border-[#E2E8F0] flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] font-bold text-[#0B3A75]">
              <Link href="/fresh-passport-india" className="hover:underline">
                Fresh
              </Link>
              <span className="text-[#E2E8F0]" aria-hidden="true">·</span>
              <Link href="/passport-renewal-india" className="hover:underline">
                Renewal
              </Link>
              <span className="text-[#E2E8F0]" aria-hidden="true">·</span>
              <Link href="/services" className="hover:underline">
                All Services
              </Link>
            </div>
          </div>

          {/* Tile 3: Tatkaal & PCC */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75] p-4 shadow-xs transition-all flex flex-col justify-between gap-3">
            <Link href="/tatkaal-passport-assistance" className="flex flex-col gap-2.5 group">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] flex items-center justify-center text-[#0B3A75] shrink-0">
                  <Zap className="w-4 h-4" aria-hidden="true" />
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#0B3A75] opacity-70 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0B3A75] leading-snug group-hover:underline">
                  Tatkaal &amp; PCC
                </div>
                <p className="text-[11px] text-[#555555] mt-1 leading-relaxed">
                  Fast-track 3-of-13 checks &amp; overseas Police Clearance.
                </p>
              </div>
            </Link>

            <div className="pt-2 border-t border-[#E2E8F0] flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] font-bold text-[#0B3A75]">
              <Link href="/tatkaal-3-out-of-13-documents-rule" className="hover:underline">
                3-of-13 Rule
              </Link>
              <span className="text-[#E2E8F0]" aria-hidden="true">·</span>
              <Link href="/police-clearance-certificate-pcc" className="hover:underline">
                PCC Flow
              </Link>
            </div>
          </div>

          {/* Tile 4: Apostille & Annexures */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75] p-4 shadow-xs transition-all flex flex-col justify-between gap-3">
            <Link href="/apostille-services-india" className="flex flex-col gap-2.5 group">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] flex items-center justify-center text-[#0B3A75] shrink-0">
                  <FileBadge className="w-4 h-4" aria-hidden="true" />
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#0B3A75] opacity-70 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0B3A75] leading-snug group-hover:underline">
                  Apostille &amp; Annexures
                </div>
                <p className="text-[11px] text-[#555555] mt-1 leading-relaxed">
                  MEA Apostille, Annexures &amp; Sonipat civil certificates.
                </p>
              </div>
            </Link>

            <div className="pt-2 border-t border-[#E2E8F0] flex flex-wrap gap-x-2 gap-y-1 text-[11px] font-bold text-[#0B3A75]">
              <Link href="/passport-annexures" className="hover:underline">
                Annexures
              </Link>
              <span className="text-[#E2E8F0]" aria-hidden="true">·</span>
              <Link href="/sonipat/marriage-certificate" className="hover:underline">
                Marriage
              </Link>
              <span className="text-[#E2E8F0]" aria-hidden="true">·</span>
              <Link href="/sonipat/newborn-baby-aadhaar-card" className="hover:underline">
                Baal Aadhaar
              </Link>
            </div>
          </div>

          {/* Tile 5: Fee */}
          <Link
            href="/charges"
            className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75] p-4 shadow-xs transition-all flex flex-col justify-between gap-3 group"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] flex items-center justify-center text-[#0B3A75] shrink-0">
                  <IndianRupee className="w-4 h-4" aria-hidden="true" />
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#0B3A75] opacity-70 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
              <div>
                <div className="text-sm font-extrabold text-[#0B3A75] leading-snug group-hover:underline">
                  Fee
                </div>
                <p className="text-[11px] text-[#555555] mt-1 leading-relaxed">
                  Consultancy fee breakdown separate from govt fees.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E2E8F0] text-[11px] font-bold text-[#0B3A75] flex items-center justify-between">
              <span>Normal ₹499 · Tatkaal ₹999</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
          </Link>
        </div>

        {/* Inline Free Document Checklist Action Panel */}
        {isChecklistOpen && (
          <div
            role="region"
            aria-label="Free Document Checklist Actions"
            className="portal-rise rounded-2xl bg-[#FFFFFF] border border-[#0B3A75]/30 p-4 sm:p-5 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="text-sm font-extrabold text-[#0B3A75]">
                Free Document Pre-Check — Choose How to Proceed
              </div>
              <p className="text-xs text-[#555555] leading-relaxed">
                Upload your documents directly for an application audit or book a free first 10-minute Google Meet consultation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenWizard("Document Checklist Audit")}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-[#FFFFFF] text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>Upload Documents</span>
              </button>
              <Link
                href="/book-call"
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#F5F6F8] hover:bg-[#E2E8F0] border border-[#E2E8F0] text-[#0B3A75] text-xs font-bold inline-flex items-center gap-2 transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book Call</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  APOSTILLE_SERVICES,
  APOSTILLE_SUBCATEGORIES,
  OFFICIAL_MEA_APOSTILLE_URL,
} from "@/lib/apostilleServices";
import { Search, X, ArrowRight, ExternalLink } from "lucide-react";

export default function ApostilleDirectorySection() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return APOSTILLE_SERVICES.filter((s) => {
      if (activeCategory !== "ALL" && s.subCategory !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        String(s.sno) === normalizedQuery ||
        s.name.toLowerCase().includes(normalizedQuery) ||
        s.shortDescription.toLowerCase().includes(normalizedQuery) ||
        s.subCategory.toLowerCase().includes(normalizedQuery) ||
        (s.seo?.keywords ?? "").toLowerCase().includes(normalizedQuery) ||
        (s.seo?.hindiKeywords ?? "").toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeCategory, normalizedQuery]);

  return (
    <section
      id="all-apostille-services"
      aria-label="MEA Apostille & Attestation Services (13 Services)"
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-6 border-t border-[#E2E8F0]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div className="space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#D4AF37]/60 text-[11px] font-mono font-bold uppercase tracking-wider text-[#0B3A75]">
            Hague &amp; Non-Hague Legalization · Pan-India
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3A75] tracking-tight">
            MEA Apostille &amp; Attestation Services ({APOSTILLE_SERVICES.length} Services)
          </h2>
          <p className="text-xs sm:text-sm text-[#555555] max-w-2xl">
            Search in English, Hindi/Hinglish, or by service number (S.No.). Every card opens its dedicated checklist, State/MEA/Embassy chain, fees, and FAQ page.
          </p>
        </div>

        {/* Live Search */}
        <div className="relative w-full md:w-80 shrink-0">
          <Search
            className="w-4 h-4 text-[#555555] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apostille, Hindi keyword, or S.No."
            aria-label="Search all 13 MEA Apostille and Attestation services"
            className="w-full min-h-[42px] pl-10 pr-9 rounded-xl bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#0B3A75] text-xs sm:text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#555555] hover:text-[#0B3A75] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Sub-category Filter Pills */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter apostille and attestation services by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "ALL"}
          onClick={() => setActiveCategory("ALL")}
          className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
            activeCategory === "ALL"
              ? "bg-[#0B3A75] text-white border-[#0B3A75]"
              : "bg-[#FFFFFF] text-[#0B3A75] border-[#E2E8F0] hover:border-[#0B3A75]"
          }`}
        >
          All ({APOSTILLE_SERVICES.length})
        </button>
        {APOSTILLE_SUBCATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat)}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                isActive
                  ? "bg-[#0B3A75] text-white border-[#0B3A75]"
                  : "bg-[#FFFFFF] text-[#0B3A75] border-[#E2E8F0] hover:border-[#0B3A75]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Result Count */}
      <p className="text-xs font-medium text-[#555555]">
        Showing <strong className="text-[#0B3A75]">{filtered.length}</strong> of{" "}
        {APOSTILLE_SERVICES.length} apostille &amp; attestation services
      </p>

      {/* Uniform Card Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {filtered.map((service) => (
            <article
              key={service.slug}
              className="group relative rounded-2xl bg-[#FFFFFF] hover:bg-[#F5F6F8]/60 border border-[#E2E8F0] hover:border-[#0B3A75] p-4 flex flex-col justify-between gap-3.5 transition-all shadow-xs"
            >
              {/* Stretched overlay Link (prevents nested <a> tags) */}
              <Link
                href={service.slug}
                aria-label={service.name}
                className="absolute inset-0 rounded-2xl z-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A75]"
              />

              <div className="space-y-2 pointer-events-none">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F1F5F9] border border-[#CBD5E1] text-[10px] font-mono font-bold text-[#0B3A75]">
                    S.No. {service.sno}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-[#555555] group-hover:text-[#0B3A75] group-hover:translate-x-0.5 shrink-0 transition-transform"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-sm font-extrabold text-[#0B3A75] leading-snug group-hover:underline">
                  {service.name}
                </h3>
                <p className="text-xs text-[#555555] leading-relaxed line-clamp-2">
                  {service.shortDescription}
                </p>
              </div>

              {/* Separated Fee Blocks (sibling z-10 so external link doesn't nest inside card Link) */}
              <div className="relative z-10 mt-auto space-y-2 pt-2.5 border-t border-[#E2E8F0]">
                <div className="rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] px-3 py-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span className="text-[11px] font-extrabold text-[#0F172A]">
                    Govt Fee: {service.govtFeeShort}
                  </span>
                  <a
                    href={service.govtFeeLink || OFFICIAL_MEA_APOSTILLE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#0B3A75] underline hover:text-[#082B57] whitespace-nowrap"
                  >
                    <span>{service.govtFeeLinkLabel || "Official MEA Guide"}</span>
                    <ExternalLink className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#D4AF37]/60 text-[11px] font-extrabold text-[#0B3A75]">
                  Service Charge: {service.serviceCharge}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-8 text-center space-y-3">
          <p className="text-sm font-bold text-[#0B3A75]">
            No apostille services matched &ldquo;{query.trim()}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("ALL");
            }}
            className="px-4 py-2 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs font-bold cursor-pointer"
          >
            Show All {APOSTILLE_SERVICES.length} Services
          </button>
        </div>
      )}
    </section>
  );
}

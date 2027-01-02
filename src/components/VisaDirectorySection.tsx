"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { VISA_SERVICES, VISA_SUBCATEGORIES } from "@/lib/visaServices";
import { Search, X, ArrowRight } from "lucide-react";

export default function VisaDirectorySection() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return VISA_SERVICES.filter((s) => {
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
      id="all-visa-services"
      aria-label="Visa & Immigration Services (30 Services)"
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-6 border-t border-[#E2E8F0]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div className="space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#D4AF37]/60 text-[11px] font-mono font-bold uppercase tracking-wider text-[#0B3A75]">
            Tourist Visas, e-FRRO &amp; OCI · Pan-India
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3A75] tracking-tight">
            Visa &amp; Immigration Services ({VISA_SERVICES.length} Services)
          </h2>
          <p className="text-xs sm:text-sm text-[#555555] max-w-2xl">
            Search by service name, country, Hindi/Hinglish keyword, or S.No. Every card opens its dedicated document checklist, process, advisory, and FAQ page.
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
            placeholder="Search country, visa, FRRO, OCI, or S.No."
            aria-label="Search all 30 Visa and Immigration services"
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
        aria-label="Filter visa and immigration services by category"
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
          All ({VISA_SERVICES.length})
        </button>
        {VISA_SUBCATEGORIES.map((cat) => {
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
        {VISA_SERVICES.length} visa &amp; immigration services
      </p>

      {/* Uniform Card Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {filtered.map((service) => (
            <Link
              key={service.slug}
              href={service.slug}
              className="group rounded-2xl bg-[#FFFFFF] hover:bg-[#F5F6F8]/60 border border-[#E2E8F0] hover:border-[#0B3A75] p-4 flex flex-col justify-between gap-3.5 transition-all shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A75]"
            >
              <div className="space-y-2">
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

              {/* Clean Single Fee Badge (No Govt Fee pill or external link on Visa cards) */}
              <div className="mt-auto pt-2.5 border-t border-[#E2E8F0]">
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#D4AF37]/60 text-[11px] font-extrabold text-[#0B3A75]">
                  Service Charge: {service.serviceCharge}
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-8 text-center space-y-3">
          <p className="text-sm font-bold text-[#0B3A75]">
            No visa or immigration services matched &ldquo;{query.trim()}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("ALL");
            }}
            className="px-4 py-2 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs font-bold cursor-pointer"
          >
            Show All {VISA_SERVICES.length} Services
          </button>
        </div>
      )}
    </section>
  );
}

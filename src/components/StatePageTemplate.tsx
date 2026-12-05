"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageSquare,
  CheckCircle2,
  ChevronDown,
  Star,
  HelpCircle,
  Zap,
  Search,
  Building2,
  ShieldCheck,
  FileCheck2,
  ArrowRight,
  Clock,
} from "lucide-react";
import SitePageShell from "./SitePageShell";
import { StateBlueprint, RpoName, PassportCenter } from "@/data/states";
import { METRO_CITIES } from "@/data/cities";

interface StatePageTemplateProps {
  state: StateBlueprint;
}

type CenterFilter = "ALL" | RpoName | "PSK" | "POPSK" | "PSLK";

const CENTER_TYPE_BADGE: Record<PassportCenter["type"], string> = {
  PSK: "bg-black text-white",
  PSLK: "bg-neutral-800 text-white",
  POPSK: "bg-neutral-200 text-neutral-900",
};

const RPO_SHORT_BADGE: Record<RpoName, { label: string; badgeClass: string }> = {
  "RPO Delhi": { label: "DELHI RPO", badgeClass: "bg-black text-white" },
  "RPO Chandigarh": { label: "CHD RPO", badgeClass: "bg-neutral-200 text-neutral-900" },
  "RPO Amritsar": { label: "ASR RPO", badgeClass: "bg-black text-white" },
  "RPO Jalandhar": { label: "JAL RPO", badgeClass: "bg-neutral-800 text-white" },
  "RPO Lucknow": { label: "LKO RPO", badgeClass: "bg-black text-white" },
  "RPO Ghaziabad": { label: "GZB RPO", badgeClass: "bg-neutral-800 text-white" },
  "RPO Bareilly": { label: "BRL RPO", badgeClass: "bg-neutral-200 text-neutral-900" },
  "RPO Mumbai": { label: "MUM RPO", badgeClass: "bg-black text-white" },
  "RPO Pune": { label: "PUN RPO", badgeClass: "bg-neutral-800 text-white" },
  "RPO Nagpur": { label: "NGP RPO", badgeClass: "bg-neutral-200 text-neutral-900" },
  "RPO Ahmedabad": { label: "AMD RPO", badgeClass: "bg-black text-white" },
  "RPO Surat": { label: "STV RPO", badgeClass: "bg-neutral-200 text-neutral-900" },
  "RPO Bengaluru": { label: "BLR RPO", badgeClass: "bg-black text-white" },
  "RPO Chennai": { label: "MAA RPO", badgeClass: "bg-black text-white" },
  "RPO Coimbatore": { label: "CJB RPO", badgeClass: "bg-neutral-800 text-white" },
  "RPO Tiruchirappalli": { label: "TRZ RPO", badgeClass: "bg-neutral-700 text-white" },
  "RPO Madurai": { label: "IXM RPO", badgeClass: "bg-neutral-200 text-neutral-900" },
  "RPO Thiruvananthapuram": { label: "TRV RPO", badgeClass: "bg-black text-white" },
  "RPO Cochin": { label: "COK RPO", badgeClass: "bg-neutral-800 text-white" },
  "RPO Kozhikode": { label: "CCJ RPO", badgeClass: "bg-neutral-200 text-neutral-900" },
  "RPO Hyderabad": { label: "HYD RPO", badgeClass: "bg-black text-white" },
  "RPO Vijayawada": { label: "VJA RPO", badgeClass: "bg-black text-white" },
  "RPO Visakhapatnam": { label: "VTZ RPO", badgeClass: "bg-neutral-200 text-neutral-900" },
  "RPO Kolkata": { label: "CCU RPO", badgeClass: "bg-black text-white" },
  "RPO Jaipur": { label: "JAI RPO", badgeClass: "bg-black text-white" },
  "RPO Patna": { label: "PAT RPO", badgeClass: "bg-black text-white" },
  "RPO Bhopal": { label: "BHO RPO", badgeClass: "bg-black text-white" },
  "RPO Bhubaneswar": { label: "BBI RPO", badgeClass: "bg-black text-white" },
  "RPO Ranchi": { label: "IXR RPO", badgeClass: "bg-black text-white" },
  "RPO Guwahati": { label: "GAU RPO", badgeClass: "bg-black text-white" },
  "RPO Raipur": { label: "RPR RPO", badgeClass: "bg-black text-white" },
  "RPO Dehradun": { label: "DED RPO", badgeClass: "bg-black text-white" },
  "RPO Shimla": { label: "SLV RPO", badgeClass: "bg-black text-white" },
  "RPO Jammu": { label: "IXJ RPO", badgeClass: "bg-black text-white" },
  "RPO Srinagar": { label: "SXR RPO", badgeClass: "bg-neutral-200 text-neutral-900" },
  "RPO Goa": { label: "GOA RPO", badgeClass: "bg-black text-white" },
};

export default function StatePageTemplate({ state }: StatePageTemplateProps) {
  const [rpoFilter, setRpoFilter] = useState<CenterFilter>("ALL");
  const [centerQuery, setCenterQuery] = useState("");
  const [activeChecklistId, setActiveChecklistId] = useState(
    state.documentChecklist[0]?.id ?? ""
  );
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Quick consultation hero lead state
  const [selectedService, setSelectedService] = useState(
    state.services[0]?.title ?? "Tatkaal Fast-Track Passport"
  );
  const [selectedDistrict, setSelectedDistrict] = useState(
    state.districts[0]?.name ?? "Sonipat"
  );

  const filterPills = useMemo<{ id: CenterFilter; label: string }[]>(() => {
    const rpoPills = state.rpoJurisdictions.map((rpo) => {
      const count = state.centers.filter((c) => c.rpo === rpo.name).length;
      return {
        id: rpo.name as CenterFilter,
        label: `${rpo.name} (${count})`,
      };
    });
    const pskCount = state.centers.filter((c) => c.type === "PSK").length;
    const pslkCount = state.centers.filter((c) => c.type === "PSLK").length;
    const popskCount = state.centers.filter((c) => c.type === "POPSK").length;
    const pills: { id: CenterFilter; label: string }[] = [
      { id: "ALL", label: `All Centers (${state.centers.length})` },
      ...(state.rpoJurisdictions.length > 1 ? rpoPills : []),
    ];
    if (pskCount > 0) {
      pills.push({ id: "PSK", label: `Full PSK (${pskCount})` });
    }
    if (pslkCount > 0) {
      pills.push({ id: "PSLK", label: `PSLK (${pslkCount})` });
    }
    if (popskCount > 0) {
      pills.push({ id: "POPSK", label: `POPSK (${popskCount})` });
    }
    return pills;
  }, [state.centers, state.rpoJurisdictions]);

  const { slug: stateSlug, districts, groupDistrictsByRpo, rpoJurisdictions } = state;

  const districtGroups = useMemo(() => {
    if (groupDistrictsByRpo) {
      return rpoJurisdictions.map((rpo) => ({
        key: rpo.name,
        badge: rpo.name,
        badgeClass: RPO_SHORT_BADGE[rpo.name].badgeClass,
        title: rpo.regionLabel,
        countLabel: `${districts.filter((d) => d.rpo === rpo.name).length} key hubs shown · ${rpo.coveredDistrictsCount} districts covered`,
        items: districts.filter((d) => d.rpo === rpo.name),
      }));
    }

    if (districts.some((d) => Boolean(d.region))) {
      const regionOrder: string[] = [];
      for (const d of districts) {
        const reg = d.region ?? "Other Districts";
        if (!regionOrder.includes(reg)) regionOrder.push(reg);
      }
      const primaryRpo = rpoJurisdictions[0]?.name;
      return regionOrder.map((reg) => {
        const items = districts.filter((d) => (d.region ?? "Other Districts") === reg);
        return {
          key: reg,
          badge: primaryRpo ?? reg,
          badgeClass: primaryRpo ? RPO_SHORT_BADGE[primaryRpo].badgeClass : "bg-black text-white",
          title: reg,
          countLabel:
            stateSlug === "goa"
              ? `${items.length} taluka hubs covered`
              : `${items.length} districts covered`,
          items,
        };
      });
    }

    return [{ key: "all", badge: "", badgeClass: "", title: "", countLabel: "", items: districts }];
  }, [stateSlug, districts, groupDistrictsByRpo, rpoJurisdictions]);

  const filteredCenters = useMemo(() => {
    const q = centerQuery.trim().toLowerCase();
    return state.centers.filter((c) => {
      const matchesFilter =
        rpoFilter === "ALL" ||
        c.rpo === rpoFilter ||
        c.type === rpoFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        c.pincode.includes(q)
      );
    });
  }, [state.centers, rpoFilter, centerQuery]);

  const activeChecklist =
    state.documentChecklist.find((g) => g.id === activeChecklistId) ??
    state.documentChecklist[0];

  const whatsappLeadHref = `https://wa.me/917082942901?text=${encodeURIComponent(
    `Hello Passport Experts, I need assistance with ${selectedService} from ${selectedDistrict}, ${state.name}.`
  )}`;

  return (
    <SitePageShell
      whatsappContext={`Hello, I need passport assistance in ${state.name}.`}
    >
      {({ openWizard, openTatkaalChecker }) => (
        <>
          <main className="flex-1">
            {/* 1. Above-the-Fold Hero + Compact Consultation Lead Card */}
            <section className="pt-8 sm:pt-12 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left Hero Copy */}
                <div className="lg:col-span-7 space-y-5">
                  <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-black tracking-tight leading-[1.12] uppercase">
                    {state.heroHeadline}
                  </h1>

                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-medium max-w-[65ch] text-pretty">
                    {state.heroSubheadline}
                  </p>

                  {/* HQ Notice Pill */}
                  <div className="inline-flex items-start sm:items-center gap-2 px-3.5 py-2 rounded-xl bg-black text-white text-xs font-semibold shadow-sm max-w-full">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
                    <span>{state.hqNote}</span>
                  </div>

                  {/* Trust Indicators */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl bg-white border border-neutral-300 text-xs font-bold text-black shadow-xs">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                      <span>4.9 ★ (250+ Verified Reviews)</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl bg-white border border-neutral-300 text-xs font-bold text-black shadow-xs">
                      <Building2 className="w-3.5 h-3.5 text-black shrink-0" />
                      <span>
                        {stateSlug === "goa"
                          ? `${state.centers.length} PSK/POPSK · 3 Districts (12 Talukas)`
                          : stateSlug === "chandigarh"
                            ? `${state.centers.length} Full PSKs · All Sectors & Tricity`
                            : stateSlug === "puducherry"
                              ? "2 Local + Regional Hubs · 4 Districts (4 RPOs)"
                              : stateSlug === "dadra-nagar-haveli-daman-diu"
                                ? "2 POPSKs + Diu Access · 3 Districts (2 RPOs)"
                                : stateSlug === "lakshadweep"
                                  ? "POPSK Kavaratti + 2 Mainland PSKs · 10 Islands"
                                  : state.centers.every((c) => c.type === "POPSK")
                                    ? `${state.centers.length} ${state.centers.length === 1 ? "POPSK" : "POPSKs"} · ${state.districts.length} Districts`
                                    : state.centers.every((c) => c.type !== "POPSK")
                                      ? `${state.centers.length} Full PSK · ${state.districts.length} Districts`
                                      : `${state.centers.length} PSK/POPSK · ${state.districts.length} Districts`}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl bg-emerald-950 text-white text-xs font-bold shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                      <span>93+ Applications Assisted Last Week</span>
                    </div>
                  </div>
                </div>

                {/* Right Compact Consultation & Lead Card */}
                <div className="lg:col-span-5">
                  <div className="p-5 sm:p-6 rounded-3xl bg-white border border-neutral-200 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-neutral-200">
                      <div>
                        <h2 className="text-lg font-black text-black">
                          Quick {state.name} Consultation
                        </h2>
                        <p className="text-xs text-neutral-600">
                          Check nearest RPO slot &amp; document readiness
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-[11px] font-mono font-bold shrink-0">
                        1–3D TATKAAL
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label
                          htmlFor="hero-service-select"
                          className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600 mb-1"
                        >
                          Passport Service Needed
                        </label>
                        <select
                          id="hero-service-select"
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-xs sm:text-sm font-bold text-black focus:outline-none focus:border-black"
                        >
                          {state.services.map((srv) => (
                            <option key={srv.id} value={srv.title}>
                              {srv.title} ({srv.timeline})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="hero-district-select"
                          className="block text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600 mb-1"
                        >
                          Your {state.name} District
                        </label>
                        <select
                          id="hero-district-select"
                          value={selectedDistrict}
                          onChange={(e) => setSelectedDistrict(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-xs sm:text-sm font-bold text-black focus:outline-none focus:border-black"
                        >
                          {state.districts.map((d) => (
                            <option key={d.citySlug} value={d.name}>
                              {d.name} — {d.nearestCenter} ({d.rpo})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => openWizard(selectedService)}
                        className="min-h-[48px] px-4 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
                      >
                        <Zap className="w-4 h-4 fill-white shrink-0" />
                        <span>Start Online Filing</span>
                      </button>

                      <a
                        href={whatsappLeadHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
                      >
                        <MessageSquare className="w-4 h-4 shrink-0" />
                        <span>WhatsApp Expert</span>
                      </a>
                    </div>

                    <div className="pt-2 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-600">
                      <a
                        href="tel:+917082942901"
                        className="inline-flex items-center gap-1.5 font-bold text-black hover:underline min-h-[36px]"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>+91 70829-42901</span>
                      </a>
                      <button
                        type="button"
                        onClick={openTatkaalChecker}
                        className="font-bold text-black hover:underline cursor-pointer min-h-[36px]"
                      >
                        Check 3-of-13 Tatkaal Rule →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. RPO Jurisdiction Split */}
            <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                  {state.rpoJurisdictions.length === 1
                    ? `${state.name} RPO Jurisdiction`
                    : `${state.name} RPO Jurisdiction Split`}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-2xl text-pretty">
                  {state.rpoJurisdictions.length === 1
                    ? `Passport applications across all districts in ${state.name} are governed by ${state.rpoJurisdictions[0].name}.`
                    : `Passport applications across ${state.name} are handled across ${state.rpoJurisdictions.length} Regional Passport Offices depending on your\u00A0district.`}
                </p>
              </div>

              <div
                className={`grid grid-cols-1 gap-5 ${
                  state.rpoJurisdictions.length === 1
                    ? "md:grid-cols-1"
                    : state.rpoJurisdictions.length === 3
                    ? "md:grid-cols-3"
                    : "md:grid-cols-2"
                }`}
              >
                {state.rpoJurisdictions.map((rpo) => (
                  <div
                    key={rpo.name}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200 shadow-lg flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h3 className="text-lg sm:text-xl font-black text-black">
                          {rpo.name}
                        </h3>
                        <span className="px-2.5 py-1 rounded-lg bg-black text-white text-[11px] font-mono font-bold">
                          {rpo.coveredDistrictsCount} DISTRICTS
                        </span>
                      </div>
                      <p className="text-xs font-bold text-neutral-800">
                        {rpo.regionLabel}
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-[65ch] text-pretty">
                        {rpo.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-neutral-200 text-xs text-neutral-800">
                      <span className="font-mono text-[11px] uppercase font-bold text-neutral-500 block mb-0.5">
                        Regional Passport Office Address:
                      </span>
                      <span className="font-medium">{rpo.address}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Interactive Searchable & Filterable 13 PSK & POPSK Centers */}
            <section
              id="centers"
              className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                    All {state.centers.length} Active PSK &amp; POPSK Centers in {state.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                    Filter by Regional Passport Office or search your city or PIN code to verify center address and service scope.
                  </p>
                </div>

                {/* Search Input */}
                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={centerQuery}
                    onChange={(e) => setCenterQuery(e.target.value)}
                    placeholder="Search city, center, or PIN..."
                    aria-label={`Search ${state.name} PSK and POPSK centers`}
                    className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-white border border-neutral-300 text-xs sm:text-sm text-black placeholder:text-neutral-500 focus:outline-none focus:border-black shadow-xs"
                  />
                </div>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {filterPills.map((pill) => {
                  const active = rpoFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setRpoFilter(pill.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                        active
                          ? "bg-black text-white border-black shadow-sm"
                          : "bg-white text-neutral-900 border-neutral-300 hover:border-black"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              {/* Desktop Table View (md+) */}
              <div className="hidden md:block rounded-2xl bg-white border border-neutral-200 shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FAF7F2] border-b border-neutral-200 text-[11px] font-mono uppercase tracking-wider text-neutral-600">
                        <th className="py-3.5 px-4 font-bold">Center</th>
                        <th className="py-3.5 px-4 font-bold">Type</th>
                        <th className="py-3.5 px-4 font-bold">RPO Jurisdiction</th>
                        <th className="py-3.5 px-4 font-bold">Official Address</th>
                        <th className="py-3.5 px-4 font-bold text-right">City Guide</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 text-xs sm:text-sm">
                      {filteredCenters.map((center) => (
                        <tr
                          key={center.id}
                          className="hover:bg-[#FAF7F2]/70 transition-colors align-top"
                        >
                          <td className="py-4 px-4 font-bold text-black whitespace-nowrap">
                            <div>{center.name}</div>
                            <div className="text-xs font-normal text-neutral-600 mt-0.5">
                              PIN {center.pincode}
                            </div>
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap">
                            <span
                              className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-mono font-bold ${CENTER_TYPE_BADGE[center.type]}`}
                            >
                              {center.type}
                            </span>
                          </td>
                          <td className="py-4 px-4 font-semibold text-neutral-800 whitespace-nowrap">
                            {center.rpo}
                          </td>
                          <td className="py-4 px-4 text-xs text-neutral-700 max-w-md">
                            <div className="font-medium text-neutral-900">{center.address}</div>
                            <div className="text-xs text-neutral-600 mt-1">{center.notes}</div>
                          </td>
                          <td className="py-4 px-4 text-right whitespace-nowrap">
                            <Link
                              href={`/passport-agent-${center.citySlug}`}
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#FAF7F2] hover:bg-black hover:text-white border border-neutral-300 text-xs font-bold text-black transition-colors"
                            >
                              <span>{center.city}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile Cards View (< md) */}
              <div className="md:hidden space-y-3">
                {filteredCenters.map((center) => (
                  <div
                    key={center.id}
                    className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-black text-black">{center.name}</h3>
                        <p className="text-xs font-mono text-neutral-600">
                          {center.rpo} · PIN {center.pincode}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold shrink-0 ${CENTER_TYPE_BADGE[center.type]}`}
                      >
                        {center.type}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-800 leading-relaxed">{center.address}</p>
                    <p className="text-xs text-neutral-600">{center.notes}</p>

                    <div className="pt-1">
                      <Link
                        href={`/passport-agent-${center.citySlug}`}
                        className="min-h-[44px] w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-neutral-300 hover:border-black text-xs font-bold text-black flex items-center justify-between"
                      >
                        <span>Open {center.city} Guide</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {filteredCenters.length === 0 && (
                <div className="p-8 text-center rounded-2xl bg-white border border-neutral-200 text-sm text-neutral-600">
                  No PSK or POPSK center matched &ldquo;{centerQuery}&rdquo;. Try clearing your filter.
                </div>
              )}
            </section>

            {/* 4. Clickable Internal-Link Grid of Districts */}
            <section
              id="districts"
              className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            >
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                  {state.districtSectionTitle ??
                    `Passport Assistance Across All ${state.districts.length} ${state.name} Districts`}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1 text-pretty">
                  {state.districtSectionSubtitle ??
                    "Select your district below to view local POPSK/PSK routing, police verification rules, and online booking options."}
                </p>
              </div>

              <div className="space-y-8">
                {districtGroups.map((group) => (
                  <div key={group.key} className="space-y-3">
                    {group.title && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-neutral-200">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded ${group.badgeClass}`}
                          >
                            {group.badge}
                          </span>
                          <h3 className="text-sm sm:text-base font-black text-black">
                            {group.title}
                          </h3>
                        </div>
                        <span className="text-xs font-mono font-semibold text-neutral-600">
                          {group.countLabel}
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                      {group.items.map((dist) => (
                        <Link
                          key={`${dist.citySlug}-${dist.name}`}
                          href={`/passport-agent-${dist.citySlug}`}
                          className="group min-h-[76px] p-3.5 rounded-2xl bg-white border border-neutral-200 hover:border-black shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-black text-black group-hover:underline">
                              {dist.name}
                            </span>
                            <span
                              className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 whitespace-nowrap ${RPO_SHORT_BADGE[dist.rpo].badgeClass}`}
                            >
                              {RPO_SHORT_BADGE[dist.rpo].label}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-2 text-xs text-neutral-600">
                            <span className="truncate">{dist.nearestCenter}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black shrink-0" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {state.crossLinks && state.crossLinks.length > 0 && (
                <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-white border border-neutral-200 shadow-xs space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-black text-black">
                      {state.crossLinksHeading ?? "Tricity & Adjoining Hubs"}
                    </h3>
                    <span className="text-[11px] font-mono font-semibold text-neutral-600">
                      Neighboring State Jurisdictions
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {state.crossLinks.map((cl) => (
                      <Link
                        key={cl.href}
                        href={cl.href}
                        className="group min-h-[72px] p-3.5 rounded-xl bg-[#FAF7F2] border border-neutral-200 hover:border-black transition-all flex flex-col justify-between gap-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs sm:text-sm font-black text-black group-hover:underline">
                            {cl.title}
                          </span>
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-neutral-200 text-neutral-900 shrink-0 whitespace-nowrap">
                            {cl.tag}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-xs text-neutral-600">
                          <span className="truncate">{cl.subtitle}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black shrink-0" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* 5. Services Offered in Haryana */}
            <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                  Passport &amp; Document Services in {state.name}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                  Choose a service category for fast-track appointment booking and 100% pre-verified compliance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {state.services.map((srv) => (
                  <div
                    key={srv.id}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-black text-white text-[11px] font-mono font-bold">
                          {srv.badge}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-neutral-700">
                          <Clock className="w-3.5 h-3.5" />
                          {srv.timeline}
                        </span>
                      </div>

                      <h3 className="text-lg font-black text-black">{srv.title}</h3>
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                        {srv.description}
                      </p>

                      <ul className="space-y-1.5 pt-1">
                        {srv.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-neutral-800"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-black shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => openWizard(srv.title)}
                        className="min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-black hover:text-white border border-neutral-300 text-black font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Apply for {srv.title}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      {srv.href && (
                        <Link
                          href={srv.href}
                          className="min-h-[44px] w-full px-4 py-2 rounded-xl bg-white hover:bg-neutral-100 border border-neutral-200 text-neutral-800 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <span>View Detailed Guide</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Interactive Document Checklist Tabs */}
            <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                    {state.name} Document Checklist
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1 text-pretty">
                    Verify required proofs before visiting your PSK or POPSK counter.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openTatkaalChecker}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Run Tatkaal 3-of-13 Eligibility Check</span>
                </button>
              </div>

              {/* Accessible Tabs */}
              <div
                role="tablist"
                aria-label="Passport document checklist categories"
                className="flex flex-wrap gap-2"
              >
                {state.documentChecklist.map((group) => {
                  const selected = group.id === activeChecklist?.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveChecklistId(group.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                        selected
                          ? "bg-black text-white border-black shadow-sm"
                          : "bg-white text-neutral-900 border-neutral-300 hover:border-black"
                      }`}
                    >
                      {group.label}
                    </button>
                  );
                })}
              </div>

              {activeChecklist && (
                <div role="tabpanel" className="space-y-4">
                  <p className="text-xs sm:text-sm text-neutral-700 font-medium max-w-[68ch] text-pretty">
                    {activeChecklist.summary}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {activeChecklist.documents.map((doc, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-black text-black flex items-center gap-1.5">
                            <FileCheck2 className="w-4 h-4 text-black shrink-0" />
                            <span>{doc.name}</span>
                          </h3>
                          <span
                            className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded shrink-0 ${
                              doc.mandatory
                                ? "bg-black text-white"
                                : "bg-neutral-200 text-neutral-800"
                            }`}
                          >
                            {doc.mandatory ? "REQUIRED" : "OPTIONAL"}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-700 leading-relaxed text-pretty">
                          {doc.acceptedProofs}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* 7. 4-Step Application Flow */}
            <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                  4-Step {state.name} Passport Application Flow
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                  Structured from initial audit to Haryana Police verification clearance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {state.processSteps.map((st) => (
                  <div
                    key={st.step}
                    className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-8 h-8 rounded-xl bg-black text-white font-mono font-bold text-xs flex items-center justify-center">
                        0{st.step}
                      </span>
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#FAF7F2] border border-neutral-200 text-neutral-800">
                        {st.duration}
                      </span>
                    </div>
                    <h3 className="text-base font-black text-black leading-snug">
                      {st.title}
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {st.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. Haryana-Specific FAQs */}
            <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-8">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white text-xs font-mono font-bold mb-3">
                  <HelpCircle className="w-3.5 h-3.5 text-white" />
                  <span>{state.name.toUpperCase()} FAQS</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black text-black tracking-tight">
                  {state.name} Passport &amp; RPO Questions
                </h2>
              </div>

              <div className="max-w-3xl mx-auto space-y-3">
                {state.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                        isOpen
                          ? "bg-white border-black shadow-md"
                          : "bg-white border-neutral-200 hover:border-neutral-400"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[48px] flex items-center justify-between gap-4 p-4 text-left cursor-pointer"
                      >
                        <span className="text-sm font-bold text-neutral-900 leading-snug">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-neutral-600 shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-black" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-all duration-200 ease-out ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-4 pb-4 pt-2 text-xs sm:text-[13px] text-neutral-700 leading-relaxed border-t border-neutral-200/70">
                            <p className="max-w-[68ch] text-pretty">{faq.a}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="w-full bg-[#FAF7F2] border-t border-neutral-300 text-black text-xs pt-8 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <div className="font-black text-sm text-black uppercase">
                    The Passport Experts — {state.name} Desk
                  </div>
                  <p className="text-neutral-600 mt-1">{state.hqNote}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href="/passport-agent-sonipat"
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-black text-white font-bold flex items-center"
                  >
                    Sonipat HQ
                  </Link>
                  {METRO_CITIES.slice(0, 4).map((m) => (
                    <Link
                      key={m.slug}
                      href={m.href}
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black font-semibold text-black flex items-center"
                    >
                      {m.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-neutral-600">
                <div>
                  © {new Date().getFullYear()} The Passport Experts. Private Passport Consultancy across India.
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href="/" className="min-h-[44px] flex items-center hover:text-black font-semibold">
                    Home
                  </Link>
                  <Link href="/#services" className="min-h-[44px] flex items-center hover:text-black font-semibold">
                    Services
                  </Link>
                  <Link href="/#faq" className="min-h-[44px] flex items-center hover:text-black font-semibold">
                    FAQ
                  </Link>
                </div>
              </div>
            </div>
          </footer>
        </>
      )}
    </SitePageShell>
  );
}

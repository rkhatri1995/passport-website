"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles,
  Menu,
  X,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Globe,
  Building2,
  Search,
  Navigation,
  BookOpen,
  Briefcase,
  Calendar,
  Palette,
  Check,
} from "lucide-react";
import { ALL_INDIA_STATES } from "@/data/states";
import { METRO_CITIES, getStateContextFromPath } from "@/data/cities";
import type { CalendlyContext } from "@/lib/calendly";

interface NavbarProps {
  onOpenWizard: (service?: string) => void;
  onOpenTatkaalChecker: () => void;
  onOpenAI: () => void;
  onOpenCalendly?: (context?: CalendlyContext) => void;
}

const SERVICE_NAV_LINKS: {
  name: string;
  href: string;
  desc: string;
  badge?: string;
  action?: "tatkaal";
}[] = [
  { name: "Tatkaal Passport Assistance", href: "/tatkaal-passport-assistance", desc: "Priority 3-of-13 document pre-check & slot support", badge: "PAN-INDIA" },
  { name: "Passport Renewal & Re-issue", href: "/passport-renewal-india", desc: "Expired, exhausted pages or address update" },
  { name: "Fresh & New Passport", href: "/fresh-passport-india", desc: "First-time adult & student passport guidance" },
  { name: "Lost / Damaged Passport", href: "/lost-damaged-passport-india", desc: "Police FIR checklist & Annexure F re-issue" },
  { name: "Police Clearance (PCC)", href: "/police-clearance-certificate-pcc", desc: "Work permits, PR & global immigration PCC" },
  { name: "Tatkaal 3-of-13 Rule Guide", href: "/tatkaal-3-out-of-13-documents-rule", desc: "Official 13-document MEA list & exceptions" },
  { name: "Apostille Services (MEA)", href: "/apostille-services-india", desc: "Personal, Educational & Commercial", badge: "NEW" },
];

const RESOURCE_NAV_LINKS = [
  { name: "Annexure J (Spouse)", href: "/passport-annexure-j", desc: "Joint declaration in lieu of marriage cert", badge: "GUIDE" },
  { name: "All Annexures (C–J)", href: "/passport-annexures", desc: "Minor, Lost, Govt NOC & declarations" },
  { name: "Document Checklist", href: "/passport-document-checklist", desc: "Fresh, Renewal, Minor, Tatkaal, ECNR" },
  { name: "Passport Fees India", href: "/passport-fees-india", desc: "Normal vs. Tatkaal 36p & 60p tables" },
  { name: "Police Verification Guide", href: "/passport-police-verification-guide", desc: "Pre-PV vs. Post-PV & ARN tracking" },
  { name: "Passport Acts & Rules", href: "/passport-acts-and-rules", desc: "Act 1967, Rules 1980 & circulars (EN/HI)" },
];

export default function Navbar({
  onOpenWizard,
  onOpenTatkaalChecker,
  onOpenAI,
  onOpenCalendly,
}: NavbarProps) {
  const pathname = usePathname();
  const stateContext = useMemo(() => getStateContextFromPath(pathname), [pathname]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [metroDropdownOpen, setMetroDropdownOpen] = useState(false);
  const [stateDropdownOpen, setStateDropdownOpen] = useState(false);
  const [contextCityDropdownOpen, setContextCityDropdownOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [theme, setTheme] = useState<"classic" | "passport">("classic");

  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [mobileMetroOpen, setMobileMetroOpen] = useState(false);
  const [mobileStateOpen, setMobileStateOpen] = useState(false);
  const [mobileContextCityOpen, setMobileContextCityOpen] = useState(true);
  const [stateQuery, setStateQuery] = useState("");

  const resourcesRef = useRef<HTMLDivElement>(null);
  const metroRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<HTMLDivElement>(null);
  const contextCityRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);

  const filteredStates = useMemo(() => {
    const q = stateQuery.trim().toLowerCase();
    if (!q) return ALL_INDIA_STATES;
    return ALL_INDIA_STATES.filter(
      (s) => s.name.toLowerCase().includes(q) || s.rpoHint.toLowerCase().includes(q)
    );
  }, [stateQuery]);

  const closeAllDesktopMenus = () => {
    setResourcesOpen(false);
    setMetroDropdownOpen(false);
    setStateDropdownOpen(false);
    setContextCityDropdownOpen(false);
    setThemeDropdownOpen(false);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem("site_theme");
      const attr = document.documentElement.getAttribute("data-theme");
      if (saved === "passport" || attr === "passport") {
        setTheme("passport");
        document.documentElement.setAttribute("data-theme", "passport");
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSelectTheme = (nextTheme: "classic" | "passport") => {
    setTheme(nextTheme);
    if (nextTheme === "passport") {
      document.documentElement.setAttribute("data-theme", "passport");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("site_theme", nextTheme);
    } catch {
      // ignore storage errors
    }
    setThemeDropdownOpen(false);
  };

  useEffect(() => {
    setMobileMenuOpen(false);
    closeAllDesktopMenus();
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (resourcesRef.current && !resourcesRef.current.contains(target)) setResourcesOpen(false);
      if (metroRef.current && !metroRef.current.contains(target)) setMetroDropdownOpen(false);
      if (stateRef.current && !stateRef.current.contains(target)) setStateDropdownOpen(false);
      if (contextCityRef.current && !contextCityRef.current.contains(target)) setContextCityDropdownOpen(false);
      if (themeRef.current && !themeRef.current.contains(target)) setThemeDropdownOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAllDesktopMenus();
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F8FAFC]/95 backdrop-blur-md border-b border-[#E2E8F0] transition-all">
      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-2.5 lg:gap-3">
        {/* Brand Emblem & Logo */}
        <Link href="/" className="flex items-center gap-1.5 sm:gap-2 group flex-1 lg:flex-initial min-w-0">
          <img
            src="/logo.png"
            alt="The Passports Experts India"
            className="h-8 sm:h-10 xl:h-11 w-auto object-contain mix-blend-multiply shrink-0 group-hover:scale-105 transition-transform duration-300"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-nowrap">
              <span className="text-[11px] sm:text-sm xl:text-base font-black tracking-tight sm:tracking-wide text-black uppercase leading-[1.15] sm:leading-tight sm:whitespace-nowrap">
                The Passports Experts India
              </span>
              <span className="hidden xl:inline-block px-1.5 py-0.5 rounded text-[11px] bg-black text-white font-mono font-bold shrink-0">
                Experts
              </span>
            </div>
            <p className="text-[10px] xl:text-[11px] text-neutral-600 tracking-wider uppercase font-mono font-semibold hidden sm:block truncate">
              Pan-India Document Consultancy
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex flex-1 items-center justify-start pl-1 xl:pl-2 gap-1.5 xl:gap-2.5 text-xs xl:text-[13px] font-semibold text-black min-w-0"
        >
          {/* 1. Services Direct Tab (/services) */}
          <Link
            href="/services"
            onClick={closeAllDesktopMenus}
            className={`py-2 px-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              pathname === "/services"
                ? "bg-black text-white font-bold px-2.5"
                : "text-black hover:opacity-75 font-semibold"
            }`}
          >
            Services
          </Link>

          {/* Articles & Blog Direct Tabs */}
          <Link
            href="/articles"
            onClick={closeAllDesktopMenus}
            className={`py-2 px-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              pathname === "/articles"
                ? "bg-black text-white font-bold px-2.5"
                : "text-black hover:opacity-75 font-semibold"
            }`}
          >
            Articles
          </Link>

          <Link
            href="/blog"
            onClick={closeAllDesktopMenus}
            className={`py-2 px-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              pathname === "/blog"
                ? "bg-black text-white font-bold px-2.5"
                : "text-black hover:opacity-75 font-semibold"
            }`}
          >
            Blog
          </Link>

          {/* 2. Resources Dropdown */}
          <div className="relative shrink-0" ref={resourcesRef}>
            <button
              type="button"
              onClick={() => {
                const next = !resourcesOpen;
                closeAllDesktopMenus();
                setResourcesOpen(next);
              }}
              className="flex items-center gap-1 hover:opacity-75 transition-opacity text-black font-semibold cursor-pointer py-2 px-1 whitespace-nowrap"
              aria-expanded={resourcesOpen}
              aria-haspopup="true"
            >
              <span>Resources</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${resourcesOpen ? "rotate-180" : ""}`} />
            </button>

            <div
              className={`absolute top-full left-0 mt-2 w-80 rounded-2xl bg-white border border-neutral-200 shadow-2xl p-2.5 z-50 transition-all duration-200 origin-top-left ${
                resourcesOpen
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
              }`}
            >
              <div className="px-2 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                Passport Seva Guides &amp; Annexures
              </div>
              <div className="mt-1 space-y-1">
                {RESOURCE_NAV_LINKS.map((res) => {
                  const isCurrent = pathname === res.href;
                  return (
                    <Link
                      key={res.href}
                      href={res.href}
                      onClick={() => setResourcesOpen(false)}
                      className={`flex items-center justify-between px-2.5 py-2 rounded-xl transition-colors ${
                        isCurrent ? "bg-black text-white" : "hover:bg-neutral-100 text-neutral-900"
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="text-xs font-bold truncate">{res.name}</div>
                        <div className={`text-[11px] truncate ${isCurrent ? "text-neutral-300" : "text-neutral-500"}`}>
                          {res.desc}
                        </div>
                      </div>
                      {res.badge && (
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-black text-white shrink-0">
                          {res.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-2 pt-2 border-t border-neutral-100">
                <Link
                  href="/tatkaal-3-out-of-13-documents-rule"
                  onClick={() => setResourcesOpen(false)}
                  className="w-full px-2.5 py-2 rounded-xl bg-[#F8FAFC] hover:bg-neutral-100 border border-neutral-200 text-xs font-bold text-black flex items-center gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Tatkaal 3-of-13 Documents Guide</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 3. Metro Cities Dropdown */}
          <div className="relative shrink-0" ref={metroRef}>
            <button
              type="button"
              onClick={() => {
                const next = !metroDropdownOpen;
                closeAllDesktopMenus();
                setMetroDropdownOpen(next);
              }}
              className="flex items-center gap-1 hover:opacity-75 transition-opacity text-black font-semibold cursor-pointer py-2 px-1 whitespace-nowrap"
              aria-expanded={metroDropdownOpen}
              aria-haspopup="true"
            >
              <span>Metro Cities</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${metroDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            <div
              className={`absolute top-full left-0 mt-2 w-72 rounded-2xl bg-white border border-neutral-200 shadow-2xl p-2.5 z-50 transition-all duration-200 origin-top-left ${
                metroDropdownOpen
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
              }`}
            >
              <div className="px-2 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500 flex items-center justify-between">
                <span>7 Major Metro Hubs</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900">PAN INDIA</span>
              </div>
              <div className="mt-1 space-y-0.5">
                {METRO_CITIES.map((city) => {
                  const isCurrent = pathname === city.href;
                  return (
                    <Link
                      key={city.slug}
                      href={city.href}
                      onClick={() => setMetroDropdownOpen(false)}
                      className={`flex items-center justify-between px-2.5 py-2 rounded-xl transition-colors ${
                        isCurrent ? "bg-black text-white" : "hover:bg-neutral-100 text-neutral-900"
                      }`}
                    >
                      <span className="flex items-center gap-2 text-xs font-bold">
                        <Building2 className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? "text-white" : "text-neutral-600"}`} />
                        <span>{city.name}</span>
                      </span>
                      <span className={`text-[11px] ${isCurrent ? "text-neutral-300" : "text-neutral-500"}`}>
                        {city.desc}
                      </span>
                    </Link>
                  );
                })}
              </div>
              <div className="mt-2 pt-2 border-t border-neutral-100">
                <Link
                  href="/passport-agent-sonipat"
                  onClick={() => setMetroDropdownOpen(false)}
                  className="flex items-center justify-between px-2.5 py-2 rounded-xl bg-[#FAF7F2] hover:bg-neutral-100 border border-neutral-200 text-xs font-bold text-black"
                >
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Sonipat HQ (Beside POPSK)</span>
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black text-white">HQ</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 4. All India States Dropdown */}
          <div className="relative shrink-0" ref={stateRef}>
            <button
              type="button"
              onClick={() => {
                const next = !stateDropdownOpen;
                closeAllDesktopMenus();
                setStateDropdownOpen(next);
              }}
              className="flex items-center gap-1 hover:opacity-75 transition-opacity text-black font-semibold cursor-pointer py-2 px-1 whitespace-nowrap"
              aria-expanded={stateDropdownOpen}
              aria-haspopup="true"
            >
              <span>States</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${stateDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            <div
              className={`absolute top-full left-0 mt-2 w-80 rounded-2xl bg-white border border-neutral-200 shadow-2xl p-2.5 z-50 transition-all duration-200 origin-top-left ${
                stateDropdownOpen
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
              }`}
            >
              <div className="px-2 pb-2">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  All India (28 States &amp; 8 UTs)
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={stateQuery}
                    onChange={(e) => setStateQuery(e.target.value)}
                    placeholder="Filter state or RPO..."
                    aria-label="Filter Indian states and union territories"
                    className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FAF7F2] border border-neutral-300 rounded-lg text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="max-h-72 overflow-y-auto space-y-1 pr-0.5">
                {filteredStates.map((st) => {
                  const targetHref = st.active
                    ? `/passport-services-in-${st.slug}`
                    : st.fallbackHref;
                  const isCurrent =
                    pathname === `/passport-services-in-${st.slug}` ||
                    (st.fallbackHref && pathname === st.fallbackHref);

                  if (targetHref) {
                    return (
                      <Link
                        key={st.slug}
                        href={targetHref}
                        onClick={() => setStateDropdownOpen(false)}
                        className={`flex items-center justify-between px-2.5 py-2 rounded-xl transition-colors ${
                          isCurrent
                            ? "bg-black text-white"
                            : st.active
                            ? "bg-[#FAF7F2] hover:bg-neutral-100 border border-neutral-200 text-black"
                            : "hover:bg-neutral-100 text-neutral-900"
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <div className="text-xs font-bold truncate">{st.name}</div>
                          <div className={`text-[11px] truncate ${isCurrent ? "text-neutral-300" : "text-neutral-500"}`}>
                            {st.rpoHint}
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${
                            st.active
                              ? isCurrent
                                ? "bg-white text-black"
                                : "bg-emerald-100 text-emerald-900"
                              : "bg-neutral-200 text-neutral-700"
                          }`}
                        >
                          {st.active ? "ACTIVE" : "METRO"}
                        </span>
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={st.slug}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-xl text-neutral-500"
                    >
                      <div className="min-w-0 pr-2">
                        <div className="text-xs font-medium text-neutral-700 truncate">{st.name}</div>
                        <div className="text-[11px] text-neutral-400 truncate">{st.rpoHint}</div>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-500 shrink-0">
                        SOON
                      </span>
                    </div>
                  );
                })}
                {filteredStates.length === 0 && (
                  <p className="text-xs text-neutral-500 text-center py-4">No matching state found.</p>
                )}
              </div>
            </div>
          </div>

          {/* 5. Contextual Cities in [State] Dropdown */}
          {stateContext && (
            <div className="relative shrink-0" ref={contextCityRef}>
              <button
                type="button"
                onClick={() => {
                  const next = !contextCityDropdownOpen;
                  closeAllDesktopMenus();
                  setContextCityDropdownOpen(next);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black text-white hover:bg-neutral-800 transition-colors text-xs font-bold cursor-pointer whitespace-nowrap"
                aria-expanded={contextCityDropdownOpen}
                aria-haspopup="true"
              >
                <Navigation className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>Cities in {stateContext.stateName}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${contextCityDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              <div
                className={`absolute top-full left-0 mt-2 w-80 rounded-2xl bg-white border border-neutral-200 shadow-2xl p-2.5 z-50 transition-all duration-200 origin-top-left ${
                  contextCityDropdownOpen
                    ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                }`}
              >
                <div className="px-2 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500 flex items-center justify-between">
                  <span>{stateContext.stateName} Cities &amp; Districts</span>
                  <span>{stateContext.cities.length}</span>
                </div>
                <div className="mt-1 grid grid-cols-2 gap-1 max-h-72 overflow-y-auto pr-0.5">
                  {stateContext.cities.map((c) => {
                    const href = `/passport-agent-${c.slug}`;
                    const isActive = pathname === href;
                    return (
                      <Link
                        key={c.slug}
                        href={href}
                        onClick={() => setContextCityDropdownOpen(false)}
                        className={`px-2.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-1 transition-colors ${
                          isActive
                            ? "bg-black text-white"
                            : "bg-[#FAF7F2] hover:bg-neutral-100 text-neutral-900 border border-neutral-200/70"
                        }`}
                      >
                        <span className="truncate">{c.name}</span>
                        {c.badgeLabel && (
                          <span
                            className={`text-[10px] font-mono px-1 py-0.5 rounded shrink-0 ${
                              isActive ? "bg-white text-black" : "bg-neutral-200 text-neutral-700"
                            }`}
                          >
                            {c.badgeLabel}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Action Buttons: Theme + Book a Call + Apply Now + Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Theme Switcher Dropdown */}
          <div className="relative shrink-0" ref={themeRef}>
            <button
              type="button"
              onClick={() => {
                const next = !themeDropdownOpen;
                closeAllDesktopMenus();
                setThemeDropdownOpen(next);
              }}
              aria-label="Theme"
              aria-expanded={themeDropdownOpen}
              aria-haspopup="menu"
              data-theme-toggle="true"
              className="px-2.5 py-2 min-h-[44px] rounded-xl bg-white hover:bg-neutral-100 border border-neutral-300 hover:border-black text-black font-bold text-[11px] sm:text-xs tracking-wide shadow-xs transition-colors flex items-center justify-center gap-1 cursor-pointer shrink-0 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            >
              <Palette className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Theme</span>
              <ChevronDown
                className={`hidden sm:inline-block w-3 h-3 shrink-0 transition-transform duration-200 ${
                  themeDropdownOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {themeDropdownOpen && (
              <div
                role="menu"
                aria-label="Select website theme"
                data-theme-dropdown="true"
                className="absolute right-0 mt-2 w-60 rounded-2xl bg-white border border-neutral-200 shadow-xl p-1.5 z-[80]"
              >
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={theme === "classic"}
                  onClick={() => handleSelectTheme("classic")}
                  className={`w-full px-3 py-2.5 rounded-xl text-left text-xs font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    theme === "classic"
                      ? "bg-black text-white"
                      : "text-neutral-900 hover:bg-neutral-100"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-neutral-400 shrink-0"
                      style={{ background: "linear-gradient(135deg, #000000 50%, #FFFFFF 50%)" }}
                      aria-hidden="true"
                    />
                    <span className="truncate">Classic (Black &amp; White)</span>
                  </span>
                  {theme === "classic" && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                </button>

                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={theme === "passport"}
                  onClick={() => handleSelectTheme("passport")}
                  className={`w-full mt-1 px-3 py-2.5 rounded-xl text-left text-xs font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    theme === "passport"
                      ? "bg-black text-white"
                      : "text-neutral-900 hover:bg-neutral-100"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-[#D4AF37] shrink-0"
                      style={{ background: "linear-gradient(135deg, #0B1D3A 50%, #D4AF37 50%)" }}
                      aria-hidden="true"
                    />
                    <span className="truncate">Passport (Navy &amp; Gold)</span>
                  </span>
                  {theme === "passport" && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenCalendly?.({ source: "navbar-header" })}
            className="px-2.5 sm:px-3.5 py-2 min-h-[44px] rounded-xl bg-white hover:bg-neutral-100 border border-neutral-300 hover:border-black text-black font-bold text-[11px] sm:text-xs xl:text-sm tracking-wide shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Book a Call</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenWizard()}
            className="px-3 sm:px-4 py-2 min-h-[44px] rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-[11px] sm:text-xs xl:text-sm tracking-wide shadow-md transition-colors flex items-center justify-center cursor-pointer shrink-0 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          >
            <span>Apply Now</span>
          </button>

          {/* Mobile Menu Toggle Button (44x44px minimum tap target) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 min-w-[44px] min-h-[44px] rounded-xl bg-neutral-100 hover:bg-neutral-200 text-black flex items-center justify-center cursor-pointer shrink-0"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-black" /> : <Menu className="w-5 h-5 text-black" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-neutral-200 px-4 py-4 space-y-2.5 w-full max-w-full max-h-[82vh] overflow-y-auto shadow-xl">
          {/* Primary Mobile Quick Navigation Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center border transition-colors ${
                pathname === "/services"
                  ? "bg-black text-white border-black"
                  : "bg-[#FAF7F2] text-black border-neutral-300 hover:border-black"
              }`}
            >
              Our Services
            </Link>
            <Link
              href="/articles"
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center border transition-colors ${
                pathname === "/articles"
                  ? "bg-black text-white border-black"
                  : "bg-[#FAF7F2] text-black border-neutral-300 hover:border-black"
              }`}
            >
              Articles
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center border transition-colors ${
                pathname === "/blog"
                  ? "bg-black text-white border-black"
                  : "bg-[#FAF7F2] text-black border-neutral-300 hover:border-black"
              }`}
            >
              Blog
            </Link>
            <Link
              href="/faqs"
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center border transition-colors ${
                pathname?.startsWith("/faqs")
                  ? "bg-black text-white border-black"
                  : "bg-[#FAF7F2] text-black border-neutral-300 hover:border-black"
              }`}
            >
              FAQs
            </Link>
          </div>

          {/* Contextual Accordion: Select City in [State] */}
          {stateContext && (
            <div className="rounded-xl border border-neutral-300 bg-[#FAF7F2] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileContextCityOpen(!mobileContextCityOpen)}
                aria-expanded={mobileContextCityOpen}
                className="w-full min-h-[48px] px-3.5 py-3 flex items-center justify-between font-bold text-black text-sm text-left cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-black shrink-0" />
                  <span>Select City ({stateContext.stateName})</span>
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileContextCityOpen ? "rotate-180" : ""}`} />
              </button>
              <div
                className={`grid transition-all duration-200 ease-out ${
                  mobileContextCityOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-3 pb-3 pt-1 grid grid-cols-2 gap-1.5 border-t border-neutral-200 bg-white">
                    {stateContext.cities.map((c) => {
                      const href = `/passport-agent-${c.slug}`;
                      const isActive = pathname === href;
                      return (
                        <Link
                          key={c.slug}
                          href={href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`min-h-[44px] px-2.5 py-2 rounded-lg text-xs font-bold flex items-center justify-between gap-1 ${
                            isActive
                              ? "bg-black text-white"
                              : "bg-neutral-50 hover:bg-neutral-100 text-neutral-900 border border-neutral-200"
                          }`}
                        >
                          <span className="truncate">{c.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Accordion: Services */}
          <div className="rounded-xl bg-neutral-100 border border-neutral-200 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              aria-expanded={mobileServicesOpen}
              className="w-full min-h-[48px] px-3.5 py-3 flex items-center justify-between font-bold text-black text-sm text-left cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-black shrink-0" />
                <span>Services (Passport &amp; Apostille)</span>
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              className={`grid transition-all duration-200 ease-out ${
                mobileServicesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-3 pt-2 space-y-1.5 border-t border-neutral-200 bg-white">
                  {SERVICE_NAV_LINKS.map((srv) =>
                    srv.action === "tatkaal" ? (
                      <button
                        key={srv.name}
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onOpenTatkaalChecker();
                        }}
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-xs font-bold text-black flex items-center justify-between text-left cursor-pointer"
                      >
                        <span>{srv.name}</span>
                      </button>
                    ) : (
                      <Link
                        key={srv.name}
                        href={srv.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="min-h-[44px] px-3 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-xs font-bold text-black flex items-center justify-between"
                      >
                        <span>{srv.name}</span>
                        {srv.badge && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900">
                            {srv.badge}
                          </span>
                        )}
                      </Link>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Accordion: Resources & Annexures */}
          <div className="rounded-xl bg-neutral-100 border border-neutral-200 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
              aria-expanded={mobileResourcesOpen}
              className="w-full min-h-[48px] px-3.5 py-3 flex items-center justify-between font-bold text-black text-sm text-left cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-black shrink-0" />
                <span>Resources (Annexure J, Fees, Rules)</span>
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileResourcesOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              className={`grid transition-all duration-200 ease-out ${
                mobileResourcesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-3 pt-2 space-y-1.5 border-t border-neutral-200 bg-white">
                  {RESOURCE_NAV_LINKS.map((res) => (
                    <Link
                      key={res.href}
                      href={res.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[44px] px-3 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-xs font-bold text-black flex items-center justify-between"
                    >
                      <span>{res.name}</span>
                      {res.badge && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black text-white">
                          {res.badge}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Accordion: Select State (All India) */}
          <div className="rounded-xl bg-neutral-100 border border-neutral-200 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileStateOpen(!mobileStateOpen)}
              aria-expanded={mobileStateOpen}
              className="w-full min-h-[48px] px-3.5 py-3 flex items-center justify-between font-bold text-black text-sm text-left cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-black shrink-0" />
                <span>Select State (All India)</span>
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileStateOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              className={`grid transition-all duration-200 ease-out ${
                mobileStateOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-3 pt-2 space-y-2 border-t border-neutral-200 bg-white">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={stateQuery}
                      onChange={(e) => setStateQuery(e.target.value)}
                      placeholder="Search 28 States & 8 UTs..."
                      aria-label="Search states in mobile menu"
                      className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs bg-[#FAF7F2] border border-neutral-300 rounded-lg text-black placeholder:text-neutral-500"
                    />
                  </div>
                  <div className="max-h-56 overflow-y-auto space-y-1">
                    {filteredStates.map((st) => {
                      const targetHref = st.active
                        ? `/passport-services-in-${st.slug}`
                        : st.fallbackHref;
                      if (targetHref) {
                        return (
                          <Link
                            key={st.slug}
                            href={targetHref}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`min-h-[44px] px-3 py-2 rounded-lg flex items-center justify-between text-xs font-bold ${
                              st.active
                                ? "bg-[#FAF7F2] border border-neutral-300 text-black"
                                : "bg-neutral-50 text-neutral-900"
                            }`}
                          >
                            <span className="truncate pr-2">{st.name}</span>
                            <span
                              className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                                st.active ? "bg-emerald-100 text-emerald-900" : "bg-neutral-200 text-neutral-700"
                              }`}
                            >
                              {st.active ? "ACTIVE" : "METRO"}
                            </span>
                          </Link>
                        );
                      }
                      return (
                        <div
                          key={st.slug}
                          className="min-h-[44px] px-3 py-2 rounded-lg flex items-center justify-between text-xs text-neutral-500 bg-neutral-50/50"
                        >
                          <span className="truncate pr-2">{st.name}</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-500 shrink-0">
                            SOON
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Accordion: Metro Cities */}
          <div className="rounded-xl bg-neutral-100 border border-neutral-200 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileMetroOpen(!mobileMetroOpen)}
              aria-expanded={mobileMetroOpen}
              className="w-full min-h-[48px] px-3.5 py-3 flex items-center justify-between font-bold text-black text-sm text-left cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-black shrink-0" />
                <span>Metro Cities</span>
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileMetroOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              className={`grid transition-all duration-200 ease-out ${
                mobileMetroOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-3 pb-3 pt-2 space-y-1.5 border-t border-neutral-200 bg-white">
                  <Link
                    href="/passport-agent-sonipat"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[44px] px-3 py-2 rounded-lg bg-[#FAF7F2] border border-neutral-300 text-xs font-bold text-black flex items-center justify-between"
                  >
                    <span>Sonipat (Headquarters Beside POPSK)</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black text-white">HQ</span>
                  </Link>
                  <div className="grid grid-cols-2 gap-1.5">
                    {METRO_CITIES.map((c) => (
                      <Link
                        key={c.slug}
                        href={c.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="min-h-[44px] px-2.5 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-xs font-semibold text-neutral-900 border border-neutral-200 flex items-center"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-1 border-t border-neutral-200 flex flex-col gap-2">
            <Link
              href="/tatkaal-3-out-of-13-documents-rule"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[48px] flex items-center gap-2.5 p-3 rounded-xl bg-neutral-100 text-black border border-neutral-300 text-xs font-bold text-left"
            >
              <CheckCircle2 className="w-4 h-4 text-black shrink-0" />
              <span>Tatkaal 3-of-13 Documents Rule Guide</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                onOpenCalendly?.({ source: "navbar-mobile-drawer" });
                setMobileMenuOpen(false);
              }}
              className="min-h-[48px] flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF7F2] text-black border border-neutral-300 hover:border-black text-xs font-bold text-left cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-black shrink-0" />
              <span>Book a Direct Call (Calendly)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenAI();
                setMobileMenuOpen(false);
              }}
              className="min-h-[48px] flex items-center gap-2.5 p-3 rounded-xl bg-black text-white text-xs font-bold text-left cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white shrink-0" />
              <span>Ask Passport Exp. AI Concierge</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

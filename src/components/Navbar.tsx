"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Globe,
  Search,
  Calendar,
  Headphones,
  MessageCircle,
  Phone,
  Sparkles,
  FileCheck2,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { getAllSearchRoutes, filterSearchRoutes } from "@/data/searchRoutes";
import {
  SUPPORTED_LANGUAGES,
  getActiveLanguage,
  triggerGoogleTranslate,
  type SupportedLangCode,
} from "@/components/GoogleTranslateProvider";

interface NavbarProps {
  onOpenWizard: (service?: string) => void;
  onOpenTatkaalChecker: () => void;
  onOpenAI: () => void;
}

export default function Navbar({
  onOpenWizard,
  onOpenTatkaalChecker,
  onOpenAI,
}: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState<SupportedLangCode>("en");
  const [langOpen, setLangOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const searchRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const supportRef = useRef<HTMLDivElement>(null);

  const allSearchItems = useMemo(() => getAllSearchRoutes(), []);

  const filteredResults = useMemo(
    () => filterSearchRoutes(searchQuery, allSearchItems, 8),
    [searchQuery, allSearchItems]
  );

  const closeAllDropdowns = () => {
    setSearchOpen(false);
    setLangOpen(false);
    setSupportOpen(false);
  };

  useEffect(() => {
    setMobileMenuOpen(false);
    closeAllDropdowns();
  }, [pathname]);

  useEffect(() => {
    setSelectedLang(getActiveLanguage());
  }, []);

  useEffect(() => {
    let rafId: number | null = null;
    const updateProgress = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));
    };
    const handleScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) setSearchOpen(false);
      if (langRef.current && !langRef.current.contains(target)) setLangOpen(false);
      if (supportRef.current && !supportRef.current.contains(target)) setSupportOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAllDropdowns();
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

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredResults.length > 0) {
      setSearchOpen(false);
      setMobileMenuOpen(false);
      router.push(filteredResults[0].href);
    }
  };

  const navItems = [
    { label: "Home", href: "/", isActive: pathname === "/" },
    { label: "Services", href: "/services", isActive: pathname === "/services" },
    {
      label: "Annexures",
      href: "/passport-annexures",
      isActive:
        pathname === "/passport-annexures" || pathname === "/passport-annexure-j",
    },
    { label: "Blogs", href: "/blog", isActive: pathname === "/blog" },
    { label: "Article", href: "/articles", isActive: pathname === "/articles" },
  ];

  const currentLangLabel =
    SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang)?.label ?? "English";

  const handleSelectLanguage = (code: SupportedLangCode) => {
    setSelectedLang(code);
    setLangOpen(false);
    setMobileMenuOpen(false);
    triggerGoogleTranslate(code);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] transition-all">
      {/* Mobile / Tablet Slim MSME Verification Bar (always visible below lg) */}
      <div className="lg:hidden w-full bg-[#FAF6EE] border-b border-[#D4A037]/35 px-3 py-1.5 flex items-center justify-center">
        <a
          href="/docs/msme-udyam-certificate.pdf"
          target="_blank"
          rel="noopener noreferrer"
          title="Verify Official MSME Udyam Certificate — UDYAM-HR-18-0043903"
          aria-label="View Official MSME Udyam Registration Certificate PDF (UDYAM-HR-18-0043903)"
          className="notranslate inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0B2C5D] tracking-wide hover:underline cursor-pointer whitespace-nowrap"
        >
          <ShieldCheck
            className="w-3.5 h-3.5 text-[#C5922B] shrink-0"
            aria-hidden="true"
          />
          <span>MSME Certified</span>
          <ArrowUpRight
            className="w-3 h-3 text-[#C5922B] shrink-0"
            aria-hidden="true"
          />
        </a>
      </div>

      {/* Tier 1: Brand Wordmark + MSME Certified + Search Services Input + Language Pill */}
      <div className="w-full border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Logo & Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2 group min-w-0 shrink focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A75] rounded-lg"
          >
            <img
              src="/logo.png"
              alt="The Passports Experts India"
              className="h-8 sm:h-10 w-auto object-contain mix-blend-multiply shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="min-w-0 notranslate">
              <div className="text-[11px] sm:text-sm xl:text-base font-black tracking-tight text-black uppercase leading-tight truncate">
                THE PASSPORTS EXPERTS INDIA
              </div>
              <p className="text-[10px] xl:text-[11px] text-neutral-600 tracking-wider uppercase font-mono font-semibold hidden sm:block truncate">
                PAN-INDIA DOCUMENT CONSULTANCY
              </p>
            </div>
          </Link>

          {/* Center: Desktop MSME Certified Trust Pill (Clickable Certificate PDF) */}
          <div className="hidden lg:flex items-center justify-center shrink-0">
            <a
              href="/docs/msme-udyam-certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              title="Verify Official MSME Udyam Certificate — UDYAM-HR-18-0043903"
              aria-label="View Official MSME Udyam Registration Certificate PDF (UDYAM-HR-18-0043903)"
              className="notranslate service-icon-mesh h-10 px-4 rounded-full border border-[#D4A037]/45 hover:border-[#D4A037] hover:bg-[#F5EBD6]/70 shadow-xs hover:shadow-sm inline-flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <ShieldCheck
                className="w-4 h-4 text-[#C5922B] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[#0B2C5D] font-semibold text-sm tracking-wide whitespace-nowrap">
                MSME Certified
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-[#C5922B] shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Right: Desktop Search Services + English Language Pill + Mobile Quick Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop Search Services */}
            <div ref={searchRef} className="relative hidden md:block w-60 lg:w-72">
              <form onSubmit={handleSearchSubmit} role="search" className="relative">
                <Search
                  className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => {
                    setLangOpen(false);
                    setSupportOpen(false);
                    setSearchOpen(true);
                  }}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  placeholder="Search services"
                  aria-label="Search services"
                  className="w-full h-10 pl-9 pr-8 rounded-full bg-neutral-50 border border-[#E2E8F0] focus:bg-white focus:border-black text-xs sm:text-sm text-[#333333] placeholder:text-neutral-500 focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-neutral-500 hover:text-black cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </form>

              {searchOpen && (
                <div
                  role="listbox"
                  aria-label="Matching services and guides"
                  className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl p-2 z-50 max-h-80 overflow-y-auto space-y-1"
                >
                  <div className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                    {searchQuery.trim() ? "Matching Routes" : "Popular Services & Guides"}
                  </div>
                  {filteredResults.length > 0 ? (
                    filteredResults.map((item) => (
                      <Link
                        key={item.href + item.label}
                        href={item.href}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-neutral-100 transition-colors group"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-black truncate group-hover:underline">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-neutral-600 truncate">
                            {item.desc}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-neutral-500 shrink-0" aria-hidden="true" />
                      </Link>
                    ))
                  ) : (
                    <div className="px-3 py-4 text-center space-y-2">
                      <p className="text-xs text-neutral-600">
                        No matching service found for &ldquo;{searchQuery.trim()}&rdquo;.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onOpenWizard(searchQuery.trim());
                        }}
                        className="px-3 py-1.5 rounded-lg bg-black text-white text-xs font-bold cursor-pointer"
                      >
                        Ask Consultancy Desk
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Language Switcher Pill */}
            <div ref={langRef} className="relative hidden sm:block notranslate">
              <button
                type="button"
                onClick={() => {
                  const next = !langOpen;
                  closeAllDropdowns();
                  setLangOpen(next);
                }}
                aria-expanded={langOpen}
                aria-haspopup="menu"
                aria-label="Select portal display language"
                className="h-10 px-3.5 rounded-full bg-white hover:bg-neutral-100 border border-[#E2E8F0] text-black text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{currentLangLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {langOpen && (
                <div
                  role="menu"
                  aria-label="Language options"
                  className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl p-1.5 z-50 space-y-1 notranslate"
                >
                  {SUPPORTED_LANGUAGES.map((lang) => {
                    const active = selectedLang === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => handleSelectLanguage(lang.code)}
                        className={`w-full px-3 py-2 rounded-xl text-left text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                          active
                            ? "bg-black text-white"
                            : "text-neutral-800 hover:bg-neutral-100"
                        }`}
                      >
                        <span>{lang.label}</span>
                        <span
                          className={`text-[10px] font-mono uppercase ${
                            active ? "text-white/80" : "text-neutral-500"
                          }`}
                        >
                          {lang.code}
                        </span>
                      </button>
                    );
                  })}
                  <div className="pt-1 mt-1 border-t border-[#E2E8F0]">
                    <Link
                      href="/pcc/hindi"
                      onClick={() => setLangOpen(false)}
                      className="block px-3 py-1.5 rounded-lg text-[11px] font-semibold text-black hover:bg-neutral-100"
                    >
                      Open Hindi Guides (PCC / Apostille)
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Book a Call CTA + Menu Toggle (accessible below lg) */}
            <Link
              href="/book-call"
              className="lg:hidden min-h-[40px] px-3 py-1.5 rounded-xl bg-black text-white font-bold text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Book a Call</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden min-w-[40px] min-h-[40px] p-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 border border-[#E2E8F0] text-black flex items-center justify-center cursor-pointer shrink-0"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Desktop Clean Bottom Navigation Row */}
      <div className="hidden lg:block w-full bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          {/* Left Navigation Links (exact order: Home, Services, Annexures, Blogs, Article) */}
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-1 xl:gap-2 text-sm"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAllDropdowns}
                className={`relative px-3 py-2 rounded-lg transition-colors whitespace-nowrap ${
                  item.isActive
                    ? "text-black font-extrabold bg-neutral-100"
                    : "text-neutral-700 hover:text-black hover:bg-neutral-50 font-semibold"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Right Side: Book a Call + Support at far-right slot */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/book-call"
              className="px-3.5 py-1.5 min-h-[36px] rounded-lg bg-white hover:bg-neutral-100 border border-[#E2E8F0] hover:border-black text-black font-bold text-xs xl:text-sm inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Book a Call</span>
            </Link>

            <div ref={supportRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  const next = !supportOpen;
                  closeAllDropdowns();
                  setSupportOpen(next);
                }}
                aria-expanded={supportOpen}
                aria-haspopup="menu"
                className="px-4 py-1.5 min-h-[36px] rounded-lg bg-black hover:bg-neutral-800 text-white font-bold text-xs xl:text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shadow-xs"
              >
                <Headphones className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Support</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    supportOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {supportOpen && (
                <div
                  role="menu"
                  aria-label="Consultancy support options"
                  className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl p-2 z-50 space-y-1"
                >
                  <a
                    href="https://wa.me/917082942901?text=Hello%20The%20Passports%20Experts%2C%20I%20need%20support%20with%20my%20application."
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setSupportOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-neutral-100 text-black transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-bold">WhatsApp Help Desk</div>
                      <div className="text-[11px] text-neutral-600">Instant checklist &amp; document review</div>
                    </div>
                  </a>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSupportOpen(false);
                      onOpenAI();
                    }}
                    className="w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-neutral-100 text-black transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-bold">Ask Passport Exp. AI</div>
                      <div className="text-[11px] text-neutral-600">Instant rule &amp; annexure guidance</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setSupportOpen(false);
                      onOpenTatkaalChecker();
                    }}
                    className="w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-neutral-100 text-black transition-colors cursor-pointer"
                  >
                    <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-bold">Tatkaal 3-of-13 Checker</div>
                      <div className="text-[11px] text-neutral-600">Verify fast-track eligibility</div>
                    </div>
                  </button>

                  <a
                    href="tel:+917082942901"
                    role="menuitem"
                    onClick={() => setSupportOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-neutral-100 text-black transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-bold">Call +91-70829-42901</div>
                      <div className="text-[11px] text-neutral-600">Open 24/7</div>
                    </div>
                  </a>

                  <div className="pt-1 border-t border-[#E2E8F0]">
                    <Link
                      href="/faqs"
                      role="menuitem"
                      onClick={() => setSupportOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-neutral-100 text-xs font-bold text-black"
                    >
                      <span>Browse FAQs &amp; Local Desks</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E2E8F0] px-4 py-4 space-y-3 w-full max-w-full max-h-[82vh] overflow-y-auto shadow-xl">
          {/* Mobile Search Services */}
          <form onSubmit={handleSearchSubmit} role="search" className="relative">
            <Search
              className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              aria-label="Search services in mobile menu"
              className="w-full min-h-[44px] pl-10 pr-4 rounded-full bg-neutral-50 border border-[#E2E8F0] text-xs sm:text-sm text-[#333333] placeholder:text-neutral-500"
            />
          </form>

          {searchQuery.trim() && (
            <div className="rounded-xl border border-[#E2E8F0] bg-neutral-50 p-2 space-y-1">
              {filteredResults.length > 0 ? (
                filteredResults.slice(0, 5).map((item) => (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-white border border-[#E2E8F0] text-xs font-bold text-black"
                  >
                    <span className="truncate pr-2">{item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                ))
              ) : (
                <p className="text-xs text-neutral-600 px-2 py-1">No matching route found.</p>
              )}
            </div>
          )}

          {/* Exact 5 Navigation Links */}
          <nav aria-label="Mobile primary navigation" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center border transition-colors ${
                  item.isActive
                    ? "bg-black text-white border-black"
                    : "bg-neutral-50 text-black border-[#E2E8F0]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/faqs"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center border bg-neutral-50 text-black border-[#E2E8F0]"
            >
              FAQs
            </Link>
          </nav>

          {/* Sonipat & Quick Service Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Link
              href="/sonipat/marriage-certificate"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[42px] px-3 py-2 rounded-xl bg-neutral-50 border border-[#E2E8F0] text-xs font-bold text-black flex items-center justify-between"
            >
              <span>Marriage Certificate (Sonipat)</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/sonipat/newborn-baby-aadhaar-card"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[42px] px-3 py-2 rounded-xl bg-neutral-50 border border-[#E2E8F0] text-xs font-bold text-black flex items-center justify-between"
            >
              <span>Newborn Baby Baal Aadhaar</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/passport-agent-sonipat"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[42px] px-3 py-2 rounded-xl bg-neutral-50 border border-[#E2E8F0] text-xs font-bold text-black flex items-center justify-between sm:col-span-2"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Sonipat POPSK Walk-In Desk</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Language Selector & Support Actions */}
          <div className="pt-2 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex flex-wrap items-center gap-1.5 text-xs font-bold text-neutral-700 notranslate">
              <Globe className="w-4 h-4 text-black" aria-hidden="true" />
              <span>Language:</span>
              <select
                aria-label="Select language"
                value={selectedLang}
                onChange={(e) =>
                  handleSelectLanguage(e.target.value as SupportedLangCode)
                }
                className="px-2.5 py-1 rounded-full bg-neutral-100 border border-[#E2E8F0] text-black text-xs font-bold cursor-pointer focus:outline-none"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/book-call"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-black text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Book a Call</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAI();
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-black text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Support</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        data-scroll-progress="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[2.5px] z-10"
        style={{
          width: `${scrollProgress}%`,
          background: "linear-gradient(90deg, #0B3A75, #FDB913)",
        }}
      />
    </header>
  );
}

"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { 
  User, 
  Sparkles, 
  Menu, 
  X, 
  Zap, 
  CheckCircle2,
  ChevronDown,
  LogOut,
  Clock,
  Lock,
  Download,
  MapPin,
  Globe
} from "lucide-react";
import { UserSession } from "@/types/auth";

interface NavbarProps {
  onOpenPortal: () => void;
  onOpenWizard: (service?: string) => void;
  onOpenTatkaalChecker: () => void;
  onOpenAI: () => void;
  currentUser?: UserSession | null;
  onLogout?: () => void;
}

export default function Navbar({ 
  onOpenPortal, 
  onOpenWizard, 
  onOpenTatkaalChecker,
  onOpenAI,
  currentUser,
  onLogout
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [mobileCityOpen, setMobileCityOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const cityDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target as Node)) {
        setCityDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name?: string) => {
    if (!name) return "AP";
    return name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "AP";
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-neutral-200 transition-all">
      {/* Main Header Bar (White/Cream Background = Black Text) */}
      <div className="max-w-7xl mx-auto px-2.5 sm:px-8 py-2 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-4">
        {/* Brand Emblem & Logo */}
        <Link href="/" className="flex items-center gap-1.5 sm:gap-3 group shrink min-w-0">
          <img 
            src="/logo.png" 
            alt="The Passport &amp; Documents Expert" 
            className="h-9 sm:h-12 w-auto object-contain mix-blend-multiply shrink-0 group-hover:scale-105 transition-transform duration-300"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1 sm:gap-1.5 flex-nowrap">
              <span className="text-[11px] xs:text-[13px] sm:text-lg font-black tracking-tight sm:tracking-wider text-black uppercase leading-tight whitespace-nowrap shrink-0">
                The Passport <span className="text-black">Experts</span>
              </span>
              <span className="px-1.5 py-0.5 rounded text-[8.5px] sm:text-[10px] bg-black text-white font-mono font-bold shrink-0">
                AGENT
              </span>
            </div>
            <p className="text-[9px] sm:text-[10px] text-neutral-600 tracking-wider uppercase font-mono font-semibold hidden sm:block">
              India&apos;s Trusted Document Consultancy
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-black">
          <a 
            href="#services" 
            className="hover:opacity-70 transition-opacity text-black font-semibold"
          >
            Services
          </a>

          {/* City Dropdown with Ease Effect */}
          <div className="relative" ref={cityDropdownRef}>
            <button
              type="button"
              onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
              className="flex items-center gap-1 hover:opacity-70 transition-opacity text-black font-semibold cursor-pointer py-1"
              aria-expanded={cityDropdownOpen}
            >
              <span>City</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ease-in-out ${cityDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Ease-in-out Animated Dropdown Menu */}
            <div
              className={`absolute top-full left-0 mt-2 w-72 rounded-2xl bg-white border border-neutral-200 shadow-2xl p-2 z-50 transition-all duration-200 ease-in-out transform origin-top-left ${
                cityDropdownOpen
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
              }`}
            >
              {/* Group 1: Pinned Physical Office Locations */}
              <div className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                Walk-In Office Locations
              </div>
              <Link
                href="/passport-agent-sonipat"
                onClick={() => setCityDropdownOpen(false)}
                className="flex items-center justify-between p-2 rounded-xl hover:bg-neutral-100 transition-colors group"
              >
                <div>
                  <div className="text-xs font-bold text-neutral-900 group-hover:text-black flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-black" />
                    <span>Sonipat</span>
                  </div>
                  <div className="text-[10px] text-neutral-500 font-sans">Headquarters &amp; POPSK Desk</div>
                </div>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-black text-white">HQ</span>
              </Link>
              <Link
                href="/passport-agent-delhi"
                onClick={() => setCityDropdownOpen(false)}
                className="flex items-center justify-between p-2 rounded-xl hover:bg-neutral-100 transition-colors group"
              >
                <div>
                  <div className="text-xs font-bold text-neutral-900 group-hover:text-black flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-black" />
                    <span>Delhi NCR</span>
                  </div>
                  <div className="text-[10px] text-neutral-500 font-sans">Priority Tatkaal &amp; RPO Hub</div>
                </div>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-neutral-900 text-white">PINNED</span>
              </Link>

              {/* Group 2: 100% Online PAN-India Services */}
              <div className="mt-2 pt-2 border-t border-neutral-100 px-2.5 py-1 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                  Online Services Across India
                </span>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">100% DIGITAL</span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                {[
                  { name: "Mumbai", href: "/passport-agent-mumbai", desc: "Maharashtra Desk" },
                  { name: "Bangalore", href: "/passport-agent-bangalore", desc: "Karnataka Desk" },
                  { name: "Hyderabad", href: "/passport-agent-hyderabad", desc: "Telangana Desk" },
                  { name: "Pune", href: "/passport-agent-pune", desc: "Western Zone" },
                  { name: "Chennai", href: "/passport-agent-chennai", desc: "Tamil Nadu Desk" },
                  { name: "Kolkata", href: "/passport-agent-kolkata", desc: "Eastern Hub" },
                ].map((c) => (
                  <Link
                    key={c.name}
                    href={c.href}
                    onClick={() => setCityDropdownOpen(false)}
                    className="p-2 rounded-xl hover:bg-neutral-100 transition-colors group flex flex-col"
                  >
                    <span className="text-xs font-bold text-neutral-900 group-hover:text-black flex items-center gap-1">
                      <Globe className="w-3 h-3 text-neutral-500 group-hover:text-black" />
                      {c.name}
                    </span>
                    <span className="text-[9px] text-neutral-500">{c.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <button 
            type="button"
            onClick={onOpenTatkaalChecker}
            className="flex items-center gap-1.5 hover:opacity-70 transition-opacity text-black font-semibold cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 text-black" />
            <span>Tatkaal 3-of-13 Check</span>
          </button>

          <a href="#why-us" className="hover:opacity-70 transition-opacity text-black">
            Why Us
          </a>

          <a href="#location" className="hover:opacity-70 transition-opacity text-black">
            Office Hub
          </a>
        </nav>

        {/* Action Buttons: Portal Login / Profile Section + Start Application */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* PROFILE SECTION vs CLIENT PORTAL BUTTON */}
          {currentUser ? (
            /* Logged-In Profile Section (Displaces Client Portal Button) */
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white border border-[#e2dac8] hover:border-[#0e203d] text-[#0e203d] shadow-sm transition-all cursor-pointer group"
                aria-label="User Profile Menu"
              >
                {/* Initials Avatar */}
                <div className="w-7 h-7 rounded-lg bg-[#0e203d] text-[#e2c275] flex items-center justify-center font-bold text-xs font-serif shrink-0 border border-[#1b355e] group-hover:scale-105 transition-transform shadow-xs">
                  {getInitials(currentUser.name)}
                </div>

                {/* Name & Active Session Indicator */}
                <div className="text-left flex flex-col justify-center">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-[#0e203d] max-w-[110px] sm:max-w-[130px] truncate leading-tight">
                      {currentUser.name}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" title="Session Active" />
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500 leading-none">
                    {currentUser.refId || "Applicant"}
                  </span>
                </div>

                <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 group-hover:text-black transition-transform duration-200 ${profileDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Profile Dropdown Menu */}
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-[#e4dfd5] rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-[#0e203d]">
                  {/* Account Summary Banner */}
                  <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#e8e2d5] mb-1.5">
                    <div className="text-[10px] font-mono text-neutral-500 uppercase font-semibold">
                      Authenticated Applicant
                    </div>
                    <div className="font-bold text-sm text-[#0e203d] mt-0.5">
                      {currentUser.name}
                    </div>
                    <div className="text-xs font-mono text-neutral-600 mt-0.5">
                      {currentUser.phone}
                    </div>
                    <div className="mt-2 pt-2 border-t border-[#e2dac8] flex items-center justify-between text-[11px] font-mono">
                      <span className="text-neutral-500">Case Ref:</span>
                      <span className="font-bold text-[#0e203d]">{currentUser.refId}</span>
                    </div>
                  </div>

                  {/* Navigation Links inside Dropdown */}
                  <div className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        onOpenPortal();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors text-left cursor-pointer"
                    >
                      <Clock className="w-4 h-4 text-[#0e203d]" />
                      <span>Open Live Stage Tracker</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        onOpenPortal();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors text-left cursor-pointer"
                    >
                      <Lock className="w-4 h-4 text-[#0e203d]" />
                      <span>Encrypted Document Vault</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        onOpenPortal();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors text-left cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#0e203d]" />
                      <span>Appointment Slips &amp; Receipts</span>
                    </button>
                  </div>

                  {/* Logout Button */}
                  {onLogout && (
                    <div className="mt-1.5 pt-1.5 border-t border-neutral-200">
                      <button
                        type="button"
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50 transition-colors text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-red-600" />
                        <span>Sign Out of Portal</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            /* Default Client Portal Button when not logged in - Hidden on mobile (< sm), prominently inside drawer */
            <button
              type="button"
              onClick={onOpenPortal}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-neutral-300 hover:border-black text-black transition-all text-xs font-bold shadow-sm cursor-pointer min-h-[44px]"
              title="Track application or login to your client portal"
            >
              <User className="w-3.5 h-3.5 text-black" />
              <span>Client Portal</span>
            </button>
          )}

          {/* Primary Start Application CTA (Black Background = White Text) */}
          <button
            type="button"
            onClick={() => onOpenWizard()}
            className="relative group overflow-hidden px-2.5 sm:px-5 py-2 min-h-[40px] sm:min-h-[44px] rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-[11px] sm:text-sm tracking-wide shadow-md transition-all flex items-center gap-1 sm:gap-2 cursor-pointer shrink-0"
          >
            <Zap className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-white fill-white shrink-0" />
            <span>Apply Now</span>
          </button>

          {/* Mobile Menu Toggle Button (44x44px touch target) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 min-w-[44px] min-h-[44px] rounded-xl bg-neutral-100 hover:bg-neutral-200 text-black flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-black" /> : <Menu className="w-5 h-5 text-black" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-neutral-200 px-4 py-4 space-y-3 animate-in fade-in duration-200 w-full max-w-full">
          {/* Profile Bar in Mobile Drawer */}
          {currentUser ? (
            <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#e4dfd5] flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#0e203d] text-[#e2c275] flex items-center justify-center font-bold text-xs font-serif">
                  {getInitials(currentUser.name)}
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0e203d]">{currentUser.name}</div>
                  <div className="text-[10px] font-mono text-neutral-500">{currentUser.refId}</div>
                </div>
              </div>
              {onLogout && (
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="min-h-[44px] px-3 py-2 text-xs font-bold text-red-600 hover:underline cursor-pointer flex items-center"
                >
                  Sign Out
                </button>
              )}
            </div>
          ) : (
            /* Prominent Client Portal Login Banner in Mobile Drawer */
            <button
              type="button"
              onClick={() => {
                onOpenPortal();
                setMobileMenuOpen(false);
              }}
              className="w-full min-h-[48px] p-3 rounded-xl bg-black text-white font-bold text-xs flex items-center justify-between shadow-sm cursor-pointer mb-2"
            >
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-white" />
                <span>Client Portal &amp; Live Tracking</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-white text-black text-[10px] font-mono font-bold">
                LOGIN / OTP
              </span>
            </button>
          )}

          <div className="flex flex-col gap-2">
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[48px] p-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-left font-bold text-black text-sm transition-colors flex items-center"
            >
              Services
            </a>

            {/* Mobile City Dropdown */}
            <div className="rounded-xl bg-neutral-100 overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileCityOpen(!mobileCityOpen)}
                className="w-full min-h-[48px] p-3 flex items-center justify-between font-bold text-black text-sm text-left cursor-pointer"
              >
                <span>Select City</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileCityOpen ? "rotate-180" : ""}`} />
              </button>
              {mobileCityOpen && (
                <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-neutral-200 bg-white">
                  <div className="text-[10px] font-mono text-neutral-500 uppercase font-bold pt-2">Walk-In Hubs:</div>
                  <Link 
                    href="/passport-agent-sonipat" 
                    onClick={() => setMobileMenuOpen(false)} 
                    className="min-h-[44px] px-3 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-xs font-semibold text-black flex items-center"
                  >
                    Sonipat (Headquarters Beside POPSK)
                  </Link>
                  <Link 
                    href="/passport-agent-delhi" 
                    onClick={() => setMobileMenuOpen(false)} 
                    className="min-h-[44px] px-3 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-xs font-semibold text-black flex items-center"
                  >
                    Delhi NCR (Priority Tatkaal Desk)
                  </Link>

                  <div className="text-[10px] font-mono text-neutral-500 uppercase font-bold pt-2">Online Services (All India):</div>
                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                    <Link href="/passport-agent-mumbai" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] px-2.5 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-xs text-neutral-800 flex items-center font-medium">Mumbai (Online)</Link>
                    <Link href="/passport-agent-bangalore" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] px-2.5 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-xs text-neutral-800 flex items-center font-medium">Bangalore (Online)</Link>
                    <Link href="/passport-agent-hyderabad" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] px-2.5 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-xs text-neutral-800 flex items-center font-medium">Hyderabad (Online)</Link>
                    <Link href="/passport-agent-pune" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] px-2.5 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-xs text-neutral-800 flex items-center font-medium">Pune (Online)</Link>
                    <Link href="/passport-agent-chennai" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] px-2.5 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-xs text-neutral-800 flex items-center font-medium">Chennai (Online)</Link>
                    <Link href="/passport-agent-kolkata" onClick={() => setMobileMenuOpen(false)} className="min-h-[44px] px-2.5 py-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-xs text-neutral-800 flex items-center font-medium">Kolkata (Online)</Link>
                  </div>
                </div>
              )}
            </div>

            <a 
              href="#passport-types" 
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[48px] p-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-left font-bold text-black text-sm transition-colors flex items-center"
            >
              Passport Types
            </a>
          </div>

          <div className="pt-2 border-t border-neutral-200 flex flex-col gap-2">
            <button 
              type="button"
              onClick={() => { onOpenTatkaalChecker(); setMobileMenuOpen(false); }}
              className="min-h-[48px] flex items-center gap-2.5 p-3 rounded-xl bg-neutral-100 text-black border border-neutral-300 text-xs font-bold text-left cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-black shrink-0" />
              <span>Tatkaal 3-of-13 Document Rule Checker</span>
            </button>

            <button 
              type="button"
              onClick={() => { onOpenAI(); setMobileMenuOpen(false); }}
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

"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import TurnstileWidget from "./TurnstileWidget";
import Link from "next/link";
import { GOOGLE_WRITE_REVIEW_URL } from "@/lib/businessConfig";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  IndianRupee,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  Video,
} from "lucide-react";
import SitePageShell from "./SitePageShell";
import Footer from "./Footer";

interface SlotItem {
  start: string;
  end: string;
  label: string;
}

interface EligibilityResult {
  phone: string;
  eligibleForFree: boolean;
  feeInr: 0 | 100;
}

interface ConfirmedBooking {
  bookingId: string;
  meetLink: string;
  slotStart: string;
  slotEnd: string;
  isFree: boolean;
  amountInr: 0 | 100;
}

const TOPICS = [
  "New Passport",
  "Renewal",
  "Tatkaal",
  "PCC",
  "Apostille",
  "Name/DOB Correction",
  "Minor / Lost Passport",
];

function getNext14IstDates(): { dateStr: string; dayShort: string; dateShort: string }[] {
  const days: { dateStr: string; dayShort: string; dateShort: string }[] = [];
  const nowIstMs = Date.now() + 330 * 60 * 1000;

  for (let i = 0; i < 14; i++) {
    const d = new Date(nowIstMs + i * 86400 * 1000);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(d.getUTCDate()).padStart(2, "0");
    const dateStr = `${yyyy}-${mm}-${dd}`;
    const dayShort =
      i === 0
        ? "Today"
        : i === 1
        ? "Tomorrow"
        : d.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" });
    const dateShort = d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    });
    days.push({ dateStr, dayShort, dateShort });
  }
  return days;
}

function formatIstSlotSummary(slotStartIso: string, slotEndIso: string): string {
  const start = new Date(slotStartIso);
  const end = new Date(slotEndIso);
  const datePart = start.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  const startTime = start.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
  const endTime = end.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
  return `${datePart} • ${startTime} – ${endTime} IST`;
}

function buildGoogleCalendarUrl(params: {
  name: string;
  topic: string;
  slotStart: string;
  slotEnd: string;
  meetLink: string;
}): string {
  const toGcalUtc = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: `Passport Consultation: ${params.topic} (${params.name})`,
    dates: `${toGcalUtc(params.slotStart)}/${toGcalUtc(params.slotEnd)}`,
    details: `30-Minute Passport Consultation with The Passports Experts.\nGoogle Meet: ${params.meetLink}`,
    location: params.meetLink,
  });

  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

export default function BookCallPageClient() {
  const dateOptions = useMemo(() => getNext14IstDates(), []);

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1 fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);

  const [eligibility, setEligibility] = useState<EligibilityResult | null>(null);
  const [checkingEligibility, setCheckingEligibility] = useState(false);

  // Step 2 fields
  const [selectedDate, setSelectedDate] = useState(dateOptions[0].dateStr);
  const [slots, setSlots] = useState<SlotItem[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<SlotItem | null>(null);

  // Step 3 fields
  const [paymentRef, setPaymentRef] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [copiedMeet, setCopiedMeet] = useState(false);

  // Warm gold/amber notice (never red error text)
  const [notice, setNotice] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const onTurnstileToken = useCallback((t: string) => setTurnstileToken(t), []);

  const runEligibilityCheck = async (rawPhone: string): Promise<EligibilityResult | null> => {
    const digits = rawPhone.replace(/\D/g, "");
    if (digits.length < 10) {
      setEligibility(null);
      return null;
    }

    setCheckingEligibility(true);
    setNotice(null);
    try {
      const res = await fetch("/api/booking/check-eligibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: rawPhone }),
      });
      const data = (await res.json()) as EligibilityResult & { error?: string };
      if (!res.ok) {
        setEligibility(null);
        setNotice(data.error || "Please enter a valid 10-digit Indian mobile number.");
        return null;
      }
      setEligibility(data);
      return data;
    } catch {
      setNotice("Could not verify phone eligibility right now. Please try again.");
      return null;
    } finally {
      setCheckingEligibility(false);
    }
  };

  useEffect(() => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length === 10 || (digits.length === 12 && digits.startsWith("91"))) {
      const timer = setTimeout(() => {
        void runEligibilityCheck(phone);
      }, 250);
      return () => clearTimeout(timer);
    } else {
      setEligibility(null);
    }
  }, [phone]);

  useEffect(() => {
    if (step !== 2) return;
    let active = true;
    const loadSlots = async () => {
      setLoadingSlots(true);
      setNotice(null);
      try {
        const res = await fetch(`/api/booking/slots?date=${encodeURIComponent(selectedDate)}`, {
          cache: "no-store",
        });
        const data = (await res.json()) as { slots?: SlotItem[]; error?: string };
        if (!active) return;
        if (!res.ok) {
          setSlots([]);
          setNotice(data.error || "Unable to fetch open slots for this date.");
          return;
        }
        setSlots(data.slots ?? []);
      } catch {
        if (active) {
          setSlots([]);
          setNotice("Unable to load slots right now. Please refresh.");
        }
      } finally {
        if (active) setLoadingSlots(false);
      }
    };
    void loadSlots();
    return () => {
      active = false;
    };
  }, [step, selectedDate]);

  const handleStep1Continue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // bot trap
    if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken) { setNotice("Please complete the security verification."); return; }
    setNotice(null);

    if (name.trim().length < 2) {
      setNotice("Please enter your full name to continue.");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNotice("Please enter a valid email address or leave it blank.");
      return;
    }

    const result = eligibility ?? (await runEligibilityCheck(phone));
    if (!result) {
      return;
    }

    setStep(2);
  };

  const handleConfirmBooking = async () => {
    if (!selectedSlot) {
      setNotice("Please select a 30-minute slot first.");
      return;
    }

    const isFollowUp = eligibility ? !eligibility.eligibleForFree : false;
    if (isFollowUp && paymentRef.trim().length < 6) {
      setNotice("Please enter your ₹100 UPI UTR or Razorpay payment reference to confirm.");
      return;
    }

    setSubmitting(true);
    setNotice(null);
    try {
      const res = await fetch("/api/booking/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          topic,
          slotStart: selectedSlot.start,
          slotEnd: selectedSlot.end,
          paymentRef: isFollowUp ? paymentRef.trim() : undefined,
          turnstileToken: turnstileToken || undefined,
        }),
      });
      const data = (await res.json()) as ConfirmedBooking & { error?: string };
      if (!res.ok) {
        setNotice(data.error || "Could not confirm this slot. Please try another.");
        return;
      }
      setConfirmed(data);
    } catch {
      setNotice("Network error while confirming your booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMeetLink = async () => {
    if (!confirmed?.meetLink) return;
    try {
      await navigator.clipboard.writeText(confirmed.meetLink);
      setCopiedMeet(true);
      setTimeout(() => setCopiedMeet(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <SitePageShell
      whatsappContext="Hello The Passports Experts, I would like to schedule a 30-minute consultation call."
      hasStickyMobileBar={false}
    >
      {({ openWizard, openTatkaalChecker, openAI }) => (
        <>
          <main className="flex-1 min-w-0 w-full">
            <section className="hero-mesh-bg w-full overflow-x-clip">
              <div className="pt-6 sm:pt-10 pb-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full min-w-0 space-y-6">
              {/* Top Nav Row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/"
                  className="min-h-[44px] px-4 py-2 rounded-full bg-white border border-[#0B2C5D]/25 hover:bg-[#F3F6FB] text-[#0B2C5D] font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors shadow-xs"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0 text-[#0B2C5D]" aria-hidden="true" />
                  <span>Back to Homepage</span>
                </Link>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF6EE] border border-[#D4A037]/45 text-[#0B2C5D] text-xs font-semibold tracking-wider uppercase">
                  <Clock className="w-3.5 h-3.5 shrink-0 text-[#C5922B]" aria-hidden="true" />
                  <span>10:00 AM – 7:00 PM IST</span>
                </div>
              </div>

              {/* Main Booking Card */}
              <div className="rounded-3xl bg-[#0F213E] border border-[#D4A037]/35 shadow-xl overflow-hidden">
                {/* Header */}
                <div className="p-6 sm:p-8 border-b border-[#E2E8F0] bg-[#FFFFFF] space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4A037]/45 text-[#0B2C5D] text-[11px] font-mono font-bold uppercase tracking-[0.08em]">
                    <CalendarClock className="w-3.5 h-3.5 shrink-0 text-[#C5922B]" aria-hidden="true" />
                    <span>30-Minute Google Meet Consultation</span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-black text-[#0B2C5D] tracking-tight leading-tight">
                    Book a 30-Minute Specialist Consultation
                  </h1>

                  <p className="text-sm sm:text-base text-[#475569] max-w-2xl leading-relaxed">
                    Confused about passport, PCC, correction, Tatkaal or any documentation? Talk directly to The Passports Experts — simple, honest guidance, no pressure.
                  </p>

                  {/* Pricing highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-[#0B2C5D] p-4 text-white shadow-sm">
                      <div className="text-xl sm:text-2xl font-black tracking-tight text-[#F5D061]">FIRST CALL IS FREE</div>
                      <p className="mt-1 text-xs sm:text-sm font-semibold leading-relaxed text-[#E2E8F0]">
                        Ask us anything about passport or documentation. We will give you complete information on your first call.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#FAF6EE] border border-[#D4A037]/45 p-4">
                      <div className="text-xl sm:text-2xl font-black tracking-tight text-[#0B2C5D]">Next Calls: ₹100 Only</div>
                      <p className="mt-1 text-xs sm:text-sm font-semibold leading-relaxed text-[#475569]">
                        Second, third or any further call is just ₹100 for full 30 minutes. Pay online, then we talk.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#D4A037]/45 bg-[#FAF6EE] p-4">
                    <div className="text-xl sm:text-2xl font-black tracking-tight text-[#0B2C5D]">
                      ⚡ PAY AFTER WORK
                    </div>
                    <p className="mt-1 text-xs sm:text-sm font-semibold leading-relaxed text-[#334155]">
                      Pay our consultancy only after we fill your government form and your government payment is done. Work first, payment afterwards.
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-semibold text-[#0B2C5D]">
                    <li className="rounded-xl bg-white border border-[#E2E8F0] px-3 py-2.5 shadow-xs">✅ Since 2011 • MSME Registered</li>
                    <li className="rounded-xl bg-white border border-[#E2E8F0] px-3 py-2.5 shadow-xs">
                      <a
                        href={GOOGLE_WRITE_REVIEW_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Leave a Google Review"
                        aria-label="Write a Google Review for The Passports Experts"
                        className="cursor-pointer hover:opacity-85 transition-opacity inline-flex items-center gap-1"
                      >
                        ⭐ 4.8★ (506+ Reviews)
                      </a>
                    </li>
                    <li className="rounded-xl bg-white border border-[#E2E8F0] px-3 py-2.5 shadow-xs">🇮🇳 Pan-India service • Easy 3-step booking</li>
                  </ul>

                  {/* 3-Step Indicator */}
                  {!confirmed && (
                    <div className="pt-2 grid grid-cols-3 gap-2 sm:gap-3 max-w-xl">
                      {[
                        { num: 1, label: "1. Details" },
                        { num: 2, label: "2. 30-Min Slot" },
                        { num: 3, label: "3. Confirm" },
                      ].map((item) => {
                        const isActive = step === item.num;
                        const isDone = step > item.num;
                        return (
                          <div
                            key={item.num}
                            className={`px-3 py-2 rounded-xl border text-xs font-bold text-center transition-colors ${
                              isActive
                                ? "bg-[#D4AF37] text-[#071122] border-[#F5D061]"
                                : isDone
                                ? "bg-[#13294B] text-[#F5D061] border-[rgba(212,175,55,0.45)]"
                                : "bg-[#0B1D3A] text-[#94A3B8] border-[rgba(255,255,255,0.1)]"
                            }`}
                          >
                            {item.label}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Warm Amber/Gold Validation Notice (Zero Red Text) */}
                  {notice && (
                    <div
                      role="status"
                      className="p-3.5 rounded-xl bg-[rgba(212,175,55,0.12)] border border-[rgba(245,208,97,0.45)] text-xs sm:text-sm font-semibold text-[#F5D061] flex items-center gap-2.5"
                    >
                      <Sparkles className="w-4 h-4 shrink-0 text-[#F5D061]" aria-hidden="true" />
                      <span>{notice}</span>
                    </div>
                  )}

                  {/* STEP 1: DETAILS & FREE-CALL CHECK */}
                  {step === 1 && !confirmed && (
                    <form onSubmit={handleStep1Continue} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="booking-name"
                            className="text-xs font-bold uppercase tracking-wider text-[#CBD5E1] flex items-center gap-1.5"
                          >
                            <User className="w-3.5 h-3.5 text-[#F5D061]" aria-hidden="true" />
                            <span>Full Name *</span>
                          </label>
                          <input
                            id="booking-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Aarav Sharma"
                            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.32)] text-[#F8FAFC] placeholder:text-[#94A3B8] text-sm font-medium focus:outline-none focus:border-[#F5D061]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="booking-phone"
                            className="text-xs font-bold uppercase tracking-wider text-[#CBD5E1] flex items-center gap-1.5"
                          >
                            <Phone className="w-3.5 h-3.5 text-[#F5D061]" aria-hidden="true" />
                            <span>WhatsApp Phone Number *</span>
                          </label>
                          <input
                            id="booking-phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            onBlur={() => {
                              if (phone.replace(/\D/g, "").length >= 10) {
                                void runEligibilityCheck(phone);
                              }
                            }}
                            placeholder="10-digit mobile (e.g. 9876543210)"
                            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.32)] text-[#F8FAFC] placeholder:text-[#94A3B8] text-sm font-medium focus:outline-none focus:border-[#F5D061]"
                          />
                        </div>
                      </div>

                      {/* Live Eligibility Gold Badge */}
                      {(checkingEligibility || eligibility) && (
                        <div className="p-3.5 rounded-xl bg-[#081428] border border-[rgba(212,175,55,0.45)] flex flex-wrap items-center justify-between gap-3">
                          {checkingEligibility ? (
                            <div className="flex items-center gap-2 text-xs font-semibold text-[#CBD5E1]">
                              <Loader2 className="w-4 h-4 animate-spin text-[#F5D061]" aria-hidden="true" />
                              <span>Checking consultation eligibility...</span>
                            </div>
                          ) : eligibility ? (
                            <>
                              <div className="flex items-center gap-2.5">
                                <ShieldCheck className="w-5 h-5 text-[#F5D061] shrink-0" aria-hidden="true" />
                                <span
                                  data-eligibility-badge="true"
                                  className="text-xs sm:text-sm font-extrabold text-[#F5D061]"
                                >
                                  {eligibility.eligibleForFree
                                    ? "🔴 FIRST CALL IS FREE"
                                    : "Next Call: ₹100 Only • 30 Minutes"}
                                </span>
                              </div>
                              <span className="text-[11px] font-mono text-[#94A3B8]">
                                {eligibility.phone}
                              </span>
                            </>
                          ) : null}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="booking-email"
                            className="text-xs font-bold uppercase tracking-wider text-[#CBD5E1] flex items-center gap-1.5"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#F5D061]" aria-hidden="true" />
                            <span>Email (Optional, for Calendar Invite)</span>
                          </label>
                          <input
                            id="booking-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.32)] text-[#F8FAFC] placeholder:text-[#94A3B8] text-sm font-medium focus:outline-none focus:border-[#F5D061]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="booking-topic"
                            className="text-xs font-bold uppercase tracking-wider text-[#CBD5E1] flex items-center gap-1.5"
                          >
                            <Calendar className="w-3.5 h-3.5 text-[#F5D061]" aria-hidden="true" />
                            <span>Service Topic *</span>
                          </label>
                          <select
                            id="booking-topic"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.32)] text-[#F8FAFC] text-sm font-medium focus:outline-none focus:border-[#F5D061]"
                          >
                            {TOPICS.map((t) => (
                              <option key={t} value={t} className="bg-[#0B1D3A] text-[#F8FAFC]">
                                {t}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="submit"
                          disabled={checkingEligibility}
                          className="min-h-[46px] px-6 py-2.5 rounded-xl font-bold text-sm inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:brightness-105 shadow-md cursor-pointer disabled:opacity-60"
                          style={{
                            background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                            color: "#071122",
                          }}
                        >
                          <span>Choose Date &amp; 30-Min Slot</span>
                          <ArrowRight className="w-4 h-4 shrink-0" style={{ color: "#071122" }} aria-hidden="true" />
                        </button>
                      </div>
                    <input type="text" name="company_website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" /><TurnstileWidget onToken={onTurnstileToken} /></form>
                  )}

                  {/* STEP 2: DATE & 10-MINUTE SLOT PICKER */}
                  {step === 2 && !confirmed && (
                    <div className="space-y-6 min-w-0 w-full">
                      <div className="space-y-2.5 min-w-0 w-full">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#CBD5E1]">
                            Select Date (Next 14 Days • IST)
                          </span>
                          {eligibility && (
                            <span className="px-2.5 py-1 rounded-full bg-[rgba(212,175,55,0.12)] border border-[rgba(212,175,55,0.35)] text-[11px] font-bold text-[#F5D061]">
                              {eligibility.eligibleForFree
                                ? "🔴 FIRST CALL IS FREE"
                                : "Next Call: ₹100 Only • 30 Minutes"}
                            </span>
                          )}
                        </div>

                        <div className="flex gap-2 overflow-x-auto pb-2 w-full max-w-full">
                          {dateOptions.map((d) => {
                            const isSelected = selectedDate === d.dateStr;
                            return (
                              <button
                                key={d.dateStr}
                                type="button"
                                onClick={() => {
                                  setSelectedDate(d.dateStr);
                                  setSelectedSlot(null);
                                }}
                                className={`min-w-[84px] px-3 py-2.5 rounded-xl border text-center transition-all cursor-pointer shrink-0 ${
                                  isSelected
                                    ? "bg-[#D4AF37] text-[#071122] border-[#F5D061] shadow-md"
                                    : "bg-[#0B1D3A] text-[#F8FAFC] border-[rgba(212,175,55,0.24)] hover:border-[#F5D061]"
                                }`}
                              >
                                <div className="text-[10px] font-bold uppercase opacity-80">
                                  {d.dayShort}
                                </div>
                                <div className="text-xs font-extrabold mt-0.5">{d.dateShort}</div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#CBD5E1]">
                          Available 30-Minute Slots (Lunch 1:30–2:30 PM Excluded)
                        </div>

                        {loadingSlots ? (
                          <div className="py-10 flex items-center justify-center gap-2 text-xs font-semibold text-[#CBD5E1]">
                            <Loader2 className="w-4 h-4 animate-spin text-[#F5D061]" aria-hidden="true" />
                            <span>Loading live IST slots...</span>
                          </div>
                        ) : slots.length === 0 ? (
                          <div className="p-6 rounded-2xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.22)] text-center text-xs sm:text-sm text-[#CBD5E1]">
                            No open 30-minute slots left for this date. Please pick another day above.
                          </div>
                        ) : (
                          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2 max-h-72 overflow-y-auto pr-1">
                            {slots.map((slot) => {
                              const isPicked = selectedSlot?.start === slot.start;
                              return (
                                <button
                                  key={slot.start}
                                  type="button"
                                  onClick={() => setSelectedSlot(slot)}
                                  className={`min-h-[42px] px-2.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                                    isPicked
                                      ? "bg-[#D4AF37] text-[#071122] border-[#F5D061] shadow-md"
                                      : "bg-[#0B1D3A] text-[#F8FAFC] border-[rgba(212,175,55,0.22)] hover:border-[#F5D061]"
                                  }`}
                                >
                                  {slot.label}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.3)] hover:border-[#F5D061] text-[#F8FAFC] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Edit Details</span>
                        </button>

                        <button
                          type="button"
                          disabled={!selectedSlot}
                          onClick={() => {
                            if (selectedSlot) {
                              setNotice(null);
                              setStep(3);
                            }
                          }}
                          className="min-h-[46px] px-6 py-2.5 rounded-xl font-bold text-sm inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:brightness-105 shadow-md cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                          style={{
                            background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                            color: "#071122",
                          }}
                        >
                          <span>Continue to Confirmation</span>
                          <ArrowRight className="w-4 h-4 shrink-0" style={{ color: "#071122" }} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: PAYMENT (IF ₹100) & CONFIRMATION */}
                  {step === 3 && !confirmed && selectedSlot && (
                    <div className="space-y-5">
                      <div className="p-5 rounded-2xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.28)] space-y-3">
                        <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F3D078]">
                          Consultation Summary
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                          <div>
                            <span className="text-[#94A3B8] block text-[11px]">Applicant</span>
                            <span className="font-bold text-[#F8FAFC]">{name}</span>
                          </div>
                          <div>
                            <span className="text-[#94A3B8] block text-[11px]">WhatsApp Phone</span>
                            <span className="font-bold text-[#F8FAFC]">{eligibility?.phone || phone}</span>
                          </div>
                          <div>
                            <span className="text-[#94A3B8] block text-[11px]">Topic</span>
                            <span className="font-bold text-[#F8FAFC]">{topic}</span>
                          </div>
                          <div>
                            <span className="text-[#94A3B8] block text-[11px]">30-Min IST Slot</span>
                            <span className="font-bold text-[#F5D061]">
                              {formatIstSlotSummary(selectedSlot.start, selectedSlot.end)}
                            </span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[rgba(212,175,55,0.18)] flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#CBD5E1]">Consultation Fee</span>
                          <span className="text-sm font-black text-[#F5D061]">
                            {eligibility?.eligibleForFree ? "🔴 FREE (First Call)" : "₹100 Only (30 Minutes)"}
                          </span>
                        </div>
                      </div>

                      {/* Follow-Up ₹100 UPI / Razorpay Payment Step */}
                      {eligibility && !eligibility.eligibleForFree && (
                        <div className="p-5 rounded-2xl bg-[#081428] border border-[rgba(212,175,55,0.4)] space-y-3">
                          <div className="flex items-center gap-2 text-sm font-extrabold text-[#F5D061]">
                            <IndianRupee className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Follow-Up Consultation Fee: ₹100</span>
                          </div>
                          <p className="text-xs text-[#CBD5E1] leading-relaxed">
                            Your first free call has already been used. This call is ₹100 only for 30 minutes — pay online first, then we talk. Pay via UPI to{" "}
                            <strong className="text-[#F8FAFC] font-mono">7082942901@upi</strong> (or Razorpay) and enter the 12-digit UTR / Payment Reference below.
                          </p>
                          <input
                            type="text"
                            value={paymentRef}
                            onChange={(e) => setPaymentRef(e.target.value)}
                            placeholder="Enter UPI UTR / Razorpay Payment ID (e.g. pay_123456)"
                            className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.35)] text-[#F8FAFC] placeholder:text-[#94A3B8] text-sm font-mono focus:outline-none focus:border-[#F5D061]"
                          />
                        </div>
                      )}

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B1D3A] border border-[rgba(212,175,55,0.3)] hover:border-[#F5D061] text-[#F8FAFC] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Change Slot</span>
                        </button>

                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => void handleConfirmBooking()}
                          className="min-h-[46px] px-6 py-2.5 rounded-xl font-bold text-sm inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:brightness-105 shadow-md cursor-pointer disabled:opacity-60"
                          style={{
                            background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                            color: "#071122",
                          }}
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" style={{ color: "#071122" }} aria-hidden="true" />
                              <span>Confirming Slot...</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-4 h-4" style={{ color: "#071122" }} aria-hidden="true" />
                              <span>
                                {eligibility?.eligibleForFree
                                  ? "Confirm My FREE First Call"
                                  : "Pay ₹100 Online & Confirm 30-Min Call"}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* CONFIRMED SCREEN */}
                  {confirmed && (
                    <div className="p-6 rounded-2xl bg-[#081428] border border-[rgba(212,175,55,0.45)] space-y-5">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[rgba(16,185,129,0.14)] border border-[rgba(110,231,183,0.35)] flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-5 h-5 text-[#6EE7B7]" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="text-xs font-mono uppercase tracking-wider text-[#6EE7B7] font-bold">
                            Booking Confirmed • ID {confirmed.bookingId.slice(0, 8)}
                          </div>
                          <h2 className="text-xl sm:text-2xl font-black text-[#F8FAFC] mt-0.5">
                            Your 30-Minute Consultation Is Scheduled
                          </h2>
                          <p className="text-xs sm:text-sm text-[#F5D061] font-bold mt-1">
                            {formatIstSlotSummary(confirmed.slotStart, confirmed.slotEnd)}
                          </p>
                        </div>
                      </div>

                      {/* Meet Link Box */}
                      <div className="p-3.5 rounded-xl bg-[#0F213E] border border-[rgba(212,175,55,0.28)] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Video className="w-4 h-4 text-[#F5D061] shrink-0" aria-hidden="true" />
                          <span className="text-xs font-mono text-[#CBD5E1] truncate">
                            {confirmed.meetLink}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleCopyMeetLink()}
                          className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#13294B] border border-[rgba(212,175,55,0.35)] hover:border-[#F5D061] text-xs font-bold text-[#F3D078] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                        >
                          {copiedMeet ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#6EE7B7]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Primary Post-Booking Actions */}
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={confirmed.meetLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md transition-all hover:-translate-y-0.5 hover:brightness-105"
                          style={{
                            background: "linear-gradient(135deg, #D4AF37 0%, #F5D061 100%)",
                            color: "#071122",
                          }}
                        >
                          <Video className="w-4 h-4 shrink-0" style={{ color: "#071122" }} aria-hidden="true" />
                          <span>Join Google Meet</span>
                        </a>

                        <a
                          href={buildGoogleCalendarUrl({
                            name,
                            topic,
                            slotStart: confirmed.slotStart,
                            slotEnd: confirmed.slotEnd,
                            meetLink: confirmed.meetLink,
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F213E] hover:bg-[#13294B] border border-[rgba(212,175,55,0.4)] text-[#F8FAFC] font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4 text-[#F5D061] shrink-0" aria-hidden="true" />
                          <span>Add to Google Calendar</span>
                        </a>

                        <a
                          href={`https://wa.me/917082942901?text=${encodeURIComponent(
                            `Hi The Passports Experts, I booked a 30-min consultation (${topic}) for ${formatIstSlotSummary(
                              confirmed.slotStart,
                              confirmed.slotEnd
                            )}.\nBooking ID: ${confirmed.bookingId}\nGoogle Meet: ${confirmed.meetLink}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                        >
                          <MessageSquare className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                          <span>Send Booking Details on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Strip */}
                <div className="px-6 py-4 bg-[#081428] border-t border-[rgba(212,175,55,0.22)] flex flex-wrap items-center justify-between gap-3 text-xs text-[#CBD5E1]">
                  <div className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0" aria-hidden="true" />
                    <span>Instant Google Meet link generated • Calendar invite sent when email is provided.</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    Mon–Sun • 10:00 AM – 7:00 PM IST
                  </span>
                </div>
              </div>
              </div>
            </section>
          </main>

          <Footer
            onOpenWizard={openWizard}
            onOpenTatkaalChecker={openTatkaalChecker}
            onOpenAI={openAI}
          />
        </>
      )}
    </SitePageShell>
  );
}

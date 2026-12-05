"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, Zap, ArrowRight, Phone, User, MapPin } from "lucide-react";

interface UrgentCallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName: string;
}

const OWNER_WHATSAPP_NUMBER = "917082942901";

export default function UrgentCallbackModal({
  isOpen,
  onClose,
  serviceName,
}: UrgentCallbackModalProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [cityState, setCityState] = useState("");
  const [error, setError] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    const timer = setTimeout(() => nameInputRef.current?.focus(), 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normalizeIndianPhone = (raw: string): string | null => {
    const digits = raw.replace(/\D/g, "");
    if (digits.length === 10) return digits;
    if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
    if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const validPhone = normalizeIndianPhone(phone);
    const trimmedCity = cityState.trim();

    if (!trimmedName) {
      setError("Please enter your full name.");
      return;
    }
    if (!validPhone) {
      setError("Please enter a valid 10-digit WhatsApp or phone number.");
      return;
    }
    if (!trimmedCity) {
      setError("Please enter your city or state.");
      return;
    }

    const prefilledText = [
      "\uD83D\uDCCC URGENT LEAD",
      `Service: ${serviceName}`,
      `Name: ${trimmedName}`,
      `Phone: ${validPhone}`,
      `City/State: ${trimmedCity}`,
    ].join("\n");

    const waUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(prefilledText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setFullName("");
    setPhone("");
    setCityState("");
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="urgent-callback-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md bg-white border border-[#CBD5E1] rounded-2xl shadow-2xl p-6 sm:p-7 text-[#0F172A]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#475569] hover:text-black hover:bg-[#F1F5F9] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Header & Selected Service Badge */}
        <div className="space-y-2 pr-8 mb-5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0F172A] text-white text-[11px] font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
            <span>Fast-Track Desk</span>
          </div>
          <h2 id="urgent-callback-title" className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
            Priority Urgent Callback
          </h2>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-semibold text-[#334155]">
            <span>Service:</span>
            <strong className="text-[#0F172A]">{serviceName}</strong>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="urgent-full-name"
              className="block text-xs font-bold text-[#0F172A] mb-1.5"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                ref={nameInputRef}
                id="urgent-full-name"
                type="text"
                required
                autoComplete="name"
                placeholder="e.g. Rahul Sharma"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full min-h-[46px] pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:bg-white focus:border-black focus:outline-none focus:ring-2 focus:ring-black text-base sm:text-sm text-[#0F172A]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="urgent-phone"
              className="block text-xs font-bold text-[#0F172A] mb-1.5"
            >
              WhatsApp / Phone Number <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                id="urgent-phone"
                type="tel"
                inputMode="numeric"
                required
                autoComplete="tel"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full min-h-[46px] pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:bg-white focus:border-black focus:outline-none focus:ring-2 focus:ring-black text-base sm:text-sm text-[#0F172A]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="urgent-city-state"
              className="block text-xs font-bold text-[#0F172A] mb-1.5"
            >
              City / State <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                id="urgent-city-state"
                type="text"
                required
                autoComplete="address-level2"
                placeholder="e.g. Delhi, Mumbai, Sonipat"
                value={cityState}
                onChange={(e) => {
                  setCityState(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full min-h-[46px] pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:bg-white focus:border-black focus:outline-none focus:ring-2 focus:ring-black text-base sm:text-sm text-[#0F172A]"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          >
            <span>Request Urgent Callback on WhatsApp</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}

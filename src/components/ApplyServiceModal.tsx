"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, ShieldCheck, MessageCircle, Calendar, ArrowRight } from "lucide-react";
import {
  APPLY_MODAL_CONFIG,
  type ServiceCategoryKey,
} from "@/data/applyModalConfig";
import { BUSINESS_CONFIG } from "@/lib/businessConfig";

export interface ApplyModalService {
  name: string;
  slug: string;
  categoryKey: Exclude<ServiceCategoryKey, "popular">;
  categoryLabel: string;
  govtFeeShort?: string;
  hideGovtFee?: boolean;
  serviceCharge: string;
}

interface ApplyServiceModalProps {
  service: ApplyModalService | null;
  onClose: () => void;
}

export default function ApplyServiceModal({
  service,
  onClose,
}: ApplyServiceModalProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [cityState, setCityState] = useState("");
  const [extraFields, setExtraFields] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  const categoryConfig = service
    ? APPLY_MODAL_CONFIG[service.categoryKey]
    : null;

  useEffect(() => {
    if (!service) return;
    setFullName("");
    setPhone("");
    setCityState("");
    setNote("");
    setError(null);
    const defaults: Record<string, string> = {};
    for (const f of APPLY_MODAL_CONFIG[service.categoryKey].fields) {
      defaults[f.id] = "";
    }
    setExtraFields(defaults);
  }, [service]);

  useEffect(() => {
    if (!service) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [service, onClose]);

  if (!service || !categoryConfig) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const cleanPhone = phone.replace(/\D/g, "").slice(-10);

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setError(null);

    const lines: string[] = [
      `Hello The Passports Experts, I want to apply for:`,
      ``,
      `Service: ${service.name}`,
      `Category: ${service.categoryLabel}`,
      `Service Charge: ${service.serviceCharge}`,
    ];
    if (!service.hideGovtFee && service.govtFeeShort) {
      lines.push(`Official Govt Fee: ${service.govtFeeShort}`);
    }
    lines.push(``);
    lines.push(`Name: ${trimmedName}`);
    lines.push(`Mobile: +91 ${cleanPhone}`);
    if (cityState.trim()) {
      lines.push(`City & State: ${cityState.trim()}`);
    }
    for (const field of categoryConfig.fields) {
      const val = extraFields[field.id]?.trim();
      if (val) {
        lines.push(`${field.label.replace(" (optional)", "")}: ${val}`);
      }
    }
    if (note.trim()) {
      lines.push(`Query / Note: ${note.trim()}`);
    }

    const waUrl = `https://wa.me/${BUSINESS_CONFIG.phoneDigits}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-[#071122]/65 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-2xl text-[#333333]">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#0B3A75] text-white px-5 py-4 flex items-start justify-between gap-3 rounded-t-3xl">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-white">
                {service.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F5D061] text-[#071122] text-[10px] font-extrabold tracking-wide">
                <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>Pay After Work</span>
              </span>
            </div>
            <h2
              id="apply-modal-title"
              className="text-base sm:text-lg font-extrabold leading-snug text-white"
            >
              {service.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application modal"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Compact Fee Summary */}
          <div className="rounded-xl bg-[#FAF7F2] border border-[#D4AF37]/60 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            {!service.hideGovtFee && service.govtFeeShort ? (
              <span className="font-semibold text-[#475569]">
                Govt Fee:{" "}
                <strong className="text-[#0F172A]">{service.govtFeeShort}</strong>
              </span>
            ) : (
              <span className="font-semibold text-[#475569]">
                Private Consultancy Filing
              </span>
            )}
            <span className="font-extrabold text-[#0B3A75]">
              Service Charge: {service.serviceCharge}
            </span>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 text-xs font-bold text-[#991B1B]"
            >
              {error}
            </div>
          )}

          {/* Common Required Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="apply-full-name"
                className="block text-xs font-bold text-[#0B3A75] mb-1"
              >
                Full Name <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="apply-full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#0B3A75] text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="apply-phone"
                className="block text-xs font-bold text-[#0B3A75] mb-1"
              >
                Mobile / WhatsApp <span className="text-[#991B1B]">*</span>
              </label>
              <input
                id="apply-phone"
                type="tel"
                inputMode="numeric"
                required
                maxLength={14}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit number"
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#0B3A75] text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="apply-city-state"
                className="block text-xs font-bold text-[#0B3A75] mb-1"
              >
                City &amp; State
              </label>
              <input
                id="apply-city-state"
                type="text"
                value={cityState}
                onChange={(e) => setCityState(e.target.value)}
                placeholder="e.g., Sonipat, Haryana"
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#0B3A75] text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
              />
            </div>
          </div>

          {/* Dynamic Category-Specific Optional Fields */}
          {categoryConfig.fields.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {categoryConfig.fields.map((field) => (
                <div
                  key={field.id}
                  className={
                    categoryConfig.fields.length === 1 ? "sm:col-span-2" : ""
                  }
                >
                  <label
                    htmlFor={`apply-extra-${field.id}`}
                    className="block text-xs font-bold text-[#0B3A75] mb-1"
                  >
                    {field.label}
                  </label>
                  {field.type === "select" ? (
                    <select
                      id={`apply-extra-${field.id}`}
                      value={extraFields[field.id] || ""}
                      onChange={(e) =>
                        setExtraFields((prev) => ({
                          ...prev,
                          [field.id]: e.target.value,
                        }))
                      }
                      className="w-full min-h-[42px] px-3 rounded-xl bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#0B3A75] text-sm text-[#0F172A] focus:outline-none"
                    >
                      <option value="">Select (optional)</option>
                      {field.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={`apply-extra-${field.id}`}
                      type="text"
                      value={extraFields[field.id] || ""}
                      onChange={(e) =>
                        setExtraFields((prev) => ({
                          ...prev,
                          [field.id]: e.target.value,
                        }))
                      }
                      placeholder={field.placeholder}
                      className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#0B3A75] text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Optional Note */}
          <div>
            <label
              htmlFor="apply-note"
              className="block text-xs font-bold text-[#0B3A75] mb-1"
            >
              Short Note / Query (optional)
            </label>
            <textarea
              id="apply-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Any specific question, document issue, or deadline..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#0B3A75] text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none resize-none"
            />
          </div>

          {/* Primary WhatsApp CTA */}
          <button
            type="submit"
            className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          {/* Secondary Book a Call link */}
          <div className="text-center pt-1">
            <Link
              href={`/book-call?service=${encodeURIComponent(service.name)}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B3A75] hover:underline"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Need guidance first? Book a Free Call →</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

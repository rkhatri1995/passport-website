"use client";

import React, { useEffect } from "react";
import { X, CalendarClock, ExternalLink } from "lucide-react";
import { CALENDLY_URL, type CalendlyContext } from "@/lib/calendly";
import CalendlyEmbed from "./CalendlyEmbed";

interface CalendlyBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  context?: CalendlyContext;
}

export default function CalendlyBookingModal({
  isOpen,
  onClose,
  context,
}: CalendlyBookingModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="calendly-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overscroll-contain"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-[85vh] max-h-[750px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Compact Single-Row Header */}
        <div className="px-5 py-3 border-b border-neutral-200 flex items-center justify-between shrink-0 bg-white">
          <div className="flex items-center gap-2 min-w-0">
            <CalendarClock className="w-4 h-4 text-black shrink-0" aria-hidden="true" />
            <h2
              id="calendly-modal-title"
              className="text-sm sm:text-base font-black text-[#0F172A] truncate"
            >
              <span className="sm:hidden">Book a Call</span>
              <span className="hidden sm:inline">Book a Direct Consultation Call</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors"
            >
              <span>Open in new tab</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close call scheduler"
              className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-black cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Calendly Container */}
        <div className="flex-1 min-h-0 w-full overflow-y-auto overscroll-contain">
          <CalendlyEmbed
            context={context}
            title="Schedule a consultation call via Calendly"
            className="w-full h-full min-h-[650px]"
            iframeClassName="w-full h-full min-h-[650px] border-0"
          />
        </div>
      </div>
    </div>
  );
}

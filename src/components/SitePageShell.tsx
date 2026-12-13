"use client";

import React, { useState } from "react";
import Navbar from "./Navbar";
import ApplicationWizard from "./ApplicationWizard";
import TatkaalCheckerModal from "./TatkaalCheckerModal";
import AeroPassAI from "./AeroPassAI";
import CalendlyBookingModal from "./CalendlyBookingModal";
import type { CalendlyContext } from "@/lib/calendly";
import { Sparkles, MessageCircle } from "lucide-react";

interface SitePageShellProps {
  children: (actions: {
    openWizard: (serviceName?: string) => void;
    openTatkaalChecker: () => void;
    openAI: () => void;
    openCalendly: (context?: CalendlyContext) => void;
  }) => React.ReactNode;
  whatsappContext?: string;
  hasStickyMobileBar?: boolean;
}

export default function SitePageShell({
  children,
  whatsappContext = "Hello, I need guidance with my passport application.",
  hasStickyMobileBar = false,
}: SitePageShellProps) {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardInitialService, setWizardInitialService] = useState("Fresh Passport");
  const [isTatkaalCheckerOpen, setIsTatkaalCheckerOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const [calendlyContext, setCalendlyContext] = useState<CalendlyContext | undefined>(undefined);

  const openWizard = (serviceName?: string) => {
    if (serviceName) setWizardInitialService(serviceName);
    setIsWizardOpen(true);
  };

  const openCalendly = (context?: CalendlyContext) => {
    setCalendlyContext(context);
    setIsCalendlyOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col relative guilloche-pattern selection:bg-black selection:text-white overflow-x-clip w-full max-w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-black focus:text-white focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenWizard={openWizard}
        onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
        onOpenCalendly={openCalendly}
      />

      <div id="main-content" className="flex-1 flex flex-col">
        {children({
          openWizard,
          openTatkaalChecker: () => setIsTatkaalCheckerOpen(true),
          openAI: () => setIsAIOpen(true),
          openCalendly,
        })}
      </div>

      {/* Floating AI Concierge Button */}
      <div className={`fixed right-3 sm:right-6 z-40 ${hasStickyMobileBar ? "bottom-[68px] sm:bottom-6" : "bottom-4 sm:bottom-6"}`}>
        <button
          type="button"
          onClick={() => setIsAIOpen(true)}
          aria-label="Ask Passport Exp. AI Concierge"
          className="group relative flex items-center justify-center gap-2.5 min-h-[44px] min-w-[44px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-black hover:bg-neutral-800 active:scale-95 text-white font-bold shadow-2xl border border-black hover:scale-105 transition-all text-xs cursor-pointer"
        >
          <div className="relative">
            <Sparkles className="w-4 h-4 text-white" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <span className="hidden sm:inline">Ask Passport Exp. AI</span>
        </button>
      </div>

      {/* Floating WhatsApp Quick Consultation (hidden < sm when sticky bar is active) */}
      <div className={`fixed bottom-4 sm:bottom-6 left-3 sm:left-6 z-40 ${hasStickyMobileBar ? "hidden sm:block" : ""}`}>
        <a
          href={`https://wa.me/917082942901?text=${encodeURIComponent(whatsappContext)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat directly on WhatsApp"
          className="flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xs shadow-2xl transition-all hover:scale-105"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp Help</span>
        </a>
      </div>

      <ApplicationWizard
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        initialService={wizardInitialService}
      />

      <TatkaalCheckerModal
        isOpen={isTatkaalCheckerOpen}
        onClose={() => setIsTatkaalCheckerOpen(false)}
        onProceedToApply={() => {
          setIsTatkaalCheckerOpen(false);
          openWizard("Tatkaal Fast-Track Passport");
        }}
      />

      <AeroPassAI
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        onOpenWizard={openWizard}
      />

      <CalendlyBookingModal
        isOpen={isCalendlyOpen}
        onClose={() => setIsCalendlyOpen(false)}
        context={calendlyContext}
      />
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Navbar from "./Navbar";
import ApplicationWizard from "./ApplicationWizard";
import TatkaalCheckerModal from "./TatkaalCheckerModal";
import AeroPassAI from "./AeroPassAI";
import { Sparkles } from "lucide-react";

const WHATSAPP_PATH =
  "M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.328-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.312.609-.391.813-.391.203 0 .406 0 .594.016.188.016.453-.078.703.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.391-.422.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.703.797 2 .953.297.156.484.219.563.344.078.125.078.734-.172 1.438Z";

interface SitePageShellProps {
  children: (actions: {
    openWizard: (serviceName?: string) => void;
    openTatkaalChecker: () => void;
    openAI: () => void;
  }) => React.ReactNode;
  whatsappContext?: string;
  hasStickyMobileBar?: boolean;
  hideFloatingOnMobile?: boolean;
  shellClassName?: string;
}

export default function SitePageShell({
  children,
  whatsappContext = "Hello, I need guidance with my passport application.",
  hasStickyMobileBar = false,
  hideFloatingOnMobile = false,
  shellClassName = "",
}: SitePageShellProps) {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardInitialService, setWizardInitialService] = useState("Fresh Passport");
  const [isTatkaalCheckerOpen, setIsTatkaalCheckerOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);

  const openWizard = (serviceName?: string) => {
    if (serviceName) setWizardInitialService(serviceName);
    setIsWizardOpen(true);
  };

  return (
    <div className={`min-h-screen bg-[#FFFFFF] text-[#334155] flex flex-col relative guilloche-pattern selection:bg-[#0B2C5D] selection:text-white overflow-x-clip w-full max-w-full ${shellClassName}`.trim()}>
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
      />

      <div id="main-content" className="flex-1 flex flex-col">
        {children({
          openWizard,
          openTatkaalChecker: () => setIsTatkaalCheckerOpen(true),
          openAI: () => setIsAIOpen(true),
        })}
      </div>

      {/* Floating AI Concierge Button */}
      <div className={`${hideFloatingOnMobile ? "hidden md:block " : ""}fixed right-3 sm:right-6 z-40 ${hasStickyMobileBar ? "bottom-[68px] sm:bottom-6" : "bottom-4 sm:bottom-6"}`}>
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
      <div className={`${hideFloatingOnMobile ? "hidden md:block " : ""}fixed bottom-4 sm:bottom-6 left-3 sm:left-6 z-40 ${hasStickyMobileBar ? "hidden sm:block" : ""}`}>
        <a
          href={`https://wa.me/917082942901?text=${encodeURIComponent(whatsappContext)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] active:scale-95 text-white font-bold text-xs shadow-2xl transition-all hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white shrink-0" aria-hidden="true">
            <path d={WHATSAPP_PATH} />
          </svg>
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
    </div>
  );
}

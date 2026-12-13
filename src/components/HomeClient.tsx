"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SocialMediaBar from "@/components/SocialMediaBar";
import HomepageQuickCardsGrid from "@/components/HomepageQuickCardsGrid";
import PassportTypesSection from "@/components/PassportTypesSection";
import TestimonialsAndTrust from "@/components/TestimonialsAndTrust";
import CheckOutFaqsLink from "@/components/CheckOutFaqsLink";
import LoadingScreen from "@/components/LoadingScreen";
import WelcomeServicesPopup from "@/components/WelcomeServicesPopup";
import Footer from "@/components/Footer";

import ApplicationWizard from "@/components/ApplicationWizard";
import TatkaalCheckerModal from "@/components/TatkaalCheckerModal";
import AeroPassAI from "@/components/AeroPassAI";
import CalendlyBookingModal from "@/components/CalendlyBookingModal";
import type { CalendlyContext } from "@/lib/calendly";

import { Sparkles, MessageCircle } from "lucide-react";

export default function HomeClient() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardInitialService, setWizardInitialService] = useState("Fresh Passport");
  const [isTatkaalCheckerOpen, setIsTatkaalCheckerOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const [calendlyContext, setCalendlyContext] = useState<CalendlyContext | undefined>(undefined);
  const [showFloatingActions, setShowFloatingActions] = useState(false);
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);

  const openCalendly = (context?: CalendlyContext) => {
    setCalendlyContext(context);
    setIsCalendlyOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingActions(window.scrollY > 340);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openWizardWithService = (serviceName?: string) => {
    if (serviceName) setWizardInitialService(serviceName);
    setIsWizardOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col relative guilloche-pattern selection:bg-black selection:text-white overflow-x-clip w-full max-w-full pb-20 sm:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0F172A] focus:text-white focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      {/* 1. Header & Navigation */}
      <Navbar
        onOpenWizard={openWizardWithService}
        onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
        onOpenCalendly={openCalendly}
      />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* 2. Pan-India Mobile-First Hero & Interactive Intake */}
        <HeroSection
          onOpenWizard={openWizardWithService}
          onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
          onOpenAI={() => setIsAIOpen(true)}
        />

        {/* 2.5 Official Social Media Handles */}
        <SocialMediaBar />

        {/* 3. Expandable 4x3 Quick Service Cards Grid */}
        <HomepageQuickCardsGrid onSelectService={openWizardWithService} />

        {/* 4. Understanding Official Passport Types (Regular Blue, Official White, Diplomatic Maroon) */}
        <PassportTypesSection />

        {/* 4. Pan-India Online Coverage, Reviews & Walk-In HQ */}
        <TestimonialsAndTrust />

        {/* 5. Dedicated Homepage FAQs Link */}
        <CheckOutFaqsLink href="/faqs" contextLabel="Indian Passport Services" />
      </main>

      {/* 7. Footer & Legal Disclaimers */}
      <Footer
        onOpenWizard={openWizardWithService}
        onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
        onOpenCalendly={openCalendly}
      />

      {/* 8. Non-Obscuring Floating Triggers: Visible across all viewports once scrolled past Hero */}
      <div
        className={`fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-40 transition-all duration-200 ${
          showFloatingActions
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <button
          type="button"
          onClick={() => setIsAIOpen(true)}
          aria-label="Ask Passport Exp. AI"
          className="group relative flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-[#0F172A] hover:bg-[#1E293B] active:scale-95 text-white font-bold shadow-xl border border-[#334155] transition-all text-xs cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-white" />
          <span className="hidden sm:inline">Ask Passport Exp. AI</span>
        </button>
      </div>

      <div
        className={`fixed bottom-4 sm:bottom-6 left-3 sm:left-6 z-40 transition-all duration-200 ${
          showFloatingActions
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <a
          href="https://wa.me/917082942901?text=Hello%2C%20I%20need%20guidance%20with%20my%20passport%20application."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xs shadow-xl transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp Help</span>
        </a>
      </div>

      {/* Modals & Welcome Sequence */}
      <LoadingScreen onComplete={() => setShowWelcomePopup(true)} />
      <WelcomeServicesPopup
        isOpen={showWelcomePopup}
        onClose={() => setShowWelcomePopup(false)}
      />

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
          openWizardWithService("Tatkaal Fast-Track Passport");
        }}
      />

      <AeroPassAI
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        onOpenWizard={openWizardWithService}
      />

      <CalendlyBookingModal
        isOpen={isCalendlyOpen}
        onClose={() => setIsCalendlyOpen(false)}
        context={calendlyContext}
      />
    </div>
  );
}

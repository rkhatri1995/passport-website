"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PortalWelcomeBand from "@/components/PortalWelcomeBand";
import SocialMediaBar from "@/components/SocialMediaBar";
import HomepageQuickCardsGrid from "@/components/HomepageQuickCardsGrid";
import PassportTypesSection from "@/components/PassportTypesSection";
import TestimonialsAndTrust from "@/components/TestimonialsAndTrust";
import PortalReveal from "@/components/PortalReveal";
import LoadingScreen from "@/components/LoadingScreen";
import WelcomeServicesPopup from "@/components/WelcomeServicesPopup";
import Footer from "@/components/Footer";

import ApplicationWizard from "@/components/ApplicationWizard";
import TatkaalCheckerModal from "@/components/TatkaalCheckerModal";
import AeroPassAI from "@/components/AeroPassAI";

import { Sparkles } from "lucide-react";

export default function HomeClient() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardInitialService, setWizardInitialService] = useState("Fresh Passport");
  const [isTatkaalCheckerOpen, setIsTatkaalCheckerOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [showFloatingActions, setShowFloatingActions] = useState(false);
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);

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
    <div className="home-uidai min-h-screen bg-[#FFFFFF] text-[#333333] flex flex-col relative guilloche-pattern selection:bg-[#0B3A75] selection:text-white w-full max-w-full pb-24">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0B3A75] focus:text-white focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      {/* 1. Header & Navigation */}
      <Navbar
        onOpenWizard={openWizardWithService}
        onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
      />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* 2. Pan-India Mobile-First Hero & Interactive Intake */}
        <HeroSection
          onOpenWizard={openWizardWithService}
          onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
          onOpenAI={() => setIsAIOpen(true)}
        />

        {/* 2.2 Centered Portal Welcome, Search & 5 Quick Action Tiles */}
        <PortalWelcomeBand onOpenWizard={openWizardWithService} />

        {/* 2.5 Official Social Media Handles */}
        <PortalReveal>
          <SocialMediaBar />
        </PortalReveal>

        {/* 3. Expandable 4x3 Quick Service Cards Grid */}
        <HomepageQuickCardsGrid onSelectService={openWizardWithService} />

        {/* 4. Understanding Official Passport Types (Regular Blue, Official White, Diplomatic Maroon) */}
        <PassportTypesSection />

        {/* 4. Pan-India Online Coverage, Reviews & Walk-In HQ */}
        <TestimonialsAndTrust />
      </main>

      {/* 7. Footer & Legal Disclaimers */}
      <Footer
        onOpenWizard={openWizardWithService}
        onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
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
          className="group relative flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-[#0B3A75] hover:bg-[#082B57] active:scale-95 text-white font-bold shadow-xl border border-[#082B57] transition-all text-xs cursor-pointer"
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
          className="flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] active:scale-95 text-white font-bold text-xs shadow-xl transition-all"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white shrink-0" aria-hidden="true">
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.328-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.312.609-.391.813-.391.203 0 .406 0 .594.016.188.016.453-.078.703.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.391-.422.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.703.797 2 .953.297.156.484.219.563.344.078.125.078.734-.172 1.438Z" />
          </svg>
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
    </div>
  );
}

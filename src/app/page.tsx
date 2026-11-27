"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesGrid from "@/components/ServicesGrid";
import PassportTypesSection from "@/components/PassportTypesSection";
import TestimonialsAndTrust from "@/components/TestimonialsAndTrust";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

import ApplicationWizard from "@/components/ApplicationWizard";
import TatkaalCheckerModal from "@/components/TatkaalCheckerModal";
import ClientPortalModal from "@/components/ClientPortalModal";
import AeroPassAI from "@/components/AeroPassAI";
import LoadingScreen from "@/components/LoadingScreen";
import { UserSession } from "@/types/auth";
import { getHomepageJsonLd } from "@/lib/jsonLd";

import { Sparkles, MessageCircle } from "lucide-react";

export default function Home() {
  const homepageJsonLd = getHomepageJsonLd();
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardInitialService, setWizardInitialService] = useState("Fresh Passport");
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [isTatkaalCheckerOpen, setIsTatkaalCheckerOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);

  // Restore authenticated session from localStorage if present
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tpe_user_session");
      if (saved) {
        setCurrentUser(JSON.parse(saved));
      }
    } catch {}
  }, []);

  const handleLogin = (user: UserSession) => {
    setCurrentUser(user);
    try {
      localStorage.setItem("tpe_user_session", JSON.stringify(user));
    } catch {}
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem("tpe_user_session");
    } catch {}
  };

  const openWizardWithService = (serviceName?: string) => {
    if (serviceName) setWizardInitialService(serviceName);
    setIsWizardOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-black flex flex-col relative guilloche-pattern selection:bg-black selection:text-white overflow-x-hidden w-full max-w-full">
      {/* 0. Global Homepage JSON-LD Structured Data (Server-Rendered Initial HTML) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
      />

      {/* 0. Cinematic Welcome Loading Screen (User's Exact Keyframed Animation) */}
      {showLoadingScreen && (
        <LoadingScreen onComplete={() => setShowLoadingScreen(false)} />
      )}

      {/* 1. Header & Utility Strip */}
      <Navbar
        onOpenPortal={() => setIsPortalOpen(true)}
        onOpenWizard={openWizardWithService}
        onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* 2. Hero Section with 3D Passport & Split-Flap Board */}
      <HeroSection
        onOpenWizard={openWizardWithService}
        onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
      />

      {/* 3. Definitive Services Catalog */}
      <ServicesGrid
        onSelectService={openWizardWithService}
        onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
      />

      {/* 4. Understanding Official Passport Types (Regular Blue, Official White, Diplomatic Maroon) */}
      <PassportTypesSection />

      {/* 5. Trust, Reviews & Sonipat POPSK Landmark Details */}
      <TestimonialsAndTrust />

      {/* 6. Frequently Asked Questions with Slide Animation (9 Document Topics) */}
      <FaqSection onOpenWizard={openWizardWithService} />

      {/* 7. Footer & Legal Disclaimers */}
      <Footer
        onOpenPortal={() => setIsPortalOpen(true)}
        onOpenWizard={openWizardWithService}
        onOpenTatkaalChecker={() => setIsTatkaalCheckerOpen(true)}
        onOpenAI={() => setIsAIOpen(true)}
      />

      {/* 7. Floating Quick Triggers: Passport Exp. AI & WhatsApp */}
      {/* Floating AI Button (Bottom Right) - Black Background = White Text */}
      <div className="fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-40">
        <button
          onClick={() => setIsAIOpen(true)}
          className="group relative flex items-center justify-center gap-2.5 min-h-[44px] min-w-[44px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-black hover:bg-neutral-800 active:scale-95 text-white font-bold shadow-2xl border border-black hover:scale-105 transition-all text-xs"
        >
          <div className="relative">
            <Sparkles className="w-4 h-4 text-white animate-spin-slow" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
          <span className="hidden sm:inline">Ask Passport Exp. AI</span>
        </button>
      </div>

      {/* Floating WhatsApp Quick Consultation (Bottom Left) */}
      <div className="fixed bottom-4 sm:bottom-6 left-3 sm:left-6 z-40">
        <a
          href="https://wa.me/917082942901?text=Hello%2C%20I%20need%20urgent%20guidance%20with%20my%20passport%20application."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs shadow-2xl shadow-emerald-950 transition-all hover:scale-105"
          title="Chat directly on WhatsApp"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp Help</span>
        </a>
      </div>

      {/* Modals & Dialogs */}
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

      <ClientPortalModal
        isOpen={isPortalOpen}
        onClose={() => setIsPortalOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <AeroPassAI
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        onOpenWizard={openWizardWithService}
      />
    </main>
  );
}

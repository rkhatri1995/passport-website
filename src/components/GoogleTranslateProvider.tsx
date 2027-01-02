"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

export type SupportedLangCode =
  | "en"
  | "hi"
  | "pa"
  | "mr"
  | "gu"
  | "ta"
  | "te"
  | "bn";

export interface LanguageOption {
  code: SupportedLangCode;
  label: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "mr", label: "मराठी" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "bn", label: "বাংলা" },
];

const VALID_LANG_CODES = new Set<string>(SUPPORTED_LANGUAGES.map((l) => l.code));
const LANG_STORAGE_KEY = "tpe_gt_lang";

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: new (
          options: Record<string, unknown>,
          elementId: string
        ) => unknown;
      };
    };
    googleTranslateElementInit?: () => void;
    __tpeDomGuardInstalled?: boolean;
  }
}

function isIpOrLocalhost(hostname: string): boolean {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]" ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)
  );
}

function clearGoogTransCookies(): void {
  if (typeof document === "undefined") return;
  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT";
  document.cookie = `googtrans=; ${expired}; path=/`;
  const hostname = window.location.hostname;
  if (!isIpOrLocalhost(hostname)) {
    document.cookie = `googtrans=; ${expired}; path=/; domain=.${hostname}`;
    document.cookie = `googtrans=; ${expired}; path=/; domain=${hostname}`;
  }
}

function setGoogTransCookie(langCode: string): void {
  if (typeof document === "undefined") return;
  const value = `/en/${langCode}`;
  document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
  const hostname = window.location.hostname;
  if (!isIpOrLocalhost(hostname)) {
    document.cookie = `googtrans=${value}; path=/; domain=.${hostname}; SameSite=Lax`;
  }
}

export function getActiveLanguage(): SupportedLangCode {
  if (typeof document === "undefined") return "en";

  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-z]{2})/i);
  if (match && VALID_LANG_CODES.has(match[1].toLowerCase())) {
    return match[1].toLowerCase() as SupportedLangCode;
  }

  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY)?.toLowerCase();
    if (stored && VALID_LANG_CODES.has(stored)) {
      return stored as SupportedLangCode;
    }
  } catch {
    // ignore storage errors
  }

  return "en";
}

function applyComboLanguage(langCode: string): boolean {
  if (typeof document === "undefined") return false;
  const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (!combo) return false;
  combo.value = langCode;
  combo.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}

export function triggerGoogleTranslate(langCode: SupportedLangCode): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, langCode);
  } catch {
    // ignore storage errors
  }

  if (langCode === "en") {
    clearGoogTransCookies();
    window.location.reload();
    return;
  }

  setGoogTransCookie(langCode);

  if (!applyComboLanguage(langCode)) {
    window.location.reload();
  }
}

function installReactDomSafetyGuard(): void {
  if (typeof window === "undefined" || window.__tpeDomGuardInstalled) return;
  window.__tpeDomGuardInstalled = true;

  const origRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child && child.parentNode !== this) {
      return child;
    }
    return origRemoveChild.call(this, child) as T;
  };

  const origInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    newNode: T,
    referenceNode: Node | null
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return this.appendChild(newNode) as T;
    }
    return origInsertBefore.call(this, newNode, referenceNode) as T;
  };
}

export default function GoogleTranslateProvider() {
  const pathname = usePathname();

  useEffect(() => {
    installReactDomSafetyGuard();

    const initTranslate = () => {
      const container = document.getElementById("google_translate_element");
      if (!container || container.childElementCount > 0) return;
      const TranslateElement = window.google?.translate?.TranslateElement;
      if (!TranslateElement) return;
      new TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,hi,pa,mr,gu,ta,te,bn",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    window.googleTranslateElementInit = initTranslate;

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-google-translate="true"]'
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.defer = true;
      script.setAttribute("data-google-translate", "true");
      document.body.appendChild(script);
    } else if (window.google?.translate?.TranslateElement) {
      initTranslate();
    }
  }, []);

  // Re-trigger translation after client-side Next.js route changes when non-English is active
  useEffect(() => {
    const active = getActiveLanguage();
    if (active === "en") return;
    setGoogTransCookie(active);
    const timer = window.setTimeout(() => {
      applyComboLanguage(active);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      id="google_translate_element"
      className="hidden"
      aria-hidden="true"
    />
  );
}

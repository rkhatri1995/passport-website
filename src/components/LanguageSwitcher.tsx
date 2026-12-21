"use client";

import { useEffect, useState } from "react";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ur", label: "اردو" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "mr", label: "मराठी" },
  { code: "bn", label: "বাংলা" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "ml", label: "മലയാളം" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "de", label: "Deutsch" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "ar", label: "العربية" },
  { code: "it", label: "Italiano" },
  { code: "pt", label: "Português" },
  { code: "nl", label: "Nederlands" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "zh-CN", label: "中文" },
] as const;

type LanguageCode = (typeof LANGUAGES)[number]["code"];

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: Record<string, unknown>,
          elementId: string
        ) => unknown;
      };
    };
  }
}

function readCurrentLanguage(): LanguageCode {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([A-Za-z-]+)/);
  const code = match?.[1];
  return LANGUAGES.some((language) => language.code === code)
    ? (code as LanguageCode)
    : "en";
}

export default function LanguageSwitcher() {
  const [language, setLanguage] = useState<LanguageCode>("en");

  useEffect(() => {
    setLanguage(readCurrentLanguage());

    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: LANGUAGES.map((item) => item.code).join(","),
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
    };

    if (!document.querySelector('script[src*="translate_a/element.js"]')) {
      const script = document.createElement("script");
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const changeLanguage = (nextLanguage: LanguageCode) => {
    setLanguage(nextLanguage);
    const host = window.location.hostname;
    const domains = [host, `.${host}`];

    if (nextLanguage === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      domains.forEach((domain) => {
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`;
      });
    } else {
      document.cookie = `googtrans=/en/${nextLanguage}; path=/; max-age=31536000`;
      domains.forEach((domain) => {
        document.cookie = `googtrans=/en/${nextLanguage}; path=/; max-age=31536000; domain=${domain}`;
      });
    }

    window.location.reload();
  };

  return (
    <div className="notranslate fixed right-3 top-3 z-[70] sm:right-4 sm:top-4">
      <label className="sr-only" htmlFor="site-language">
        Language / भाषा
      </label>
      <select
        id="site-language"
        aria-label="Language / भाषा"
        value={language}
        onChange={(event) => changeLanguage(event.target.value as LanguageCode)}
        className="max-w-[9.5rem] cursor-pointer rounded-full border border-white/25 bg-[#0B1B33]/95 px-3 py-2 text-sm font-bold text-white shadow-lg outline-none backdrop-blur focus:border-amber-300"
      >
        {LANGUAGES.map((item) => (
          <option key={item.code} value={item.code} className="text-slate-900">
            🌐 {item.label}
          </option>
        ))}
      </select>
      <div id="google_translate_element" className="hidden" aria-hidden="true" />
    </div>
  );
}

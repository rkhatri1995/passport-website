"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

const FOOTER_SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/passportsexperts/",
    ariaLabel: "Follow The Passports Experts on Instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/THEPASSPORTSEXPERTS",
    ariaLabel: "Follow The Passports Experts on Facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24H12.82v-9.294H9.692V11.08h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.626h-3.12V24h6.116C23.407 24 24 23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@thepassportsexpert",
    ariaLabel: "Follow The Passports Experts on YouTube",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a2.999 2.999 0 0 0-2.112-2.122C19.522 3.56 12 3.56 12 3.56s-7.522 0-9.386.504A2.999 2.999 0 0 0 .502 6.186C0 8.06 0 12 0 12s0 3.94.502 5.814a2.999 2.999 0 0 0 2.112 2.122C4.478 20.44 12 20.44 12 20.44s7.522 0 9.386-.504a2.999 2.999 0 0 0 2.112-2.122C24 15.94 24 12 24 12s0-3.94-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/thepassportsexp",
    ariaLabel: "Follow The Passports Experts on X",
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/the-passports-experts-private-consultancy-720069240",
    ariaLabel: "Connect with The Passports Experts on LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
      </svg>
    ),
  },
  {
    name: "Google Business Profile",
    href: "https://g.page/r/CfO5OIF3h4c2EAE/review",
    ariaLabel: "View The Passports Experts on Google Business Profile",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
      </svg>
    ),
  },
];

/**
 * Compact "Follow Us" social media icon strip for site footers.
 */
export function FooterSocialLinks() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#94A3B8] mr-1">
        Follow Us
      </span>
      {FOOTER_SOCIAL_LINKS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          title={item.name}
          aria-label={item.ariaLabel}
          className="w-9 h-9 rounded-[10px] bg-[#0F213E] border border-[rgba(255,255,255,0.12)] text-[#CBD5E1] hover:border-[#F3D078] hover:text-[#F3D078] flex items-center justify-center transition-colors duration-200 shrink-0"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}

/**
 * Inline footer "Back to Top" button that smoothly scrolls to top without colliding with floating corner widgets.
 */
export function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#0F213E] border border-[rgba(212,175,55,0.32)] hover:border-[#F3D078] text-[#F3D078] font-bold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
    >
      <span>Back to Top</span>
      <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
    </button>
  );
}

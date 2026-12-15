"use client";

import React from "react";

interface SocialLinkItem {
  name: string;
  href: string;
  ariaLabel: string;
  bgStyle?: React.CSSProperties;
  bgClass?: string;
  icon: React.ReactNode;
}

const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@thepassportsexpert",
    ariaLabel: "Follow The Passports Experts on YouTube",
    bgClass: "bg-[#FF0000] text-white",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a2.999 2.999 0 0 0-2.112-2.122C19.522 3.56 12 3.56 12 3.56s-7.522 0-9.386.504A2.999 2.999 0 0 0 .502 6.186C0 8.06 0 12 0 12s0 3.94.502 5.814a2.999 2.999 0 0 0 2.112 2.122C4.478 20.44 12 20.44 12 20.44s7.522 0 9.386-.504a2.999 2.999 0 0 0 2.112-2.122C24 15.94 24 12 24 12s0-3.94-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/passportsexperts/",
    ariaLabel: "Follow The Passports Experts on Instagram",
    bgStyle: {
      background:
        "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
    },
    bgClass: "text-white",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/THEPASSPORTSEXPERTS",
    ariaLabel: "Follow The Passports Experts on Facebook",
    bgClass: "bg-[#1877F2] text-white",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24H12.82v-9.294H9.692V11.08h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.626h-3.12V24h6.116C23.407 24 24 23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0Z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/thepassportsexp",
    ariaLabel: "Follow The Passports Experts on X",
    bgStyle: {
      backgroundColor: "#000000",
      border: "1px solid rgba(255, 255, 255, 0.25)",
    },
    bgClass: "text-white",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/the-passports-experts-private-consultancy-720069240",
    ariaLabel: "Connect with The Passports Experts on LinkedIn",
    bgClass: "bg-[#0A66C2] text-white",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
      </svg>
    ),
  },
];

export default function SocialMediaBar() {
  return (
    <section
      aria-label="Official Social Media Channels"
      className="w-full border-b border-[rgba(212,175,55,0.22)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-xs sm:text-sm font-extrabold text-[#F8FAFC] leading-snug">
          Follow Us to stay updated with every Service and new updates
        </p>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5 sm:gap-3 shrink-0">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.ariaLabel}
              title={item.name}
              data-social-brand="true"
              style={item.bgStyle}
              className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:brightness-110 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D061] focus-visible:ring-offset-2 ${
                item.bgClass || ""
              }`}
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

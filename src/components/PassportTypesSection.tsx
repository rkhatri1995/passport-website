"use client";

import React, { useEffect, useRef, useState } from "react";
import PortalReveal from "@/components/PortalReveal";
import {
  MessageCircle,
  HelpCircle,
  UserCheck,
  CheckCircle2,
  ShieldCheck,
  Award,
} from "lucide-react";

interface PassportTypeItem {
  id: "regular" | "official" | "diplomatic";
  typeCode: string;
  badgeBg: string;
  badgeText: string;
  title: string;
  titleColor: string;
  leadDesc: string;
  imageSrc: string;
  imageAlt: string;
  imageOnRight?: boolean;
  what: string;
  who: string;
  why: string;
  speciality: string;
  whatsappText: string;
}

const PASSPORT_TYPES: PassportTypeItem[] = [
  {
    id: "regular",
    typeCode: "TYPE P (PERSONAL)",
    badgeBg: "bg-[#F5F6F8] border border-[#E2E8F0]",
    badgeText: "text-[#0B3A75]",
    title: "Regular Passport (Blue Cover)",
    titleColor: "text-[#0B3A75]",
    leadDesc:
      "This is the standard passport issued to all regular citizens of India for personal international travel. It's used for vacations, education, tourism, and private business trips. This is the most common passport we service.",
    imageSrc: "/assets/ordinary-demo.png",
    imageAlt: "Republic of India Regular Passport Navy Blue Cover",
    imageOnRight: false,
    what: "Standard 36 or 60-page machine-readable biometric booklet issued under the Passports Act, 1967, featuring deep navy blue cardstock with gold embossing.",
    who: "All regular Indian citizens traveling abroad for personal, non-official reasons—including students, tourists, private employees, businessmen, and minors.",
    why: "Universally accepted worldwide across all international borders, consulates, and embassies with standard 10-year validity (5 years for minors).",
    speciality:
      "Available in Normal (10-20 days) and Tatkaal fast-track (1-3 days dispatch); options for 36-page or 60-page jumbo booklet; Non-ECR eligible.",
    whatsappText:
      "Hello The Passports Experts Team, I need assistance regarding Regular Passport (Blue Cover).",
  },
  {
    id: "official",
    typeCode: "TYPE S (SERVICE)",
    badgeBg: "bg-[#F5F6F8] border border-[#E2E8F0]",
    badgeText: "text-[#333333]",
    title: "Official Passport (White Cover)",
    titleColor: "text-[#0B3A75]",
    leadDesc:
      "Issued to individuals representing the Indian government on official government business. This is not a personal travel document and is used by officials who do not qualify for a Diplomatic Passport.",
    imageSrc: "/assets/official-demo.png",
    imageAlt: "Republic of India Official Passport White Cover",
    imageOnRight: true,
    what: "Type S (Service) official government travel document with a distinctive white cover, issued specifically for sovereign state duty abroad.",
    who: "Government officers, civil servants, authorized delegates, autonomous body executives, and armed forces personnel traveling strictly on official duty.",
    why: "Grants official state recognition during overseas transit, expediting official visa issuances and ensuring priority administrative support.",
    speciality:
      "Strictly non-personal; requires line-ministry political clearance, official Identity Certificate, and approval from the CPV Division, MEA.",
    whatsappText:
      "Hello The Passports Experts Team, I have an inquiry regarding Official Passport (White Cover).",
  },
  {
    id: "diplomatic",
    typeCode: "TYPE D (DIPLOMATIC)",
    badgeBg: "bg-[#E0282E]/10 border border-[#E0282E]/25",
    badgeText: "text-[#E0282E]",
    title: "Diplomatic Passport (Maroon Cover)",
    titleColor: "text-[#0B3A75]",
    leadDesc:
      "Issued to high-ranking government officials, such as Indian diplomats, consular officers, and top-level state representatives. This passport grants special privileges and immunities in foreign countries.",
    imageSrc: "/assets/diplomatic-demo.png",
    imageAlt: "Republic of India Diplomatic Passport Maroon Cover",
    imageOnRight: false,
    what: "Type D diplomatic passport with deep maroon cover, representing the highest sovereign diplomatic credentials of the Republic of India.",
    who: "Indian Foreign Service (IFS) officers, Union Cabinet Ministers, Members of Parliament, Supreme Court & High Court judges, and statutory dignitaries.",
    why: "Bestows diplomatic immunity under the Vienna Convention on Diplomatic Relations, priority VIP processing, and visa-free access to select nations.",
    speciality:
      "Directly issued by the CPV Division at Patiala House, New Delhi; strictly prohibited for unauthorized personal or commercial travel.",
    whatsappText:
      "Hello The Passports Experts Team, I have an inquiry regarding Diplomatic Passport (Maroon Cover).",
  },
];

export default function PassportTypesSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeDots, setActiveDots] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyReducedMotion = () => {
      if (fillRef.current) {
        fillRef.current.style.transform = "scaleY(1)";
      }
      setActiveDots([true, true, true]);
    };

    if (motionQuery.matches) {
      applyReducedMotion();
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const stackEl = stackRef.current;
      const fillEl = fillRef.current;
      if (!stackEl || !fillEl) return;

      const stackRect = stackEl.getBoundingClientRect();
      const totalHeight = Math.max(stackRect.height, 1);
      // Anchor progress smoothly around upper-middle reading line of the viewport
      const triggerY = window.innerHeight * 0.65;
      const rawProgress = (triggerY - stackRect.top) / totalHeight;
      const progress = Math.min(1, Math.max(0, rawProgress));

      fillEl.style.transform = `scaleY(${progress.toFixed(4)})`;

      const nextDots = PASSPORT_TYPES.map((_, i) => {
        const cardEl = cardRefs.current[i];
        if (!cardEl) return false;
        const cardTopInStack = cardEl.offsetTop;
        // Dot sits 24px below the top of each card inside the track (top-4 = 16px track offset)
        const dotRatio = Math.max(0, (cardTopInStack + 8) / totalHeight);
        return progress >= dotRatio;
      });

      setActiveDots((prev) =>
        prev.every((v, i) => v === nextDots[i]) ? prev : nextDots
      );
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        applyReducedMotion();
      } else {
        scheduleUpdate();
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <section
      id="passport-types"
      className="pt-8 md:pt-10 pb-10 px-4 sm:px-8 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <PortalReveal>
        <div className="text-center max-w-3xl mx-auto mb-6 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F6F8] text-[#0B3A75] border border-[#E2E8F0] text-[11px] font-mono font-bold shadow-xs">
            <Award className="w-3.5 h-3.5 text-[#0B3A75]" />
            <span>OFFICIAL MEA PASSPORT CLASSIFICATIONS</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-[#0B3A75] tracking-tight leading-tight">
            Understanding Official Passport Types
          </h2>

          <p className="text-sm text-[#555555] leading-snug font-sans max-w-2xl mx-auto">
            The Government of India issues three primary types of passports, each identified by its cover color and official purpose.
          </p>

          {/* Compact Highlight Badge */}
          <div className="flex justify-center">
            <div className="highlight-banner !px-4 !py-1.5 !text-xs md:!text-sm !rounded-full mt-2">
              More than 93 applications done in the last week!
            </div>
          </div>
        </div>
      </PortalReveal>

      {/* Passport Type Cards List + Scroll-Linked Vertical Track */}
      <div
        ref={stackRef}
        className="relative md:pl-10 space-y-5 md:space-y-6"
      >
        {/* Vertical Scroll Progress Track (Desktop md+) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-[15px] top-4 bottom-4 w-[3px] rounded-full bg-[#E2E8F0] overflow-hidden"
        >
          <div
            ref={fillRef}
            style={{ transform: "scaleY(0)", transformOrigin: "top" }}
            className="w-full h-full bg-[#0B3A75] rounded-full will-change-transform motion-reduce:!transform-none"
          />
        </div>

        {PASSPORT_TYPES.map((item, idx) => {
          const isDotActive = activeDots[idx];
          const infoBlocks = [
            { label: "What It Is", text: item.what, Icon: HelpCircle },
            { label: "Who Should Apply", text: item.who, Icon: UserCheck },
            { label: "Why Choose", text: item.why, Icon: CheckCircle2 },
            { label: "Speciality", text: item.speciality, Icon: ShieldCheck },
          ];

          return (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="relative"
            >
              {/* Timeline Dot Marker aligned with each card */}
              <span
                aria-hidden="true"
                className={`hidden md:block absolute top-6 -left-[23.5px] -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 z-10 transition-colors duration-200 motion-reduce:transition-none ${
                  isDotActive
                    ? "bg-[#0B3A75] border-[#0B3A75] ring-4 ring-[#0B3A75]/15"
                    : "bg-[#FFFFFF] border-[#E2E8F0]"
                }`}
              />

              <PortalReveal delayMs={idx * 45}>
                <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Visual Passport Image Column */}
                    <div
                      className={`lg:col-span-4 flex justify-center items-center ${
                        item.imageOnRight ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="relative group w-40 md:w-48 mx-auto">
                        <div className="absolute -inset-1.5 bg-[#F5F6F8] rounded-2xl filter blur-sm pointer-events-none" />
                        <img
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          className="relative rounded-xl shadow-md border border-[#E2E8F0] object-cover w-full h-auto transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                        />
                      </div>
                    </div>

                    {/* Details Column */}
                    <div
                      className={`lg:col-span-8 flex flex-col justify-between ${
                        item.imageOnRight ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div>
                        {/* Badge */}
                        <div className="mb-2">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider ${item.badgeBg} ${item.badgeText}`}
                          >
                            {item.typeCode}
                          </span>
                        </div>

                        {/* Title */}
                        <h3
                          className={`text-lg sm:text-xl font-black ${item.titleColor} tracking-tight`}
                        >
                          {item.title}
                        </h3>

                        {/* Lead Description */}
                        <p className="text-xs sm:text-sm text-[#555555] mt-2 leading-relaxed font-sans">
                          {item.leadDesc}
                        </p>

                        {/* 2x2 Information Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-[#E2E8F0]">
                          {infoBlocks.map(({ label, text, Icon }) => (
                            <div
                              key={label}
                              className="p-3.5 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0]"
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <Icon className="w-4 h-4 text-[#0B3A75] shrink-0" />
                                <span className="text-[11px] font-mono font-bold text-[#0B3A75] uppercase tracking-wider">
                                  {label}
                                </span>
                              </div>
                              <p className="text-[13px] text-[#333333] leading-relaxed font-sans">
                                {text}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Action Bar with WhatsApp Live Chat */}
                      <div className="mt-4 pt-2 flex justify-end items-center">
                        <a
                          href={`https://wa.me/917082942901?text=${encodeURIComponent(
                            item.whatsappText
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs shadow-sm hover:shadow-md transition-all hover:scale-105 cursor-pointer"
                        >
                          <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                          <span>Live Chat (WhatsApp)</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </PortalReveal>
            </div>
          );
        })}
      </div>
    </section>
  );
}

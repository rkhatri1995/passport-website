"use client";

import React from "react";
import { 
  MessageCircle, 
  HelpCircle, 
  UserCheck, 
  CheckCircle2, 
  ShieldCheck,
  Award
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
    badgeBg: "bg-blue-100",
    badgeText: "text-blue-900",
    title: "Regular Passport (Blue Cover)",
    titleColor: "text-blue-900",
    leadDesc:
      "This is the standard passport issued to all regular citizens of India for personal international travel. It's used for vacations, education, tourism, and private business trips. This is the most common passport we service.",
    imageSrc: "/assets/ordinary-demo.png",
    imageAlt: "Republic of India Regular Passport Navy Blue Cover",
    imageOnRight: false,
    what: "Standard 36 or 60-page machine-readable biometric booklet issued under the Passports Act, 1967, featuring deep navy blue cardstock with gold embossing.",
    who: "All regular Indian citizens traveling abroad for personal, non-official reasons—including students, tourists, private employees, businessmen, and minors.",
    why: "Universally accepted worldwide across all international borders, consulates, and embassies with standard 10-year validity (5 years for minors).",
    speciality: "Available in Normal (10-20 days) and Tatkaal fast-track (1-3 days dispatch); options for 36-page or 60-page jumbo booklet; Non-ECR eligible.",
    whatsappText: "Hello The Passports Experts Team, I need assistance regarding Regular Passport (Blue Cover).",
  },
  {
    id: "official",
    typeCode: "TYPE S (SERVICE)",
    badgeBg: "bg-neutral-200",
    badgeText: "text-neutral-900",
    title: "Official Passport (White Cover)",
    titleColor: "text-black",
    leadDesc:
      "Issued to individuals representing the Indian government on official government business. This is not a personal travel document and is used by officials who do not qualify for a Diplomatic Passport.",
    imageSrc: "/assets/official-demo.png",
    imageAlt: "Republic of India Official Passport White Cover",
    imageOnRight: true,
    what: "Type S (Service) official government travel document with a distinctive white cover, issued specifically for sovereign state duty abroad.",
    who: "Government officers, civil servants, authorized delegates, autonomous body executives, and armed forces personnel traveling strictly on official duty.",
    why: "Grants official state recognition during overseas transit, expediting official visa issuances and ensuring priority administrative support.",
    speciality: "Strictly non-personal; requires line-ministry political clearance, official Identity Certificate, and approval from the CPV Division, MEA.",
    whatsappText: "Hello The Passports Experts Team, I have an inquiry regarding Official Passport (White Cover).",
  },
  {
    id: "diplomatic",
    typeCode: "TYPE D (DIPLOMATIC)",
    badgeBg: "bg-red-100",
    badgeText: "text-red-950",
    title: "Diplomatic Passport (Maroon Cover)",
    titleColor: "text-[#7B1113]",
    leadDesc:
      "Issued to high-ranking government officials, such as Indian diplomats, consular officers, and top-level state representatives. This passport grants special privileges and immunities in foreign countries.",
    imageSrc: "/assets/diplomatic-demo.png",
    imageAlt: "Republic of India Diplomatic Passport Maroon Cover",
    imageOnRight: false,
    what: "Type D diplomatic passport with deep maroon cover, representing the highest sovereign diplomatic credentials of the Republic of India.",
    who: "Indian Foreign Service (IFS) officers, Union Cabinet Ministers, Members of Parliament, Supreme Court & High Court judges, and statutory dignitaries.",
    why: "Bestows diplomatic immunity under the Vienna Convention on Diplomatic Relations, priority VIP processing, and visa-free access to select nations.",
    speciality: "Directly issued by the CPV Division at Patiala House, New Delhi; strictly prohibited for unauthorized personal or commercial travel.",
    whatsappText: "Hello The Passports Experts Team, I have an inquiry regarding Diplomatic Passport (Maroon Cover).",
  },
];

export default function PassportTypesSection() {
  return (
    <section id="passport-types" className="py-8 sm:py-12 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-black border border-neutral-300 text-xs font-mono font-bold mb-4 shadow-sm">
          <Award className="w-3.5 h-3.5 text-black" />
          <span>OFFICIAL MEA PASSPORT CLASSIFICATIONS</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-black text-black tracking-tight leading-tight">
          Understanding Official Passport Types
        </h2>

        <p className="text-xs sm:text-sm text-neutral-600 mt-4 leading-relaxed font-sans max-w-2xl mx-auto">
          The Government of India issues three primary types of passports, each identified by its cover color and official purpose.
        </p>

        {/* Highlight Banner (Green Highlighted Spot) */}
        <div className="mt-6 flex justify-center">
          <div className="highlight-banner">
            More than 93 applications done in the last week!
          </div>
        </div>
      </div>

      {/* Passport Type Cards List */}
      <div className="space-y-6 sm:space-y-8">
        {PASSPORT_TYPES.map((item) => {
          return (
            <div
              key={item.id}
              className="rounded-3xl bg-white border border-neutral-200 p-6 sm:p-10 shadow-lg hover:shadow-xl transition-all overflow-hidden"
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  item.imageOnRight ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Visual Passport Image Column */}
                <div
                  className={`lg:col-span-4 flex justify-center items-center ${
                    item.imageOnRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative group max-w-[240px] sm:max-w-[270px]">
                    <div className="absolute -inset-2 bg-neutral-200/50 rounded-2xl filter blur-sm pointer-events-none" />
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="relative rounded-2xl shadow-2xl border border-neutral-200 object-cover w-full h-auto transition-transform duration-300 group-hover:scale-105"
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
                    <div className="mb-3">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider ${item.badgeBg} ${item.badgeText}`}
                      >
                        {item.typeCode}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className={`text-xl sm:text-2xl font-black ${item.titleColor} tracking-tight`}>
                      {item.title}
                    </h3>

                    {/* Lead Description */}
                    <p className="text-xs sm:text-sm text-neutral-600 mt-2.5 leading-relaxed font-sans">
                      {item.leadDesc}
                    </p>

                    {/* 2x2 Information Grid: What / Who Should Apply / Why Choose / Speciality */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-neutral-100">
                      {/* 1. What It Is */}
                      <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-neutral-200/80">
                        <div className="flex items-center gap-2 mb-1.5">
                          <HelpCircle className="w-4 h-4 text-black shrink-0" />
                          <span className="text-[11px] font-mono font-bold text-black uppercase tracking-wider">
                            What It Is
                          </span>
                        </div>
                        <p className="text-xs text-neutral-700 leading-relaxed font-sans">
                          {item.what}
                        </p>
                      </div>

                      {/* 2. Who Should Apply */}
                      <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-neutral-200/80">
                        <div className="flex items-center gap-2 mb-1.5">
                          <UserCheck className="w-4 h-4 text-black shrink-0" />
                          <span className="text-[11px] font-mono font-bold text-black uppercase tracking-wider">
                            Who Should Apply
                          </span>
                        </div>
                        <p className="text-xs text-neutral-700 leading-relaxed font-sans">
                          {item.who}
                        </p>
                      </div>

                      {/* 3. Why Choose */}
                      <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-neutral-200/80">
                        <div className="flex items-center gap-2 mb-1.5">
                          <CheckCircle2 className="w-4 h-4 text-black shrink-0" />
                          <span className="text-[11px] font-mono font-bold text-black uppercase tracking-wider">
                            Why Choose
                          </span>
                        </div>
                        <p className="text-xs text-neutral-700 leading-relaxed font-sans">
                          {item.why}
                        </p>
                      </div>

                      {/* 4. Speciality */}
                      <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-neutral-200/80">
                        <div className="flex items-center gap-2 mb-1.5">
                          <ShieldCheck className="w-4 h-4 text-black shrink-0" />
                          <span className="text-[11px] font-mono font-bold text-black uppercase tracking-wider">
                            Speciality
                          </span>
                        </div>
                        <p className="text-xs text-neutral-700 leading-relaxed font-sans">
                          {item.speciality}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action Bar with WhatsApp Live Chat */}
                  <div className="mt-6 pt-4 flex justify-end items-center">
                    <a
                      href={`https://wa.me/917082942901?text=${encodeURIComponent(item.whatsappText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs shadow-md hover:shadow-lg transition-all hover:scale-105 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
                      <span>Live Chat (WhatsApp)</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

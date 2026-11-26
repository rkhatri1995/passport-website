"use client";

import React, { useState } from "react";
import { MessageCircle, CheckCircle, X, ArrowRight, ShieldCheck, RefreshCw } from "lucide-react";

export interface SubServiceItem {
  title: string;
  note: string;
}

export interface BookletCategory {
  id: string;
  indexLabel: string;
  title: string;
  authority: string;
  previewImage?: string;
  thumbSvg: React.ReactNode;
  subServices: SubServiceItem[];
}

const BOOKLET_DATA: BookletCategory[] = [
  {
    id: "pan",
    indexLabel: "01",
    title: "PAN Card Services",
    authority: "NSDL / UTIITSL",
    thumbSvg: (
      <svg viewBox="0 0 86 56" className="w-full h-full object-cover block" xmlns="http://www.w3.org/2000/svg">
        <rect width="86" height="56" fill="#d9ecfa" />
        <rect x="6" y="7" width="74" height="42" rx="4" fill="#a8d5f2" stroke="#5b9cc9" strokeWidth="1" />
        <rect x="11" y="12" width="38" height="4" rx="1" fill="#102342" />
        <rect x="11" y="20" width="28" height="3" rx="1" fill="#2e5984" />
        <rect x="11" y="27" width="34" height="2.5" rx="1" fill="#46729c" />
        <rect x="11" y="33" width="24" height="2.5" rx="1" fill="#46729c" />
        <rect x="57" y="18" width="17" height="21" rx="2" fill="#eef6fc" stroke="#5b9cc9" strokeWidth="0.8" />
      </svg>
    ),
    subServices: [
      { title: "New PAN Card", note: "Fresh Form 49A application with e-PAN & physical card dispatch" },
      { title: "Lost/Damaged PAN Card", note: "Duplicate reprint & doorstep dispatch for misplaced or worn cards" },
      { title: "PAN Card Correction", note: "Name spelling, father's name, date of birth, or photo/signature update" }
    ]
  },
  {
    id: "aadhaar",
    indexLabel: "02",
    title: "Aadhaar Card Services",
    authority: "UIDAI SEVA KENDRA",
    thumbSvg: (
      <svg viewBox="0 0 86 56" className="w-full h-full object-cover block" xmlns="http://www.w3.org/2000/svg">
        <rect width="86" height="56" fill="#eef1f5" />
        <rect x="6" y="7" width="74" height="42" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
        <rect x="6" y="7" width="74" height="6" rx="2" fill="#f97316" />
        <rect x="6" y="13" width="74" height="4" fill="#15803d" />
        <rect x="12" y="22" width="14" height="17" rx="2" fill="#dbe3ee" />
        <rect x="30" y="23" width="30" height="3" rx="1" fill="#102342" />
        <rect x="30" y="29" width="24" height="2.5" rx="1" fill="#64748b" />
        <rect x="30" y="35" width="34" height="3" rx="1" fill="#b91c1c" />
      </svg>
    ),
    subServices: [
      { title: "New Aadhaar Card", note: "Fresh resident or child Aadhaar enrollment dossier & Seva Kendra slot" },
      { title: "Aadhaar Card Address Update", note: "Online SSUP or Head-of-Family (HoF) verified Proof of Address filing" },
      { title: "Aadhaar Card Biometric Update", note: "Fingerprint, iris scan, and photograph refresh (mandatory ages 5 & 15)" },
      { title: "Aadhaar Card Data Correction (Name/DoB)", note: "Resolve Name, Gender, or Date of Birth mismatches with PAN & Passport" },
      { title: "E-Aadhaar or PVC Request", note: "Instant digital e-Aadhaar retrieval & official hologram PVC card dispatch" }
    ]
  },
  {
    id: "nri",
    indexLabel: "03",
    title: "NRI Services",
    authority: "NRI CONSULAR DESK",
    thumbSvg: (
      <svg viewBox="0 0 86 56" className="w-full h-full object-cover block" xmlns="http://www.w3.org/2000/svg">
        <rect width="86" height="56" fill="#e6eff8" />
        <rect x="6" y="7" width="74" height="42" rx="4" fill="#102342" />
        <circle cx="43" cy="24" r="9" fill="none" stroke="#e2c275" strokeWidth="1.3" />
        <line x1="34" y1="24" x2="52" y2="24" stroke="#e2c275" strokeWidth="1" />
        <ellipse cx="43" cy="24" rx="4.5" ry="9" fill="none" stroke="#e2c275" strokeWidth="1" />
        <rect x="26" y="38" width="34" height="3" rx="1.5" fill="#e2c275" />
      </svg>
    ),
    subServices: [
      { title: "NRI PAN Card Enrollment", note: "Form 49A / 49AA PAN filing for NRIs & OCI holders with overseas delivery" },
      { title: "NRI Aadhaar Card Enrollment", note: "NRI Aadhaar enrollment guidance & priority centre scheduling in India" }
    ]
  },
  {
    id: "vital",
    indexLabel: "04",
    title: "Vital Certificate Services",
    authority: "MUNICIPAL & STATE REGISTRAR",
    thumbSvg: (
      <svg viewBox="0 0 86 56" className="w-full h-full object-cover block" xmlns="http://www.w3.org/2000/svg">
        <rect width="86" height="56" fill="#f3ede0" />
        <rect x="7" y="6" width="72" height="44" rx="3" fill="#fcfaf2" stroke="#8a7b5f" strokeWidth="1.5" />
        <rect x="11" y="10" width="64" height="36" fill="none" stroke="#c8b896" strokeWidth="0.8" />
        <rect x="23" y="15" width="40" height="3" rx="1" fill="#102342" />
        <rect x="17" y="23" width="36" height="2.2" rx="1" fill="#6b6457" />
        <rect x="17" y="29" width="32" height="2.2" rx="1" fill="#6b6457" />
        <rect x="17" y="35" width="26" height="2.2" rx="1" fill="#6b6457" />
        <circle cx="62" cy="34" r="6.5" fill="#d4a743" stroke="#996f1e" strokeWidth="1" />
      </svg>
    ),
    subServices: [
      { title: "Birth Certificate Application", note: "New registration, child name addition, or delayed NABC filing" },
      { title: "Death Certificate Application", note: "Official CRS registration & certified duplicate copy retrieval" },
      { title: "Marriage Certificate", note: "Hindu & Special Marriage Act dossier, witness affidavits & slot booking" },
      { title: "Voter ID Card", note: "Form 6 new enrollment, constituency transfer & Form 8 particulars update" },
      { title: "Income, Caste, Domicile Certificate", note: "e-District Income, SC/ST/OBC/EWS Caste, and State Domicile certificates" },
      { title: "Jeevan Pramaan Patra (Life Certificate)", note: "Biometric / Face-Auth Digital Life Certificate filing for pensioners" },
      { title: "Ration Card Application", note: "Fresh family card filing, member addition/deletion & Aadhaar e-KYC seeding" },
      { title: "PCDA Pension & Disability Card Guidance", note: "PCDA (Pensions) Prayagraj, SPARSH e-PPO support & UDID disability card guidance" }
    ]
  }
];

interface GovtDocumentServicesBookletProps {
  onSelectService?: (serviceName: string) => void;
}

export default function GovtDocumentServicesBooklet({
  onSelectService
}: GovtDocumentServicesBookletProps) {
  // "#Keep it open" - Start with PAN Card Division selected, always displaying the open spread
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>("pan");

  // Application Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<{ divisionTitle: string; serviceTitle: string } | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [submissionRef, setSubmissionRef] = useState<string | null>(null);

  const activeCategory = activeCategoryId 
    ? BOOKLET_DATA.find((c) => c.id === activeCategoryId) 
    : null;

  const totalServices = BOOKLET_DATA.reduce((sum, c) => sum + c.subServices.length, 0);

  const handleOpenModal = (divisionTitle: string, serviceTitle: string) => {
    setModalService({ divisionTitle, serviceTitle });
    setSubmissionRef(null);
    setApplicantName("");
    setApplicantPhone("");
    setApplicantEmail("");
    setModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = "DOC-" + Math.floor(100000 + Math.random() * 900000);
    setSubmissionRef(ref);
  };

  return (
    <section className="w-full max-w-[960px] mx-auto my-8 sm:my-12 overflow-x-hidden" aria-label="Govt. Official Document Services Open Booklet">
      {/* Outer Deep Navy Leather Shell with Gold Accent Borders */}
      <div className="relative w-full rounded-[18px] p-2 sm:p-2.5 bg-[#0e203d] shadow-[0_32px_64px_-26px_rgba(14,32,61,0.38),0_12px_24px_-12px_rgba(14,32,61,0.22),inset_0_1px_0_rgba(235,206,134,0.24)] border border-[#1b355e]">
        {/* Decorative Inner Gold Perimeter Frame */}
        <div className="pointer-events-none absolute inset-[3px] rounded-[15px] border border-[rgba(223,192,114,0.25)]" />

        {/* Stepped Paper Block Left Edge */}
        <div 
          className="hidden sm:block pointer-events-none absolute top-3.5 bottom-3.5 left-1.5 w-[5px] rounded-l opacity-85"
          style={{
            background: "repeating-linear-gradient(90deg, #efe9da 0px, #efe9da 1.5px, #d5ccb8 1.5px, #d5ccb8 3px)"
          }}
          aria-hidden="true" 
        />

        {/* Stepped Paper Block Right Edge */}
        <div 
          className="hidden sm:block pointer-events-none absolute top-3.5 bottom-3.5 right-1.5 w-[5px] rounded-r opacity-85"
          style={{
            background: "repeating-linear-gradient(90deg, #efe9da 0px, #efe9da 1.5px, #d5ccb8 1.5px, #d5ccb8 3px)"
          }}
          aria-hidden="true" 
        />

        {/* Two-Page Open Spread */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 rounded-[11px] overflow-hidden border border-[#c9beaa] bg-[#fbf8f1]">
          {/* Center Spine Gutter Shadow (Hidden on Mobile) */}
          <div 
            className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-9 z-20"
            style={{
              background: "linear-gradient(90deg, rgba(16,35,66,0) 0%, rgba(16,35,66,0.08) 38%, rgba(10,24,46,0.18) 50%, rgba(16,35,66,0.08) 62%, rgba(16,35,66,0) 100%)"
            }}
            aria-hidden="true"
          />

          {/* Stitched Seam (Center Binding Stitches) */}
          <div className="hidden md:flex pointer-events-none absolute top-6 bottom-6 left-1/2 -translate-x-1/2 flex-col justify-between z-[21]" aria-hidden="true">
            <span className="w-px h-6 bg-[rgba(16,35,66,0.28)]" />
            <span className="w-px h-6 bg-[rgba(16,35,66,0.28)]" />
            <span className="w-px h-6 bg-[rgba(16,35,66,0.28)]" />
          </div>

          {/* ========================================================== */}
          {/* LEFT PAGE: Archival Paper Division Menu                   */}
          {/* ========================================================== */}
          <div 
            className="relative flex flex-col justify-between min-h-[580px] p-6 sm:p-8 md:pr-9 border-b md:border-b-0 md:border-r border-[#ddd4c2] bg-[#f8f4ea]"
            style={{
              backgroundImage: `
                linear-gradient(270deg, rgba(16,35,66,0.12) 0%, rgba(16,35,66,0.035) 4%, rgba(255,255,255,0) 11%, rgba(120,102,74,0.06) 100%),
                repeating-linear-gradient(0deg, rgba(145,128,96,0.025) 0px, rgba(145,128,96,0.025) 1px, transparent 1px, transparent 22px)
              `
            }}
          >
            <div>
              {/* Folio Top Metadata */}
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#7b7263] pb-3 border-b border-[#e2dac8]">
                <span>Official Citizen Desk</span>
                <span>Vol. II · 04 Divisions</span>
              </div>

              {/* Left Heading */}
              <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#102342] mt-5">
                Govt. Official<br />Document Services
              </h2>
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#7a6b4f] mt-3.5 font-semibold">
                Main Services
              </p>

              {/* Main Services Division Buttons */}
              <div className="flex flex-col gap-2.5 mt-4" role="group" aria-label="Main Services">
                {BOOKLET_DATA.map((cat) => {
                  const isActive = cat.id === activeCategoryId;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategoryId(cat.id)}
                      className={`w-full text-left flex items-center justify-between gap-3 p-3.5 min-h-[60px] rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#102342] border-[#102342] text-[#fbf8f1] shadow-md"
                          : "bg-[rgba(251,248,241,0.88)] border-[#ded5c4] text-[#102342] hover:bg-[#efe9dc] hover:border-[#c5b99f]"
                      }`}
                      aria-pressed={isActive}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className={`font-mono text-xs mt-0.5 font-bold ${isActive ? "text-[#e2c275]" : "text-[#8a7b5f]"}`}>
                          {cat.indexLabel}.
                        </span>
                        <div className="min-w-0">
                          <span className="block font-serif text-lg font-bold leading-tight">
                            {cat.title}
                          </span>
                          <span className={`block text-[11px] mt-0.5 truncate ${isActive ? "text-[#cbd5e7]" : "text-[#6b6457]"}`}>
                            {cat.subServices.length} sub-services · {cat.authority}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? "text-[#e2c275] translate-x-1" : "text-[#7b7263]"}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Folio Bottom Footer */}
            <div className="mt-6 pt-3.5 border-t border-[#e2dac8] flex items-center justify-between font-mono text-[10px] text-[#7b7263]">
              <span>Page 01 · Main Services</span>
              <span>Select a division →</span>
            </div>
          </div>

          {/* ========================================================== */}
          {/* RIGHT PAGE: Dynamic Schedule / Sub-Services View           */}
          {/* ========================================================== */}
          <div 
            className="relative flex flex-col justify-between min-h-[580px] p-6 sm:p-8 md:pl-9 bg-[#fbf8f1]"
            style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(16,35,66,0.11) 0%, rgba(16,35,66,0.035) 3.5%, rgba(255,255,255,0) 9%, rgba(120,102,74,0.07) 100%),
                repeating-linear-gradient(0deg, rgba(145,128,96,0.025) 0px, rgba(145,128,96,0.025) 1px, transparent 1px, transparent 22px)
              `
            }}
          >
            {activeCategory ? (
              <div key={activeCategory.id} className="flex flex-col justify-between flex-1 animate-in fade-in slide-in-from-right-2 duration-300">
                <div>
                  {/* Folio Top Metadata */}
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#7b7263] pb-3 border-b border-[#e2dac8]">
                    <span className="font-bold text-[#102342]">{activeCategory.authority}</span>
                    <span>0{activeCategory.subServices.length} Sub-Services</span>
                  </div>

                  {/* Division Header & Specimen Thumbnail */}
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8a7b5f] font-bold">
                        Division {activeCategory.indexLabel}
                      </p>
                      <h3 className="font-serif text-2xl font-bold text-[#102342] leading-tight mt-0.5">
                        {activeCategory.title}
                      </h3>
                    </div>
                    {/* Official Specimen Badge */}
                    <div className="w-[86px] h-[56px] rounded-lg overflow-hidden border border-[#d4cbb7] bg-[#efe9dc] shrink-0 flex items-center justify-center shadow-inner">
                      {activeCategory.thumbSvg}
                    </div>
                  </div>

                  {/* Sub-Services Schedule List */}
                  <ul className="mt-4 border-t border-b border-[#e6dfcf] divide-y divide-[#e6dfcf]">
                    {activeCategory.subServices.map((sub, idx) => (
                      <li key={idx} className="flex items-center justify-between gap-3 py-2.5">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className="font-mono text-xs text-[#8a7b5f] font-bold mt-0.5 shrink-0">
                            0{idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#102342] leading-snug">
                              {sub.title}
                            </p>
                            <p className="text-[11px] text-[#665f52] mt-0.5 line-clamp-1 max-w-[240px] sm:max-w-[280px]">
                              {sub.note}
                            </p>
                          </div>
                        </div>

                        {/* Apply Button */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (onSelectService) {
                                onSelectService(sub.title);
                              } else {
                                handleOpenModal(activeCategory.title, sub.title);
                              }
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[32px] font-sans text-xs font-bold text-[#102342] bg-[#f3ede0] hover:bg-[#102342] hover:text-[#fbf8f1] border border-[#d4cbb7] hover:border-[#102342] rounded-lg cursor-pointer transition-all shadow-sm"
                            title={`Apply for ${sub.title}`}
                          >
                            <span>Apply</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Folio Bottom Row */}
                <div className="mt-5 pt-3.5 border-t border-[#e2dac8] flex items-center justify-between font-mono text-[10px] text-[#7b7263]">
                  <span>Page 02 · Sub-Services Schedule</span>
                  <button
                    type="button"
                    onClick={() => setActiveCategoryId(null)}
                    className="inline-flex items-center gap-1 text-[#102342] hover:underline font-bold cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Overview</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Initial Overview Guide State */
              <div className="flex flex-col justify-between flex-1 animate-in fade-in duration-300">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#7b7263] pb-3 border-b border-[#e2dac8]">
                    <span>Sub-Services Schedule</span>
                    <span>Awaiting Selection</span>
                  </div>

                  <div className="my-auto py-8 text-center flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full border border-[#d4cbb7] bg-[#f3ede0] text-[#102342] flex items-center justify-center mb-4 shadow-sm">
                      <ShieldCheck className="w-7 h-7" />
                    </div>
                    <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8a7b5f] font-bold">
                      Right Folio · Sub-Services
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-[#102342] mt-1">
                      Choose a Main Service
                    </h3>
                    <p className="text-xs text-[#5e574b] leading-relaxed max-w-[300px] mt-2">
                      Click any of the four divisions on the left page to display its complete schedule of official government sub-services here.
                    </p>

                    <dl className="mt-6 pt-4 border-t border-[#e2dac8] w-full max-w-[300px] grid grid-cols-2 gap-3 text-left">
                      {BOOKLET_DATA.map((c) => (
                        <div key={c.id}>
                          <dt className="text-xs font-bold text-[#102342]">{c.title}</dt>
                          <dd className="font-mono text-[11px] text-[#7b7263] mt-0.5">
                            0{c.subServices.length} sub-services
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="mt-6 pt-3.5 border-t border-[#e2dac8] flex items-center justify-between font-mono text-[10px] text-[#7b7263]">
                  <span>Page 02 · Directory Guide</span>
                  <span>{totalServices} Total Services</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Application Modal */}
      {modalOpen && modalService && (
        <div 
          className="fixed inset-0 bg-[#0e203d]/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-[#fbf8f1] border border-[#d4cbb7] rounded-2xl p-6 shadow-2xl relative">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#e2dac8]">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8a7b5f] font-bold">
                  {modalService.divisionTitle}
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#102342] mt-0.5">
                  {modalService.serviceTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-[#665f52] hover:bg-neutral-200 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submissionRef ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-serif text-xl font-bold text-[#102342]">Application Initiated</h4>
                <p className="text-xs text-neutral-600">
                  Request successfully logged for <strong>{modalService.serviceTitle}</strong>.
                </p>
                <div className="p-3 bg-neutral-100 rounded-xl border border-neutral-300 font-mono text-xs font-bold text-black">
                  Filing Reference: <span className="text-[#102342]">{submissionRef}</span>
                </div>
                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={`https://wa.me/917082942901?text=${encodeURIComponent(`Hi, I submitted an application for ${modalService.serviceTitle} (Ref: ${submissionRef}). Please advise next steps.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Proceed on WhatsApp Concierge</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="w-full py-2 px-4 rounded-xl border border-neutral-300 text-xs font-bold text-neutral-700 hover:bg-neutral-100"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="mt-4 space-y-3.5">
                <div>
                  <label htmlFor="applicantName" className="block text-xs font-bold text-[#102342] mb-1">
                    Full Name
                  </label>
                  <input
                    id="applicantName"
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Enter applicant full name"
                    className="w-full px-3 py-2 rounded-lg border border-[#d4cbb7] bg-white text-sm text-[#181b22] focus:outline-none focus:ring-2 focus:ring-[#102342]"
                  />
                </div>

                <div>
                  <label htmlFor="applicantPhone" className="block text-xs font-bold text-[#102342] mb-1">
                    Mobile Number
                  </label>
                  <input
                    id="applicantPhone"
                    type="tel"
                    required
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 rounded-lg border border-[#d4cbb7] bg-white text-sm text-[#181b22] focus:outline-none focus:ring-2 focus:ring-[#102342]"
                  />
                </div>

                <div>
                  <label htmlFor="applicantEmail" className="block text-xs font-bold text-[#102342] mb-1">
                    Email Address
                  </label>
                  <input
                    id="applicantEmail"
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3 py-2 rounded-lg border border-[#d4cbb7] bg-white text-sm text-[#181b22] focus:outline-none focus:ring-2 focus:ring-[#102342]"
                  />
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-[#102342] hover:bg-[#1a3869] text-white font-bold text-xs transition-colors shadow-md cursor-pointer"
                  >
                    Submit Request →
                  </button>

                  {onSelectService && (
                    <button
                      type="button"
                      onClick={() => {
                        setModalOpen(false);
                        onSelectService(modalService.serviceTitle);
                      }}
                      className="w-full py-2 px-4 rounded-xl border border-neutral-300 text-xs font-bold text-neutral-700 hover:bg-neutral-100"
                    >
                      Open in Full Application Wizard
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

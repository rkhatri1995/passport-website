"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";

export interface ServiceItem {
  id: string;
  pageNumber: number;
  code: string;
  title: string;
  category: string;
  turnaround: string;
  validity: string;
  feeEstimate: string;
  summary: string;
  eligibility: string;
  documents: string[];
  stampTitle: string;
  stampSubtext: string;
  stampAccent: string;
  stampRotation: number;
  mrz1: string;
  mrz2: string;
  extraLabel?: string;
  extraOptions?: string[];
  extraPlaceholder?: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "new-passport",
    pageNumber: 1,
    code: "SRV-01",
    title: "New Passport",
    category: "Fresh Issuance",
    turnaround: "7–14 Working Days",
    validity: "10 Years (36 / 60 Pages)",
    feeEstimate: "Standard Schedule",
    summary: "Complete first-time passport issuance for adult citizens with biometric appointment scheduling, document verification, and police clearance coordination.",
    eligibility: "First-time applicants aged 18 years and above holding valid identity and address proof.",
    documents: [
      "Government photo ID & proof of date of birth",
      "Current residential address proof (utility bill, bank statement, or Aadhaar)",
      "Educational qualification certificate (for ECNR eligibility)"
    ],
    stampTitle: "FRESH ISSUE",
    stampSubtext: "PS-01 · BIOMETRIC",
    stampAccent: "stamp-navy",
    stampRotation: -9,
    mrz1: "P<INDNEW<<PASSPORT<<<<<<<<<<<<<<<<<<<<<<<<<<",
    mrz2: "SRV0100018IND9001014M3601012<<<<<<<<<<<<<<04",
    extraLabel: "Preferred Booklet Size",
    extraOptions: ["36 Pages (Standard)", "60 Pages (Frequent Traveller)"]
  },
  {
    id: "passport-renewal-reissue",
    pageNumber: 2,
    code: "SRV-02",
    title: "Passport Renewal & Re-issue",
    category: "Renewal & Pages Exhausted",
    turnaround: "5–10 Working Days",
    validity: "10 Years Validity",
    feeEstimate: "Standard Schedule",
    summary: "Seamless renewal for passports nearing expiry, already expired, or with exhausted visa pages, preserving travel continuity without delays.",
    eligibility: "Existing passport holders within 1 year of expiry, after expiry, or with full visa pages.",
    documents: [
      "Original existing passport with self-attested copies of first & last pages",
      "Updated address proof if residential address has changed",
      "Observation page copy (if any prior endorsements exist)"
    ],
    stampTitle: "RE-ISSUE OK",
    stampSubtext: "PS-02 · RENEWAL",
    stampAccent: "stamp-emerald",
    stampRotation: 7,
    mrz1: "P<INDRENEWAL<<REISSUE<<<<<<<<<<<<<<<<<<<<<<<",
    mrz2: "SRV0200026IND8805121F3605129<<<<<<<<<<<<<<08",
    extraLabel: "Existing Passport Number",
    extraPlaceholder: "e.g. Z4829104"
  },
  {
    id: "tatkaal-passport",
    pageNumber: 3,
    code: "SRV-03",
    title: "Tatkaal Passport",
    category: "Priority Expedited",
    turnaround: "1–3 Working Days",
    validity: "10 Years Validity",
    feeEstimate: "Expedited Priority Tier",
    summary: "Fast-track dispatch for urgent international travel, medical emergencies, or corporate assignments with priority PSK slot booking.",
    eligibility: "Eligible fresh and re-issue applicants providing three standard verification documents.",
    documents: [
      "Three mandatory ID/address documents (Aadhaar, PAN, Voter ID, or Licence)",
      "Annexure E self-declaration signed by applicant",
      "Existing passport (for Tatkaal re-issue applications)"
    ],
    stampTitle: "TATKAAL EXP",
    stampSubtext: "PS-03 · PRIORITY",
    stampAccent: "stamp-crimson",
    stampRotation: -11,
    mrz1: "P<INDTATKAAL<<PRIORITY<<<<<<<<<<<<<<<<<<<<<<",
    mrz2: "SRV0300034IND9208225M3608221<<<<<<<<<<<<<<02",
    extraLabel: "Travel Urgency Reason",
    extraOptions: ["Urgent Business Travel", "Medical / Family Emergency", "Scheduled Academic Intake", "Immediate Personal Travel"]
  },
  {
    id: "correction-in-passport",
    pageNumber: 4,
    code: "SRV-04",
    title: "Correction in Passport",
    category: "Particulars Amendment",
    turnaround: "7–14 Working Days",
    validity: "Fresh 10-Year Booklet",
    feeEstimate: "Re-issue Schedule",
    summary: "Accurate amendment of personal particulars including name spelling, date or place of birth, spouse name addition/deletion, and address updates.",
    eligibility: "Passport holders requiring legally documented updates to biographical or address fields.",
    documents: [
      "Original passport & supporting official proof for the corrected field",
      "Gazette notification / newspaper clippings (for major name change)",
      "Marriage certificate or divorce decree (for spouse name updates)"
    ],
    stampTitle: "AMENDED REC",
    stampSubtext: "PS-04 · PARTICULARS",
    stampAccent: "stamp-bronze",
    stampRotation: 6,
    mrz1: "P<INDCORRECTION<<AMENDMENT<<<<<<<<<<<<<<<<<<",
    mrz2: "SRV0400042IND9103152F3603158<<<<<<<<<<<<<<06",
    extraLabel: "Field Requiring Correction",
    extraOptions: ["Name Spelling / Surname", "Date or Place of Birth", "Spouse Name Update", "Residential Address"]
  },
  {
    id: "minor-passport",
    pageNumber: 5,
    code: "SRV-05",
    title: "Minor Passport (< 18 Years)",
    category: "Juvenile & Student",
    turnaround: "7–12 Working Days",
    validity: "5 Years or Until Age 18",
    feeEstimate: "Minor Schedule",
    summary: "Dedicated passport filing for infants, children, and students under 18 years with Annexure D parental consent and custody documentation support.",
    eligibility: "Citizens under 18 years of age accompanied by parent(s) or legal guardian.",
    documents: [
      "Municipal birth certificate of the minor applicant",
      "Original passports and ID proof of both parents",
      "Signed Annexure D (or Annexure C for single-parent custody)"
    ],
    stampTitle: "MINOR ISSUE",
    stampSubtext: "PS-05 · UNDER 18",
    stampAccent: "stamp-navy",
    stampRotation: -6,
    mrz1: "P<INDMINOR<<UNDER<EIGHTEEN<<<<<<<<<<<<<<<<<<",
    mrz2: "SRV0500059IND1409107M2909103<<<<<<<<<<<<<<01",
    extraLabel: "Parent / Legal Guardian Full Name",
    extraPlaceholder: "Enter parent or guardian name"
  },
  {
    id: "lost-stolen-damaged-passport",
    pageNumber: 6,
    code: "SRV-06",
    title: "Lost, Stolen or Damaged Passport",
    category: "Emergency Replacement",
    turnaround: "10–15 Working Days",
    validity: "10 Years Replacement",
    feeEstimate: "Replacement Schedule",
    summary: "Structured recovery and replacement filing for misplaced, stolen, water-damaged, or torn passports, including police report and Annexure F preparation.",
    eligibility: "Holders of lost, stolen, or physically mutilated passports requiring verified replacement.",
    documents: [
      "Police FIR / lost document report (for lost or stolen booklets)",
      "Completed Annexure F affidavit detailing circumstances of loss or damage",
      "Copy of old passport (if available) & current identity/address proof"
    ],
    stampTitle: "REPLACEMENT",
    stampSubtext: "PS-06 · ANNEXURE F",
    stampAccent: "stamp-crimson",
    stampRotation: 9,
    mrz1: "P<INDLOST<STOLEN<<DAMAGED<<<<<<<<<<<<<<<<<<<",
    mrz2: "SRV0600067IND8911043M3611049<<<<<<<<<<<<<<05",
    extraLabel: "Passport Condition / Incident",
    extraOptions: ["Lost Passport (FIR Available)", "Stolen Passport", "Water / Tear Damaged Booklet", "Damaged Biometric Laminate"]
  },
  {
    id: "nri-passport-and-pcc",
    pageNumber: 7,
    code: "SRV-07",
    title: "NRI Passport and PCC",
    category: "Overseas & Clearance",
    turnaround: "7–21 Working Days",
    validity: "Passport + Police Clearance",
    feeEstimate: "Consular Schedule",
    summary: "End-to-end assistance for Non-Resident Indian passport renewals, embassy/consulate filings, and official Police Clearance Certificates (PCC).",
    eligibility: "NRIs residing abroad or citizens requiring official PCC for employment, PR, or long-term visas.",
    documents: [
      "Valid passport copy and overseas residence permit / visa copy",
      "Local Indian and overseas address verification documents",
      "Sponsor letter or immigration authority request (for PCC)"
    ],
    stampTitle: "CONSULAR PCC",
    stampSubtext: "PS-07 · NRI DESK",
    stampAccent: "stamp-emerald",
    stampRotation: -8,
    mrz1: "P<INDNRI<<PASSPORT<AND<PCC<<<<<<<<<<<<<<<<<<",
    mrz2: "SRV0700075IND8704208F3604204<<<<<<<<<<<<<<09",
    extraLabel: "Current / Destination Country",
    extraPlaceholder: "e.g. UAE, Canada, UK"
  },
  {
    id: "visa-assistance-frro",
    pageNumber: 8,
    code: "SRV-08",
    title: "Visa Assistance & FRRO/Immigration Compliance",
    category: "Global Mobility & FRRO",
    turnaround: "3–14 Working Days",
    validity: "Case-Specific Compliance",
    feeEstimate: "Advisory & Filing",
    summary: "Comprehensive tourist, business, and work visa dossier preparation alongside e-FRRO residential permits, visa extensions, and exit permits.",
    eligibility: "Outbound travellers and foreign nationals requiring Indian FRRO/immigration compliance.",
    documents: [
      "Valid passport with minimum 6 months remaining validity",
      "Visa invitation, employment contract, or travel itinerary dossier",
      "Form C / residential proof and entry stamp copy (for FRRO services)"
    ],
    stampTitle: "IMMIGRATION",
    stampSubtext: "PS-08 · VISA & FRRO",
    stampAccent: "stamp-bronze",
    stampRotation: 5,
    mrz1: "P<INDVISA<<FRRO<COMPLIANCE<<<<<<<<<<<<<<<<<<",
    mrz2: "SRV0800083IND9307186M3607182<<<<<<<<<<<<<<07",
    extraLabel: "Visa / FRRO Requirement",
    extraOptions: ["Outbound Visa Assistance", "FRRO Registration & Permit", "Indian Visa Extension", "Exit Permit & Compliance"]
  }
];

const ArrowIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const CrestIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ color: "#dec070", filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.6))" }}>
    <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.4" opacity="0.88" />
    <circle cx="32" cy="32" r="19" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 2.5" opacity="0.7" />
    <ellipse cx="32" cy="32" rx="10" ry="24" stroke="currentColor" strokeWidth="1.1" opacity="0.82" />
    <path d="M8 32H56" stroke="currentColor" strokeWidth="1.1" opacity="0.82" />
    <path d="M13 21H51M13 43H51" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
    <path d="M32 13L34.4 29.6L51 32L34.4 34.4L32 51L29.6 34.4L13 32L29.6 29.6L32 13Z" fill="currentColor" opacity="0.92" />
  </svg>
);

const ChipIcon = () => (
  <svg width="40" height="24" viewBox="0 0 44 26" fill="none" style={{ color: "rgba(222,192,112,0.85)" }}>
    <rect x="2" y="2" width="40" height="22" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <line x1="2" y1="13" x2="15" y2="13" stroke="currentColor" strokeWidth="1.6" />
    <line x1="29" y1="13" x2="42" y2="13" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="22" cy="13" r="5.5" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

interface PassportServicesBook3DProps {
  onSelectService: (serviceName: string) => void;
  onOpenTatkaalChecker?: () => void;
}

export default function PassportServicesBook3D({
  onSelectService,
  onOpenTatkaalChecker
}: PassportServicesBook3DProps) {
  const [currentSpread, setCurrentSpread] = useState(0); // 0 = Cover, 1..8 = Service Spreads
  const [turningLeaf, setTurningLeaf] = useState<number | null>(null);

  const sceneRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const turningTimerRef = useRef<NodeJS.Timeout | null>(null);

  const goToSpread = useCallback((nextVal: number) => {
    const clamped = Math.max(0, Math.min(SERVICES.length, nextVal));
    if (clamped === currentSpread) return;

    if (bookRef.current) {
      bookRef.current.style.transform = "";
    }

    setTurningLeaf(clamped > currentSpread ? clamped - 1 : clamped);
    setCurrentSpread(clamped);

    if (turningTimerRef.current) clearTimeout(turningTimerRef.current);
    turningTimerRef.current = setTimeout(() => {
      setTurningLeaf(null);
    }, 840);
  }, [currentSpread]);

  // Subtle 3D Pointer Parallax on Closed Cover
  useEffect(() => {
    const scene = sceneRef.current;
    const book = bookRef.current;
    if (!scene || !book) return;

    if (currentSpread > 0) {
      book.style.transform = "";
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (currentSpread > 0) {
        book.style.transform = "";
        return;
      }
      const rect = scene.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const rx = (6 - ny * 3.5).toFixed(2);
      const ry = (-21 + nx * 5.5).toFixed(2);
      book.style.transform = `translateX(0%) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };

    const handleMouseLeave = () => {
      if (currentSpread === 0) {
        book.style.transform = "";
      }
    };

    scene.addEventListener("mousemove", handleMouseMove);
    scene.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      scene.removeEventListener("mousemove", handleMouseMove);
      scene.removeEventListener("mouseleave", handleMouseLeave);
      if (book) book.style.transform = "";
    };
  }, [currentSpread]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goToSpread(currentSpread + 1);
      if (e.key === "ArrowLeft") goToSpread(currentSpread - 1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSpread]);

  const isOpen = currentSpread > 0;
  const activeService = isOpen ? SERVICES[currentSpread - 1] : null;

  return (
    <div className="passport-services-stage">
      {/* Top Status Header */}
      <div className="stage-header">
        <button
          className="brand-text hover:opacity-80 transition-opacity cursor-pointer text-left"
          onClick={() => goToSpread(0)}
          type="button"
        >
          Passport Services Book
        </button>
        <p className="status-text font-mono">
          {isOpen && activeService
            ? `Page 0${activeService.pageNumber} of 0${SERVICES.length} · ${activeService.title}`
            : "Select Open on the cover to browse all 8 services"}
        </p>
      </div>

      {/* Desktop 3D Scene */}
      <section
        ref={sceneRef}
        className={`passport-scene ${isOpen ? "is-open" : ""}`}
        aria-label="Interactive 3D Passport Services Book"
      >
        <div className="desk-shadow" aria-hidden="true" />

        <div
          ref={bookRef}
          className={`passport-book-3d ${isOpen ? "is-open" : ""}`}
        >
          <div className="book-spine" aria-hidden="true" />
          <div className="book-edge-right" aria-hidden="true" />
          <div className="book-edge-bottom" aria-hidden="true" />
          <div className="book-back-board passport-leather" aria-hidden="true" />

          {/* Base Page (Service 8 Right) */}
          <div
            className="passport-face paper-right"
            style={{
              zIndex: 1,
              pointerEvents: currentSpread === SERVICES.length ? "auto" : "none"
            }}
          >
            {renderRightPage(SERVICES[SERVICES.length - 1], true, onSelectService, onOpenTatkaalChecker, () => goToSpread(0))}
          </div>

          {/* 8 Turning Leaves */}
          {SERVICES.map((service, leafIdx) => {
            const flipped = leafIdx < currentSpread;
            let zIndex: number;
            if (turningLeaf !== null && leafIdx === turningLeaf) {
              zIndex = SERVICES.length + 20;
            } else if (flipped) {
              zIndex = leafIdx + 2;
            } else {
              zIndex = SERVICES.length - leafIdx + 2;
            }

            const frontActive = currentSpread === leafIdx;
            const backActive = currentSpread > 0 && leafIdx === currentSpread - 1;

            return (
              <div
                key={service.id}
                className={`passport-leaf ${flipped ? "is-flipped" : ""}`}
                style={{ zIndex }}
              >
                {/* Front Face */}
                <div
                  className={`passport-face ${
                    leafIdx === 0 ? "passport-leather cover-face" : "paper-right"
                  }`}
                  style={{ pointerEvents: frontActive ? "auto" : "none" }}
                >
                  {leafIdx === 0 ? (
                    <>
                      <div className="cover-spine-groove" />
                      <div className="cover-frame-outer" />
                      <div className="cover-frame-inner" />
                      <div style={{ position: "relative", zIndex: 2 }}>
                        <p className="cover-top-label">Official Consular Directory</p>
                        <div className="gold-rule" />
                      </div>
                      <div className="cover-center">
                        <CrestIcon />
                        <h1 className="cover-title">SERVICES</h1>
                        <div className="gold-rule" style={{ width: 96, marginTop: 16 }} />
                        <button
                          className="open-btn"
                          type="button"
                          onClick={() => goToSpread(1)}
                        >
                          <span>Open</span> <ArrowIcon />
                        </button>
                      </div>
                      <div className="cover-footer">
                        <ChipIcon />
                        <p className="cover-footer-text">
                          Passport &amp; Immigration · 08 Pages
                        </p>
                      </div>
                    </>
                  ) : (
                    renderRightPage(
                      SERVICES[leafIdx - 1],
                      false,
                      onSelectService,
                      onOpenTatkaalChecker,
                      () => goToSpread(currentSpread + 1)
                    )
                  )}
                </div>

                {/* Back Face (Left Page) */}
                <div
                  className="passport-face passport-face-back paper-left"
                  style={{ pointerEvents: backActive ? "auto" : "none" }}
                >
                  {renderLeftPage(service, leafIdx === 0, () => goToSpread(currentSpread - 1))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mobile Adaptive View (< 880px) */}
      <section className="mobile-book">
        {currentSpread === 0 ? (
          <div
            className="passport-leather cover-face"
            style={{
              minHeight: 480,
              position: "relative",
              boxShadow: "12px 18px 36px -10px rgba(10,20,38,0.45)"
            }}
          >
            <div className="cover-spine-groove" />
            <div className="cover-frame-outer" />
            <div style={{ position: "relative", zIndex: 2 }}>
              <p className="cover-top-label">Official Consular Directory</p>
              <div className="gold-rule" />
            </div>
            <div className="cover-center">
              <CrestIcon />
              <h1 className="cover-title" style={{ fontSize: 36 }}>
                SERVICES
              </h1>
              <div className="gold-rule" style={{ width: 82, marginTop: 14 }} />
              <button
                className="open-btn"
                type="button"
                onClick={() => goToSpread(1)}
              >
                <span>Open</span> <ArrowIcon />
              </button>
            </div>
            <div className="cover-footer">
              <ChipIcon />
              <p className="cover-footer-text">08 Official Services</p>
            </div>
          </div>
        ) : (
          activeService && (
            <article
              className="paper-right"
              style={{
                borderRadius: 14,
                padding: 20,
                boxShadow: "0 14px 34px -12px rgba(16,35,66,0.22)",
                overflow: "hidden"
              }}
            >
              <div className="page-top-meta font-mono">
                <span>
                  PAGE 0{activeService.pageNumber} / 0{SERVICES.length} · {activeService.code}
                </span>
                <span style={{ fontFamily: "inherit" }}>{activeService.turnaround}</span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  marginTop: 12
                }}
              >
                <span style={{ fontSize: 12, color: "#787062" }}>{activeService.category}</span>
                <div
                  className={`stamp ${activeService.stampAccent}`}
                  style={{
                    transform: `scale(0.82) rotate(${activeService.stampRotation}deg)`,
                    transformOrigin: "right center"
                  }}
                >
                  <span className="stamp-sub">{activeService.stampSubtext}</span>
                  <span className="stamp-main">{activeService.stampTitle}</span>
                  <span className="stamp-year">VERIFIED · 2026</span>
                </div>
              </div>

              <h2 className="service-title" style={{ fontSize: 24, marginTop: 8 }}>
                {activeService.title}
              </h2>
              <p className="service-desc">{activeService.summary}</p>

              <ol className="doc-list" style={{ marginBottom: 16 }}>
                {activeService.documents.map((d, i) => (
                  <li key={i}>
                    <span className="doc-num">0{i + 1}</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ol>

              <button
                className="start-btn"
                type="button"
                onClick={() => onSelectService(activeService.title)}
              >
                <span>Start Application</span> <ArrowIcon />
              </button>

              {activeService.id === "tatkaal-passport" && onOpenTatkaalChecker && (
                <button
                  type="button"
                  onClick={onOpenTatkaalChecker}
                  className="mt-2.5 w-full py-2 px-3 rounded-lg bg-white border border-neutral-300 text-xs font-bold text-black hover:bg-neutral-100 transition-colors"
                >
                  Check 3-of-13 Document Rule
                </button>
              )}

              <div className="page-bottom-row">
                <button
                  className="page-nav-link"
                  type="button"
                  onClick={() => goToSpread(currentSpread - 1)}
                >
                  &lsaquo; {currentSpread === 1 ? "Cover" : "Previous"}
                </button>
                <button
                  className="page-nav-link"
                  type="button"
                  onClick={() =>
                    goToSpread(currentSpread === SERVICES.length ? 0 : currentSpread + 1)
                  }
                >
                  {currentSpread === SERVICES.length ? "Close Book" : "Next Page \u203a"}
                </button>
              </div>
            </article>
          )
        )}
      </section>

      {/* Bottom Control Rail */}
      <nav className="bottom-nav" aria-label="Passport page navigation">
        <button
          className="rail-btn"
          type="button"
          disabled={currentSpread === 0}
          onClick={() => goToSpread(currentSpread - 1)}
        >
          {currentSpread <= 1 ? "← Back to Cover" : "← Previous Page"}
        </button>

        <div className="page-dots">
          <button
            className={`dot-btn ${currentSpread === 0 ? "active" : ""}`}
            type="button"
            onClick={() => goToSpread(0)}
          >
            Cover
          </button>
          {SERVICES.map((s) => (
            <button
              key={s.id}
              className={`dot-btn ${currentSpread === s.pageNumber ? "active" : ""}`}
              type="button"
              onClick={() => goToSpread(s.pageNumber)}
              title={s.title}
            >
              {s.pageNumber}
            </button>
          ))}
        </div>

        <button
          className="rail-btn"
          type="button"
          disabled={currentSpread === SERVICES.length}
          onClick={() => goToSpread(currentSpread + 1)}
        >
          {currentSpread === 0 ? "Open Page 1 →" : "Next Page →"}
        </button>
      </nav>
    </div>
  );
}

// Right Page Renderer
function renderRightPage(
  service: ServiceItem,
  isFinal: boolean,
  onSelectService: (serviceName: string) => void,
  onOpenTatkaalChecker?: () => void,
  onNext?: () => void
) {
  return (
    <div className="page-inner">
      <div className="page-border-frame" />
      <div style={{ position: "relative", zIndex: 2 }}>
        <div className="page-top-meta">
          <span>{service.category}</span>
          <span className="font-mono">{service.turnaround}</span>
        </div>
        <p className="service-index">0{service.pageNumber}.</p>
        <h2 className="service-title">{service.title}</h2>
        <p className="service-desc">{service.summary}</p>
        <dl className="specs-grid">
          <div>
            <dt>Validity / Scope</dt>
            <dd>{service.validity}</dd>
          </div>
          <div>
            <dt>Processing</dt>
            <dd className="font-mono">{service.turnaround}</dd>
          </div>
          <div>
            <dt>Schedule</dt>
            <dd>{service.feeEstimate}</dd>
          </div>
          <div>
            <dt>Desk Code</dt>
            <dd className="font-mono" style={{ color: "#102342" }}>
              {service.code}
            </dd>
          </div>
        </dl>
      </div>

      <div style={{ position: "relative", zIndex: 2 }}>
        <button
          className="start-btn"
          type="button"
          onClick={() => onSelectService(service.title)}
        >
          <span>Start Application</span> <ArrowIcon />
        </button>

        {service.id === "tatkaal-passport" && onOpenTatkaalChecker && (
          <button
            type="button"
            onClick={onOpenTatkaalChecker}
            className="mt-2 w-full py-1.5 px-3 rounded-md bg-white border border-neutral-300 text-[11px] font-bold text-black hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            Check 3-of-13 Document Rule
          </button>
        )}

        <div className="page-bottom-row">
          <span className="font-mono">
            {isFinal ? "End of Booklet" : `Page 0${service.pageNumber} / 0${SERVICES.length}`}
          </span>
          <button className="page-nav-link" type="button" onClick={onNext}>
            {isFinal ? "Close Book" : "Next Page \u203a"}
          </button>
        </div>
      </div>
    </div>
  );
}

// Left Page Renderer
function renderLeftPage(service: ServiceItem, isFirst: boolean, onPrev: () => void) {
  return (
    <div className="page-inner">
      <div className="page-border-frame" />
      <div style={{ position: "relative", zIndex: 2 }}>
        <div className="page-top-meta font-mono">
          <span>
            OFFICIAL RECORD · 0{service.pageNumber} / 0${SERVICES.length}
          </span>
          <span>{service.code}</span>
        </div>

        <div className="left-header-row">
          <div>
            <p className="kicker">Document Checklist</p>
            <h3 className="left-subtitle">Required Particulars</h3>
          </div>
          <div
            className={`stamp ${service.stampAccent}`}
            style={{ transform: `rotate(${service.stampRotation}deg)` }}
          >
            <span className="stamp-sub">{service.stampSubtext}</span>
            <span className="stamp-main">{service.stampTitle}</span>
            <span className="stamp-year">VERIFIED · 2026</span>
          </div>
        </div>

        <ol className="doc-list">
          {service.documents.map((doc, idx) => (
            <li key={idx}>
              <span className="doc-num">0{idx + 1}</span>
              <span>{doc}</span>
            </li>
          ))}
        </ol>

        <div className="eligibility-box">
          <p className="kicker">Eligibility Criteria</p>
          <p>{service.eligibility}</p>
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button className="page-nav-link" type="button" onClick={onPrev}>
            &lsaquo; {isFirst ? "Cover" : "Previous"}
          </button>
          <span className="font-mono" style={{ fontSize: 10, color: "#787062", letterSpacing: "0.08em" }}>
            CONSULAR ENDORSEMENT
          </span>
        </div>
        <div className="mrz-strip">
          <div>{service.mrz1}</div>
          <div>{service.mrz2}</div>
        </div>
      </div>
    </div>
  );
}

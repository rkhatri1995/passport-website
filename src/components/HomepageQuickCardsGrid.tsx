"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import PortalReveal from "@/components/PortalReveal";
import {
  Search,
  X,
  BookOpenCheck,
  RefreshCw,
  Zap,
  Users,
  ShieldCheck,
  CreditCard,
  FileBadge2,
  FileSignature,
  GraduationCap,
  Briefcase,
  Globe2,
  Stamp,
  Plane,
  Landmark,
  FileCheck2,
  MapPin,
  Download,
  UserPlus,
  ScrollText,
  Scale,
  Newspaper,
  Building2,
  ShieldAlert,
  Link2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  MessageCircle,
  HelpCircle,
} from "lucide-react";

const OFFICIAL_FEE_CHART_URL =
  "https://www.passportindia.gov.in/psp/onlineHtml/feeDocument";
const OFFICIAL_MEA_APOSTILLE_URL = "https://www.mea.gov.in/apostille-menu";
const OFFICIAL_ECI_PORTAL_URL = "https://voters.eci.gov.in";
const OFFICIAL_GAZETTE_GUIDELINES_URL =
  "https://deptpub.gov.in/document-category/con-guidelines/";
const OFFICIAL_UDYAM_PORTAL_URL = "https://udyamregistration.gov.in";
const OFFICIAL_SAMADHAAN_PORTAL_URL = "https://samadhaan.msme.gov.in";

interface HubServiceItem {
  id: string;
  title: string;
  desc: string;
  badge?: string;
  badgeTone?: "govt" | "active" | "soon";
  govtFeeText?: string;
  govtFeeLink?: string;
  govtFeeLinkLabel?: string;
  serviceChargeText?: string;
  secondaryLink?: { label: string; href: string };
  isExploreMoreCard?: boolean;
  exploreBadgeLabel?: string;
  ctaLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  wizardKey?: string;
  keywords: string;
}

interface HubCategory {
  id: string;
  title: string;
  subtitle: string;
  isCarousel?: boolean;
  exploreLinkLabel?: string;
  exploreLinkHref?: string;
  items: HubServiceItem[];
}

const HUB_CATEGORIES: HubCategory[] = [
  {
    id: "passport-services",
    title: "Passport Services",
    subtitle: "Explore More",
    isCarousel: true,
    exploreLinkLabel: "Explore More",
    exploreLinkHref: "/services?category=passport",
    items: [
      {
        id: "fresh-passport",
        title: "Fresh / New Passport",
        desc: "First-time adult & student applications with document pre-audit.",
        govtFeeText: "36 Pages: ₹2,500 · 60 Pages: ₹3,500",
        serviceChargeText: "Service Charge: ₹499",
        icon: BookOpenCheck,
        href: "/fresh-passport-india",
        keywords: "fresh new passport student 36 pages 60 pages apply",
      },
      {
        id: "tatkaal-passport",
        title: "Tatkaal Fast-Track Passport",
        desc: "Priority 3-of-13 document verification & urgent appointment slot.",
        govtFeeText: "36 Pages: ₹5,000 · 60 Pages: ₹6,000",
        serviceChargeText: "Service Charge: ₹999",
        icon: Zap,
        href: "/tatkaal-passport-assistance",
        keywords: "tatkaal urgent fast track 3 of 13 slot dispatch",
      },
      {
        id: "renewal-reissue",
        title: "Passport Renewal & Re-issue",
        desc: "Expiring validity, full pages, or address & personal detail updates.",
        govtFeeText: "36 Pages: ₹2,500 · 60 Pages: ₹3,500",
        serviceChargeText: "Service Charge: ₹499",
        icon: RefreshCw,
        href: "/passport-renewal-india",
        keywords: "renewal reissue expire address name update pages",
      },
      {
        id: "pcc-service",
        title: "Police Clearance Certificate (PCC)",
        desc: "MEA PCC guidelines, 17 ECR countries & employment clearance.",
        govtFeeText: "Govt Fee: ₹750",
        serviceChargeText: "Service Charge: ₹249",
        icon: ShieldCheck,
        href: "/police-clearance-certificate-pcc",
        keywords: "pcc police clearance certificate work visa immigration",
      },
      {
        id: "minor-passport",
        title: "Minor Passport (<18 Yrs)",
        desc: "5-year / till-18 minor booklet preparation & Annexure D/C consent.",
        govtFeeText: "36 Pages: ₹1,750",
        serviceChargeText: "Service Charge: ₹499",
        secondaryLink: {
          label: "View Minor Guide →",
          href: "/guide/minor-passport-documents",
        },
        icon: Users,
        href: "/minor-passport-below-18",
        keywords: "minor child baby annexure d c consent passport",
      },
    ],
  },
  {
    id: "pan-services",
    title: "PAN Card Services",
    subtitle: "Explore Services",
    isCarousel: true,
    exploreLinkLabel: "Explore Services",
    exploreLinkHref: "/services?category=pan",
    items: [
      {
        id: "new-pan-card",
        title: "New PAN Card (Form 93)",
        desc: "First-time PAN allotment for Indian citizens with Aadhaar-matched credentials.",
        govtFeeText: "₹107 Physical · ₹101 Paperless",
        govtFeeLink: "https://www.protean-tinpan.com",
        govtFeeLinkLabel: "Official Portal",
        serviceChargeText: "Service Charge: ₹100",
        icon: CreditCard,
        href: "/new-pan-card",
        keywords: "new pan card form 93 49a protean nsdl uti allotment",
      },
      {
        id: "pan-card-correction",
        title: "PAN Card Correction",
        desc: "Fix name spelling, DOB, father's name, photo, or signature mismatches.",
        govtFeeText: "₹107 Physical · ₹101 Paperless",
        govtFeeLink: "https://www.protean-tinpan.com",
        govtFeeLinkLabel: "Official Portal",
        serviceChargeText: "Service Charge: ₹100",
        icon: FileSignature,
        href: "/pan-card-correction",
        keywords: "pan card correction name dob father photo signature mismatch update",
      },
      {
        id: "lost-reprint-pan-card",
        title: "Lost / Reprint PAN Card",
        desc: "Order a duplicate physical PAN card with the same PAN number (no data change).",
        govtFeeText: "₹50 India · ₹959 Foreign",
        govtFeeLink: "https://www.protean-tinpan.com",
        govtFeeLinkLabel: "Official Portal",
        serviceChargeText: "Depends on Case",
        icon: RefreshCw,
        href: "/reorder-pan-card",
        keywords: "lost reprint duplicate reorder pan card physical foreign",
      },
      {
        id: "pan-aadhaar-link",
        title: "PAN–Aadhaar Link",
        desc: "Link PAN with Aadhaar to prevent or reactivate an inoperative PAN card.",
        govtFeeText: "₹1,000 (Late Fee)",
        govtFeeLink: "https://www.incometax.gov.in",
        govtFeeLinkLabel: "Official Portal",
        serviceChargeText: "Service Charge: ₹100",
        icon: Link2,
        href: "/pan-aadhaar-link",
        keywords: "pan aadhaar link inoperative late fee income tax reactivate",
      },
      {
        id: "instant-e-pan",
        title: "Instant e-PAN",
        desc: "Quick digital PDF e-PAN allotted directly via Aadhaar OTP on the Income Tax portal.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: "https://www.incometax.gov.in",
        govtFeeLinkLabel: "Official Portal",
        serviceChargeText: "Depends on Case",
        icon: Zap,
        href: "/instant-e-pan-aadhaar-based",
        keywords: "instant e-pan digital pdf aadhaar otp free income tax",
      },
    ],
  },
  {
    id: "mea-apostille-services",
    title: "MEA Apostille & Attestation",
    subtitle: "Explore Services",
    isCarousel: true,
    exploreLinkLabel: "Explore Services",
    exploreLinkHref: "/services?category=apostille",
    items: [
      {
        id: "mea-apostille-personal",
        title: "Personal Document Apostille",
        desc: "Birth, marriage, death certificates, PCC & personal affidavits for Hague countries.",
        govtFeeText: "₹50 MEA + ₹84 OSP",
        govtFeeLink: OFFICIAL_MEA_APOSTILLE_URL,
        govtFeeLinkLabel: "Official MEA Guide",
        serviceChargeText: "Depends on Case",
        icon: FileBadge2,
        href: "/mea-apostille-personal-documents",
        keywords: "personal document apostille birth marriage death pcc affidavit hague mea",
      },
      {
        id: "mea-apostille-educational",
        title: "Educational / Degree Apostille",
        desc: "Degrees, diplomas & marksheets with State HRD/SDM pre-authentication & MEA sticker.",
        govtFeeText: "₹50 MEA + ₹84 OSP",
        govtFeeLink: OFFICIAL_MEA_APOSTILLE_URL,
        govtFeeLinkLabel: "Official MEA Guide",
        serviceChargeText: "Depends on Case",
        icon: GraduationCap,
        href: "/mea-apostille-educational-documents",
        keywords: "educational degree diploma marksheet hrd sdm apostille mea sticker",
      },
      {
        id: "mea-apostille-commercial",
        title: "Commercial Document Apostille",
        desc: "Power of Attorney, export invoices & company papers via Chamber of Commerce & MEA.",
        govtFeeText: "₹50 MEA + ₹84 OSP",
        govtFeeLink: OFFICIAL_MEA_APOSTILLE_URL,
        govtFeeLinkLabel: "Official MEA Guide",
        serviceChargeText: "Depends on Case",
        icon: Briefcase,
        href: "/mea-apostille-commercial-documents",
        keywords: "commercial document apostille power of attorney export invoice chamber commerce mea",
      },
      {
        id: "mea-normal-attestation",
        title: "MEA Normal Attestation",
        desc: "Non-Hague country document attestation for UAE, Qatar, Kuwait, Saudi & Gulf nations.",
        govtFeeText: "Free MEA + ₹84 OSP",
        govtFeeLink: OFFICIAL_MEA_APOSTILLE_URL,
        govtFeeLinkLabel: "Official MEA Guide",
        serviceChargeText: "Depends on Case",
        icon: Stamp,
        href: "/mea-normal-attestation",
        keywords: "mea normal attestation non hague uae qatar kuwait saudi gulf",
      },
      {
        id: "embassy-consulate-attestation",
        title: "Embassy Attestation & Legalization",
        desc: "Destination Embassy/Consulate stamping & MOFA legalization after State & MEA chain.",
        govtFeeText: "Country-Wise Embassy Fee",
        govtFeeLink: OFFICIAL_MEA_APOSTILLE_URL,
        govtFeeLinkLabel: "Official MEA Guide",
        serviceChargeText: "Depends on Case",
        icon: Globe2,
        href: "/embassy-consulate-attestation",
        keywords: "embassy consulate attestation legalization mofa stamping",
      },
    ],
  },
  {
    id: "visa-immigration-services",
    title: "Visa & Immigration Services",
    subtitle: "Explore Services",
    isCarousel: true,
    exploreLinkLabel: "Explore Services",
    exploreLinkHref: "/services?category=visa",
    items: [
      {
        id: "uae-dubai-tourist-visa",
        title: "UAE (Dubai) Tourist Visa",
        desc: "30-day & 60-day Dubai tourist e-visa filing, hotel/flight itinerary check & quick status updates.",
        serviceChargeText: "Service Charge: Depends on Case",
        icon: Plane,
        href: "/uae-dubai-tourist-visa",
        keywords: "uae dubai tourist visa 30 day 60 day e-visa itinerary",
      },
      {
        id: "usa-tourist-visa-b1-b2",
        title: "USA Tourist Visa (B1/B2)",
        desc: "Complete DS-160 filing, CGI/USTravelDocs profile setup, biometric & interview slot preparation.",
        serviceChargeText: "Service Charge: Depends on Case",
        icon: Plane,
        href: "/usa-tourist-visa-b1-b2",
        keywords: "usa tourist visa b1 b2 ds-160 cgi ustraveldocs biometric interview",
      },
      {
        id: "france-schengen-tourist-visa",
        title: "Schengen (Europe) Tourist Visa",
        desc: "France, Switzerland & multi-country Schengen tourist file preparation, cover letter & VFS appointment guidance.",
        serviceChargeText: "Service Charge: Depends on Case",
        icon: Globe2,
        href: "/france-schengen-tourist-visa",
        keywords: "schengen europe france switzerland tourist visa vfs cover letter",
      },
      {
        id: "oci-card-new-application",
        title: "OCI Card (New Application)",
        desc: "Overseas Citizen of India (OCI) registration, document checklist & Indian Mission / FRRO submission support.",
        serviceChargeText: "Service Charge: Depends on Case",
        icon: Landmark,
        href: "/oci-card-new-application",
        keywords: "oci card overseas citizen of india registration frro indian mission",
      },
      {
        id: "frro-services",
        title: "e-FRRO Services (India)",
        desc: "Foreigner registration, Indian visa extension, exit permit, visa conversion & Residential Permit updates.",
        serviceChargeText: "Service Charge: Depends on Case",
        icon: FileCheck2,
        href: "/frro-services",
        keywords: "frro e-frro foreigner registration visa extension exit permit residential permit",
      },
    ],
  },
  {
    id: "voter-id-services",
    title: "Voter ID Services",
    subtitle: "Explore Services",
    isCarousel: true,
    exploreLinkLabel: "Explore Services",
    exploreLinkHref: "/services?category=voter",
    items: [
      {
        id: "voter-id-new-application",
        title: "New Voter ID Card (Form 6)",
        desc: "First-time voter enrolment for 18+ Indian citizens (advance filing from age 17) with BLO tracking.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: OFFICIAL_ECI_PORTAL_URL,
        govtFeeLinkLabel: "Official ECI Portal",
        serviceChargeText: "Service Charge: ₹200",
        icon: UserPlus,
        href: "/voter-id-new-application",
        keywords: "new voter id card form 6 enrolment epic eci blo 18 17",
      },
      {
        id: "voter-id-correction",
        title: "Voter ID Correction (Form 8)",
        desc: "Fix name spelling, date of birth, photo, or father/husband name mismatches on your EPIC record.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: OFFICIAL_ECI_PORTAL_URL,
        govtFeeLinkLabel: "Official ECI Portal",
        serviceChargeText: "Depends on Case",
        icon: FileSignature,
        href: "/voter-id-correction",
        keywords: "voter id correction form 8 name dob photo father husband epic",
      },
      {
        id: "voter-id-address-shifting",
        title: "Voter ID Address Shifting (Form 8)",
        desc: "Transfer your voter registration to a new address within the same constituency or another city/state.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: OFFICIAL_ECI_PORTAL_URL,
        govtFeeLinkLabel: "Official ECI Portal",
        serviceChargeText: "Depends on Case",
        icon: MapPin,
        href: "/voter-id-address-shifting-same-constituency",
        keywords: "voter id address shifting transfer constituency form 8",
      },
      {
        id: "duplicate-replacement-voter-card",
        title: "Lost / Replacement Voter Card (EPIC)",
        desc: "Order a replacement physical PVC Voter ID card via Form 8 for lost, damaged, or mutilated cards.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: OFFICIAL_ECI_PORTAL_URL,
        govtFeeLinkLabel: "Official ECI Portal",
        serviceChargeText: "Depends on Case",
        icon: RefreshCw,
        href: "/duplicate-replacement-voter-card-lost-epic",
        keywords: "lost replacement duplicate voter card epic pvc form 8",
      },
      {
        id: "e-epic-download",
        title: "e-EPIC Digital Voter Card Download",
        desc: "Download your official QR-verified digital e-EPIC PDF via registered mobile OTP authentication.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: OFFICIAL_ECI_PORTAL_URL,
        govtFeeLinkLabel: "Official ECI Portal",
        serviceChargeText: "Depends on Case",
        icon: Download,
        href: "/e-epic-download-digital-voter-card",
        keywords: "e-epic digital voter card download pdf otp qr",
      },
    ],
  },
  {
    id: "gazette-services",
    title: "Gazette of India Services",
    subtitle: "Explore Services",
    isCarousel: true,
    exploreLinkLabel: "Explore Services",
    exploreLinkHref: "/services?category=gazette",
    items: [
      {
        id: "gazette-name-change-adult-major",
        title: "Gazette Name Change — Adult (Major)",
        desc: "Legal Central Gazette notification for full name change, affidavit, newspaper ad & file preparation.",
        govtFeeText: "₹1,100 min. (India) · ₹3,500 Abroad",
        govtFeeLink: OFFICIAL_GAZETTE_GUIDELINES_URL,
        govtFeeLinkLabel: "Official Govt Guidelines",
        serviceChargeText: "Service Charge: ₹2,999",
        icon: ScrollText,
        href: "/gazette-name-change-adult-major",
        keywords: "gazette name change adult major affidavit newspaper ad central notification",
      },
      {
        id: "minor-gazette-name-change",
        title: "Minor Gazette Name Change",
        desc: "Central Gazette name change for children below 18 via parent/guardian undertaking & proforma filing.",
        govtFeeText: "₹1,700 min. (India) · ₹5,100 Abroad",
        govtFeeLink: OFFICIAL_GAZETTE_GUIDELINES_URL,
        govtFeeLinkLabel: "Official Govt Guidelines",
        serviceChargeText: "Depends on Case",
        icon: Users,
        href: "/minor-gazette-name-change",
        keywords: "minor gazette name change child below 18 parent guardian proforma",
      },
      {
        id: "gazette-surname-change-adult",
        title: "Gazette Surname Change / Add / Remove",
        desc: "Add, remove, or adopt a new/maiden surname legally across passport, PAN & academic records.",
        govtFeeText: "₹1,100 min.",
        govtFeeLink: OFFICIAL_GAZETTE_GUIDELINES_URL,
        govtFeeLinkLabel: "Official Govt Guidelines",
        serviceChargeText: "Depends on Case",
        icon: FileSignature,
        href: "/gazette-surname-change-adult",
        keywords: "gazette surname change add remove maiden name last name",
      },
      {
        id: "gazette-public-notice",
        title: "Gazette Public Notice (Document Correction)",
        desc: "Official Public Notice in Gazette Part-IV for father, mother, spouse, or document name discrepancies.",
        govtFeeText: "₹1,400 min.",
        govtFeeLink: OFFICIAL_GAZETTE_GUIDELINES_URL,
        govtFeeLinkLabel: "Official Govt Guidelines",
        serviceChargeText: "Depends on Case",
        icon: Newspaper,
        href: "/gazette-public-notice",
        keywords: "gazette public notice part iv document correction father mother spouse discrepancy",
      },
      {
        id: "gazette-religion-change",
        title: "Gazette Religion / Gender Change",
        desc: "Central Gazette notification for legal change of religion or gender with prescribed undertaking & notice.",
        govtFeeText: "₹1,700 Religion · ₹1,400 Gender",
        govtFeeLink: OFFICIAL_GAZETTE_GUIDELINES_URL,
        govtFeeLinkLabel: "Official Govt Guidelines",
        serviceChargeText: "Depends on Case",
        icon: Scale,
        href: "/gazette-religion-change",
        keywords: "gazette religion gender change notification undertaking legal",
      },
    ],
  },
  {
    id: "msme-services",
    title: "Business & MSME (Udyam) Services",
    subtitle: "Explore Services",
    isCarousel: true,
    exploreLinkLabel: "Explore Services",
    exploreLinkHref: "/services?category=msme",
    items: [
      {
        id: "msme-udyam-registration",
        title: "MSME (Udyam) Registration",
        desc: "Paperless lifetime Udyam Registration Number (URN) & QR certificate with accurate NIC code selection.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: OFFICIAL_UDYAM_PORTAL_URL,
        govtFeeLinkLabel: "Official Udyam Portal",
        serviceChargeText: "Service Charge: ₹499",
        icon: Building2,
        href: "/msme-udyam-registration",
        keywords: "msme udyam registration urn qr certificate nic code business",
      },
      {
        id: "msme-certificate-reprint",
        title: "MSME Certificate Reprint",
        desc: "Retrieve and download your official QR-verified Udyam Registration Certificate PDF via OTP.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: OFFICIAL_UDYAM_PORTAL_URL,
        govtFeeLinkLabel: "Official Udyam Portal",
        serviceChargeText: "Service Charge: ₹199",
        icon: Download,
        href: "/msme-certificate-reprint",
        keywords: "msme udyam certificate reprint download pdf otp",
      },
      {
        id: "msme-udyam-update-correction",
        title: "MSME (Udyam) Update / Correction",
        desc: "Update business address, bank account, NIC activity codes, or unit/plant locations on your Udyam profile.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: OFFICIAL_UDYAM_PORTAL_URL,
        govtFeeLinkLabel: "Official Udyam Portal",
        serviceChargeText: "Depends on Case",
        icon: FileSignature,
        href: "/msme-udyam-update-correction",
        keywords: "msme udyam update correction address bank nic code plant unit",
      },
      {
        id: "udyam-assist-platform-uap",
        title: "Udyam Assist Platform (UAP) Registration",
        desc: "Registration guidance for Informal Micro Enterprises (IMEs) without PAN/GST for bank & priority lending.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: OFFICIAL_UDYAM_PORTAL_URL,
        govtFeeLinkLabel: "Official Udyam Portal",
        serviceChargeText: "Depends on Case",
        icon: Briefcase,
        href: "/udyam-assist-platform-uap-registration-informal-micro-enterprise",
        keywords: "uap udyam assist platform informal micro enterprise ime pan gst",
      },
      {
        id: "msme-samadhaan-delayed-payment",
        title: "MSME Samadhaan (Delayed Payment Guidance)",
        desc: "Filing & documentation assistance for Micro/Small enterprises pursuing overdue buyer payments via MSEFC/ODR.",
        govtFeeText: "₹0 (Free)",
        govtFeeLink: OFFICIAL_SAMADHAAN_PORTAL_URL,
        govtFeeLinkLabel: "Official Samadhaan Portal",
        serviceChargeText: "Depends on Case",
        icon: Scale,
        href: "/msme-samadhaan-delayed-payment-complaint-guidance",
        keywords: "msme samadhaan delayed payment msefc odr complaint overdue buyer",
      },
    ],
  },
  {
    id: "loc-legal-services",
    title: "Legal Assistance — LOC (Look Out Circular)",
    subtitle: "Explore Services",
    isCarousel: true,
    exploreLinkLabel: "Explore Services",
    exploreLinkHref: "/services?category=loc",
    items: [
      {
        id: "loc-check-guidance",
        title: "Look Out Circular (LOC) Check / Status Guidance",
        desc: "Honest guidance on checking LOC risk via court records & counsel — beware of fake paid online check sites.",
        serviceChargeText: "Service Charge: Depends on Case",
        icon: ShieldCheck,
        href: "/look-out-circular-loc-check-guidance",
        keywords: "loc look out circular check status risk court record immigration",
      },
      {
        id: "loc-removal-withdrawal",
        title: "LOC Removal / Withdrawal — Originating Agency",
        desc: "Structured documentation & advocate coordination for written LOC deletion requests after bail or closure.",
        serviceChargeText: "Service Charge: Depends on Case",
        icon: FileSignature,
        href: "/loc-removal-withdrawal-assistance",
        keywords: "loc removal withdrawal deletion originating agency bail closure",
      },
      {
        id: "loc-quashing-high-court-writ",
        title: "LOC Quashing / Suspension — High Court Writ",
        desc: "File preparation & counsel coordination for High Court Article 226 writs against indefinite or arbitrary LOCs.",
        serviceChargeText: "Service Charge: Depends on Case",
        icon: Scale,
        href: "/loc-quashing-high-court-writ",
        keywords: "loc quashing suspension high court writ article 226",
      },
      {
        id: "travel-permission-loc-suspension",
        title: "Travel Permission with Pending Case / LOC Suspension",
        desc: "Document readiness for trial court or High Court temporary travel clearance for job, medical, or family trips.",
        serviceChargeText: "Service Charge: Depends on Case",
        icon: Plane,
        href: "/travel-permission-pending-case-loc-suspension",
        keywords: "travel permission pending case loc suspension court clearance",
      },
      {
        id: "stopped-at-airport-loc",
        title: "Stopped at Airport due to LOC — Immediate Guidance",
        desc: "Immediate step-by-step response checklist if offloaded or detained at international airport immigration.",
        serviceChargeText: "Service Charge: Depends on Case",
        icon: ShieldAlert,
        href: "/stopped-at-airport-loc-what-to-do",
        keywords: "stopped at airport loc offloaded detained immigration emergency",
      },
    ],
  },
];

const STICKY_QUICK_FAQS = [
  {
    id: "private-consultancy",
    q: "Is this an official Government or MEA portal?",
    a: "No. The Passports Experts is an independent private consultancy (since 2011). Citizens can also file directly without assistance on passportindia.gov.in.",
  },
  {
    id: "tatkaal-3-13",
    q: "What is the Tatkaal 3-of-13 document rule?",
    a: "Tatkaal applicants must carry any 3 listed valid IDs/documents (such as Aadhaar, PAN, Voter ID, Driving Licence, or Bank Passbook) from MEA's 13-document schedule.",
  },
  {
    id: "govt-vs-consultancy-fees",
    q: "How do government fees differ from consultancy fees?",
    a: "Official Passport Seva fees (e.g., ₹2,500 Normal / ₹5,000 Tatkaal for 36-page adult booklets under G.S.R. 516(E) w.e.f. 1 July 2026) are paid directly to MEA, separate from optional private assistance.",
  },
  {
    id: "psk-visit",
    q: "Do I still need to visit the PSK or POPSK?",
    a: "Yes. Document pre-audit and online form preparation happen online or at our desk, while biometrics and live photo capture always require your personal PSK/POPSK visit.",
  },
];

const WHATSAPP_CHANNEL_HREF =
  "https://wa.me/917082942901?text=Hi%2C%20please%20add%20me%20to%20your%20WhatsApp%20Channel%20for%20govt%20policy%20and%20passport%20updates.";

interface HorizontalServiceCarouselProps {
  category: HubCategory;
  onSelectService: (serviceName: string) => void;
}

function HorizontalServiceCarousel({
  category,
  onSelectService,
}: HorizontalServiceCarouselProps) {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(category.items.length > 1);

  const totalSlides = category.items.length;

  const updateCarouselState = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft < maxScroll - 8);
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 14 : el.clientWidth * 0.86;
    if (step > 0 && totalSlides > 0) {
      const idx = Math.round(el.scrollLeft / step);
      setActiveSlide(Math.max(0, Math.min(totalSlides - 1, idx)));
    }
  };

  const scrollCarousel = (direction: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 14 : 320;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
    window.setTimeout(updateCarouselState, 320);
  };

  const scrollToSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
      setActiveSlide(index);
    }
  };

  return (
    <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-4 sm:p-5 shadow-xs space-y-4 overflow-hidden">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
        <h3 className="text-base sm:text-lg font-extrabold text-[#0B3A75]">
          {category.title}
        </h3>
        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            disabled={!canScrollPrev}
            aria-label={`Previous ${category.title} cards`}
            className="w-8 h-8 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] hover:border-[#0B3A75] text-[#0B3A75] flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            disabled={!canScrollNext}
            aria-label={`Next ${category.title} cards`}
            className="w-8 h-8 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] hover:border-[#0B3A75] text-[#0B3A75] flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div
          ref={carouselRef}
          tabIndex={0}
          role="region"
          aria-label={`${category.title} slider`}
          onScroll={updateCarouselState}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              scrollCarousel(1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              scrollCarousel(-1);
            }
          }}
          className="flex items-stretch gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-1 px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A75] rounded-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {category.items.map((item) => {
            const Icon = item.icon;

            if (item.isExploreMoreCard) {
              return (
                <article
                  key={item.id}
                  className="w-[86%] sm:w-[48%] lg:w-[42%] shrink-0 snap-start flex"
                >
                  <div className="w-full h-full rounded-2xl bg-[#0B3A75] border border-[#D4AF37] p-5 flex flex-col justify-between gap-4 text-white shadow-sm">
                    <div className="space-y-2.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F5D061]/15 border border-[#D4AF37]/60 text-[#F5D061] text-[10px] font-mono font-bold uppercase tracking-wider">
                        {item.exploreBadgeLabel || "All Services"}
                      </span>
                      <h4 className="text-lg font-extrabold text-white leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#E2E8F0] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <Link
                      href={item.href || "/services"}
                      className="mt-auto w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#F5D061] hover:bg-[#e5c051] text-[#071122] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>{item.ctaLabel || "View All Services →"}</span>
                    </Link>
                  </div>
                </article>
              );
            }

            const feeUrl = item.govtFeeLink || OFFICIAL_FEE_CHART_URL;
            const feeLinkLabel = item.govtFeeLinkLabel || "Official Fee Chart";

            return (
              <article
                key={item.id}
                className="group relative w-[86%] sm:w-[48%] lg:w-[42%] shrink-0 snap-start flex"
              >
                <div className="relative w-full h-full rounded-2xl bg-[#FFFFFF] hover:bg-[#F5F6F8]/60 border border-[#E2E8F0] hover:border-[#0B3A75] p-4 flex flex-col justify-between gap-3.5 transition-all">
                  {/* Stretched overlay link / button (keeps external link sibling — zero nested <a>) */}
                  {item.href ? (
                    <Link
                      href={item.href}
                      aria-label={item.title}
                      className="absolute inset-0 rounded-2xl z-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A75]"
                    />
                  ) : (
                    <button
                      type="button"
                      aria-label={item.title}
                      onClick={() => onSelectService(item.wizardKey || "minor")}
                      className="absolute inset-0 rounded-2xl z-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A75]"
                    />
                  )}

                  {/* Top Content */}
                  <div className="space-y-2.5 pointer-events-none">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className="service-icon-mesh w-9 h-9 rounded-xl text-[#0B2C5D] group-hover:border-[#D4A037]/50 flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h4 className="text-sm font-extrabold text-[#0B3A75] leading-snug group-hover:underline">
                          {item.title}
                        </h4>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#555555] group-hover:text-[#0B3A75] group-hover:translate-x-0.5 shrink-0 mt-1 transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-[#555555] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Separated Fee Blocks */}
                  <div className="relative z-10 mt-auto space-y-2 pt-2 border-t border-[#E2E8F0]">
                    {item.govtFeeText && (
                      <div className="rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] px-3 py-2 flex flex-col gap-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#475569]">
                          Official Govt Fee
                        </span>
                        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                          <span className="text-[11px] font-extrabold text-[#0F172A]">
                            {item.govtFeeText}
                          </span>
                          <a
                            href={feeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#0B3A75] underline hover:text-[#082B57] whitespace-nowrap"
                          >
                            <span>{feeLinkLabel}</span>
                            <ExternalLink className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {item.serviceChargeText && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#D4AF37]/60 text-[11px] font-extrabold text-[#0B3A75]">
                          {item.serviceChargeText}
                        </span>
                      )}
                      {item.secondaryLink && (
                        <Link
                          href={item.secondaryLink.href}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[11px] font-bold text-[#0B3A75] underline hover:text-[#082B57] whitespace-nowrap"
                        >
                          {item.secondaryLink.label}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Row: Left Pagination Dots + Right Explore All Services CTA */}
        <div className="flex items-center justify-between gap-3 pt-4">
          {category.items.length > 1 ? (
            <div
              className="flex items-center gap-1.5"
              aria-label={`${category.title} slide indicators`}
            >
              {category.items.map((slideItem, sIdx) => (
                <button
                  key={slideItem.id}
                  type="button"
                  onClick={() => scrollToSlide(sIdx)}
                  aria-label={`Go to slide ${sIdx + 1}: ${slideItem.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === sIdx
                      ? "w-6 bg-[#0B3A75]"
                      : "w-1.5 bg-[#CBD5E1] hover:bg-[#0B3A75]/50"
                  }`}
                />
              ))}
            </div>
          ) : (
            <div />
          )}

          <Link
            href={category.exploreLinkHref || "/services"}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0B3A75] hover:bg-[#082B57] border border-[#D4AF37]/70 text-[#F5D061] text-[11px] sm:text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Explore All Services →</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

interface HomepageQuickCardsGridProps {
  onSelectService: (serviceName: string) => void;
}

export default function HomepageQuickCardsGrid({
  onSelectService,
}: HomepageQuickCardsGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>(STICKY_QUICK_FAQS[0].id);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return HUB_CATEGORIES;
    return HUB_CATEGORIES.map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.desc.toLowerCase().includes(normalizedQuery) ||
          item.keywords.toLowerCase().includes(normalizedQuery) ||
          category.title.toLowerCase().includes(normalizedQuery)
      ),
    })).filter((category) => category.items.length > 0);
  }, [normalizedQuery]);

  const totalMatches = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories]
  );

  return (
    <section
      id="services"
      aria-label="Quick Passport and Citizen Services Directory"
      className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      {/* Section Title Header */}
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#F5F6F8] border border-[#E2E8F0] text-[11px] font-mono font-bold tracking-wider uppercase text-[#0B3A75] mb-2">
            QUICK SERVICE ACCESS
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-[#0B3A75] tracking-tight leading-tight">
            Quick Services &amp; Guide
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#555555]">
          Filter across Passport, PAN, Apostille, Visa, Voter ID, Gazette, MSME &amp; LOC services below.
        </p>
      </div>

      {/* 70 / 30 Two-Column Hub Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column (70%): Normal page scroll, Single Search + Sliding Categories */}
        <div className="lg:col-span-8 space-y-6">
          {/* Single Clean Category Filter Search */}
          <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-3 sm:p-4">
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-[#555555] absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                inputMode="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Passport, PAN, Apostille, Visa, Voter ID, Gazette, MSME, or LOC..."
                aria-label="Filter all services including LOC"
                className="w-full min-h-[44px] pl-10 pr-10 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] focus:border-[#0B3A75] focus:ring-2 focus:ring-[#0B3A75]/15 text-sm text-[#333333] placeholder:text-[#555555]/80 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2.5 p-1.5 rounded-lg text-[#555555] hover:text-[#0B3A75] hover:bg-[#F5F6F8] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
            {normalizedQuery && (
              <p className="text-[11px] font-medium text-[#555555] mt-2 pl-1">
                Showing <strong className="text-[#0B3A75]">{totalMatches}</strong>{" "}
                matching service{totalMatches === 1 ? "" : "s"} for &ldquo;{searchQuery.trim()}&rdquo;
              </p>
            )}
          </div>

          {/* Stacked Sliding Category Sections */}
          {filteredCategories.length > 0 ? (
            <div className="space-y-6">
              {filteredCategories.map((category, catIdx) => (
                <PortalReveal key={category.id} delayMs={catIdx * 45}>
                  <HorizontalServiceCarousel
                    category={category}
                    onSelectService={onSelectService}
                  />
                </PortalReveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F5F6F8] border border-[#E2E8F0] p-6 text-center space-y-3">
              <p className="text-sm font-bold text-[#0B3A75]">
                No matching services found for &ldquo;{searchQuery.trim()}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-4 py-2 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-white text-xs font-bold cursor-pointer transition-colors"
              >
                Reset Search Filter
              </button>
            </div>
          )}
        </div>

        {/* Right Column (30%): Sticky Utility Rail */}
        <aside
          aria-label="Policy Updates and Quick FAQs"
          className="lg:col-span-4 lg:sticky lg:top-[124px] self-start space-y-4"
        >
          {/* Card 1: WhatsApp Channel */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-5 shadow-xs space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F5F6F8] border border-[#E2E8F0] text-[#0B3A75] flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-[#0B3A75] leading-snug">
                  Stay Updated on Govt. Policy Changes
                </h3>
                <p className="text-xs text-[#555555] leading-relaxed">
                  Get instant alerts on MEA passport circulars, Tatkaal rules, and PSK slot openings.
                </p>
              </div>
            </div>

            <a
              href={WHATSAPP_CHANNEL_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-[#0B3A75] hover:bg-[#082B57] text-[#FFFFFF] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Join WhatsApp Channel</span>
            </a>
          </div>

          {/* Card 2: Quick FAQs */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#0B3A75] shrink-0" aria-hidden="true" />
                <h3 className="text-base font-extrabold text-[#0B3A75]">Quick FAQs</h3>
              </div>
              <Link
                href="/faqs"
                className="text-xs font-bold text-[#0B3A75] hover:underline shrink-0"
              >
                All FAQs →
              </Link>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {STICKY_QUICK_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-2.5 first:pt-1 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full flex items-start justify-between gap-2 text-left cursor-pointer group focus:outline-none"
                    >
                      <span className="text-xs sm:text-[13px] font-bold text-[#0B3A75] group-hover:underline leading-snug">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#555555] shrink-0 mt-0.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0B3A75]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr] opacity-100 mt-1.5" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-xs text-[#555555] leading-relaxed">{faq.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

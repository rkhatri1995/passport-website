import React from "react";
import { Metadata } from "next";
import SonipatDocumentPageClient, {
  type SonipatDocumentPageData,
} from "@/components/SonipatDocumentPageClient";
import {
  BASE_URL,
  LOGO_URL,
  SUPPORT_PHONE,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
} from "@/lib/jsonLd";

const PAGE_PATH = "/sonipat/newborn-baby-aadhaar-card";
const PAGE_URL = `${BASE_URL}${PAGE_PATH}`;

export const metadata: Metadata = {
  title:
    "Newborn Baby Aadhaar Card (Baal Aadhaar) in Sonipat | Documents & Process",
  description:
    "Apply for a Newborn Baby Aadhaar Card (Baal Aadhaar for children under 5) in Sonipat. No biometrics needed until age 5 — hospital birth certificate, parent Aadhaar checklist & local desk support.",
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title:
      "Newborn Baby Aadhaar Card (Baal Aadhaar) in Sonipat | The Passports Experts",
    description:
      "Complete Baal Aadhaar guidance in Sonipat for newborns and children under 5: hospital birth certificate check, parent Aadhaar authentication, and zero-biometrics rule.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const BAAL_AADHAAR_DATA: SonipatDocumentPageData = {
  badgeText: "SONIPAT ESSENTIAL DOCUMENTS • BAAL AADHAAR",
  breadcrumbLabel: "Newborn Baby Aadhaar Card",
  h1: "Newborn Baby Aadhaar Card (Baal Aadhaar) in Sonipat",
  subtitle:
    "Fast, error-free document preparation for Blue Baal Aadhaar (under 5 years) in Sonipat. No fingerprint or iris biometrics are required until age 5—we audit your baby's birth certificate and parent Aadhaar details so every spelling matches future passport records.",
  localLine:
    "Walk-in guidance beside Model Town Post Office & POPSK Sonipat, serving all HUDA Sectors, Rai, Kundli, Murthal & Ganaur.",
  whatsappText:
    "Hi, I need assistance with a Newborn Baby Aadhaar Card (Baal Aadhaar) in Sonipat.",
  highlights: [
    {
      title: "ELIGIBILITY AGE",
      value: "Newborn to Under 5 Years",
      desc: "Issued as the Blue Baal Aadhaar Card linked digitally to one parent's active UIDAI Aadhaar number.",
    },
    {
      title: "BIOMETRICS RULE",
      value: "No Biometrics Until Age 5",
      desc: "Only the baby's facial photograph is taken. Zero fingerprints or iris scans are required before the child turns 5.",
    },
    {
      title: "LOCAL SONIPAT AUDIT",
      value: "Model Town Walk-In Desk",
      desc: "We verify Haryana CRS birth certificate & parent name spellings before enrollment so future child passport filings face zero holds.",
    },
  ],
  tracksTitle: "How Baal Aadhaar Works (Under 5 vs. Age 5+)",
  tracksSubtitle:
    "UIDAI exempts children below 5 years from biometric capture—one parent authenticates the child's enrollment with their own biometrics.",
  tracks: [
    {
      label: "Blue Baal Aadhaar (0–5 Years)",
      badge: "NO CHILD BIOMETRICS",
      timeline: "Facial Photo + Parent Auth",
      summary:
        "Ideal immediately after hospital discharge or once the Haryana Municipal/CRS Birth Certificate is issued.",
      points: [
        "Only a live photograph of the baby is captured at the Aadhaar center.",
        "No fingerprints or iris scans are collected from infants or toddlers.",
        "Father or Mother authenticates using their own Aadhaar & biometrics.",
        "Child's Baal Aadhaar remains linked to the parent's Aadhaar until age 5.",
      ],
    },
    {
      label: "Mandatory Biometric Updates (Age 5 & 15)",
      badge: "FUTURE COMPLIANCE",
      timeline: "Updated Free at Ages 5 & 15",
      summary:
        "When the child completes 5 years (and again at 15 years), fingerprints, iris scans, and a fresh photo must be updated.",
      points: [
        "Full biometric capture (10 fingerprints + 2 iris + photo) activates at age 5.",
        "Second mandatory biometric update happens at age 15.",
        "Matching initials & surname on Birth Certificate + Aadhaar prevents passport delays.",
        "Our Sonipat desk also helps align baby's Aadhaar for Minor Fresh Passport.",
      ],
    },
  ],
  checklistTitle: "Required Documents for Newborn Aadhaar in Sonipat",
  checklistSubtitle:
    "Bring original copies for smooth counter verification; our desk pre-checks all spellings via WhatsApp first.",
  checklist: [
    {
      title: "Birth Certificate / Hospital Slip",
      detail:
        "Haryana CRS Birth Certificate (or official hospital discharge summary / birth slip for newborns where certificate is pending).",
      tag: "MANDATORY",
    },
    {
      title: "Parent's Original Aadhaar Card",
      detail:
        "Original Aadhaar card of either Mother or Father. The authenticating parent must accompany the child to provide biometric confirmation.",
      tag: "MANDATORY",
    },
    {
      title: "Parent's Registered Mobile Number",
      detail:
        "Active mobile number linked to the authenticating parent's Aadhaar for OTP confirmation and e-Aadhaar download tracking.",
      tag: "OTP / TRACKING",
    },
    {
      title: "Current Address Proof (If Needed)",
      detail:
        "Child's address is auto-inherited from the authenticating parent's Aadhaar. Update parent's address first if recently relocated to Sonipat.",
      tag: "ADDRESS SYNC",
    },
  ],
  rulesTitle: "Prevent Newborn Passport & School Admission Mismatches",
  rulesSubtitle:
    "Most delays for Minor Passports happen when hospital slips, CRS Birth Certificates, and Baal Aadhaar spellings differ.",
  rules: [
    "Keep the child's full First, Middle, and Last Name identical across the Haryana CRS Birth Certificate and Baal Aadhaar.",
    "Verify both parents' full names (no missing middle names or extra initials) on the Birth Certificate before Aadhaar enrollment.",
    "Ensure the Sonipat residential address on the authenticating parent's Aadhaar is current if applying for a Minor Passport immediately after.",
    "Carry original documents rather than blurred phone printouts; zero biometric failure occurs for infants since only a photo is required.",
  ],
  faqs: [
    {
      q: "Are fingerprints or eye scans needed for a Newborn Baby Aadhaar Card?",
      a: "No. For children under 5 years old, UIDAI does not capture fingerprints or iris biometrics. Only a facial photograph of the baby is taken, and either the mother or father authenticates the enrollment using their own Aadhaar and biometrics.",
    },
    {
      q: "What documents are mandatory for Baal Aadhaar in Sonipat?",
      a: "You need the child's Haryana Birth Certificate (or hospital discharge/birth slip for a newborn), the original Aadhaar card of either parent, and an active mobile number. The child's address automatically links to the authenticating parent's Aadhaar address.",
    },
    {
      q: "Does a newborn's Aadhaar need to be updated later?",
      a: "Yes. Once the child turns 5 years old—and again at age 15—a mandatory biometric update (fingerprints, iris scan, and fresh photograph) is required to keep the Aadhaar active.",
    },
    {
      q: "Do we need Baal Aadhaar before applying for a Newborn / Minor Passport in Sonipat?",
      a: "While a Minor Passport requires the Birth Certificate and parents' passports (plus Annexure D), having a matching Baal Aadhaar makes residential address linkage, school records, and future renewals seamless. Send your documents on WhatsApp (+91-70829-42901) for a combined audit.",
    },
  ],
  crossLinks: [
    {
      href: "/fresh-passport-india",
      eyebrow: "MINOR & INFANT PASSPORT",
      title: "Fresh & Newborn Passport Guide",
      desc: "Planning international travel soon? Check Annexure D rules, 5-year minor validity & POPSK checklist.",
    },
    {
      href: "/book-call",
      eyebrow: "10-MIN EXPERT CALL",
      title: "Book a Consultation Call",
      desc: "1st 10-minute Google Meet consultation is FREE — verify baby birth certificate & Aadhaar alignment.",
    },
    {
      href: "/sonipat/marriage-certificate",
      eyebrow: "FAMILY DOCUMENTS SONIPAT",
      title: "Marriage Certificate Registration",
      desc: "Need spouse name addition or family documentation in Sonipat? View normal & urgent rules.",
    },
  ],
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Sonipat Hub", path: "/passport-agent-sonipat" },
  { name: "Newborn Baby Aadhaar Card", path: PAGE_PATH },
]);

const faqSchema = getFaqJsonLd(BAAL_AADHAAR_DATA.faqs);

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Newborn Baby Aadhaar Card (Baal Aadhaar) Assistance in Sonipat",
  serviceType: "Baal Aadhaar & Birth Certificate Document Pre-Audit",
  provider: {
    "@type": "LocalBusiness",
    name: "The Passports Experts — Sonipat HQ",
    telephone: SUPPORT_PHONE,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town",
      addressLocality: "Sonipat",
      addressRegion: "Haryana",
      postalCode: "131001",
      addressCountry: "IN",
    },
  },
  areaServed: "Sonipat, Haryana",
  url: PAGE_URL,
};

export default function SonipatNewbornAadhaarPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SonipatDocumentPageClient data={BAAL_AADHAAR_DATA} />
    </>
  );
}

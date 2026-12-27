import React from "react";
import type { Metadata } from "next";
import LegalDocumentLayout, { type LegalSectionBlock } from "@/components/LegalDocumentLayout";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/privacy-policy`;

export const metadata: Metadata = {
  title: "Privacy Policy | The Passports Experts",
  description:
    "DPDP-aligned privacy policy explaining how The Passports Experts collects, uses, protects, and deletes client documents and contact details.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Privacy Policy | The Passports Experts",
    description:
      "How personal details and verification documents are handled, protected, and deleted upon request at The Passports Experts.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy-policy" },
]);

const SECTIONS: LegalSectionBlock[] = [
  {
    heading: "1. Overview & DPDP Act Alignment",
    paragraphs: [
      "The Passports Experts respects your personal privacy and processes personal information in alignment with India's Digital Personal Data Protection (DPDP) Act principles—collecting only what is necessary for the documentation assistance you explicitly request.",
    ],
  },
  {
    heading: "2. Information & Documents We Collect",
    paragraphs: [
      "When you submit an inquiry, book a consultation call, or request application assistance, we may collect:",
    ],
    bullets: [
      "Basic contact information: full name, phone / WhatsApp number, email address, and preferred city or POPSK/PSK jurisdiction.",
      "Application details you voluntarily share: demographic information needed to prepare online forms, appointment preferences, and case notes.",
      "Supporting documents you submit for pre-audit or form filing (such as copies of Aadhaar, PAN, birth certificate, marksheets, or supporting affidavits).",
    ],
  },
  {
    heading: "3. Purpose of Processing & Limited Sharing With Consent",
    paragraphs: [
      "Your details and documents are used strictly to verify eligibility, check character consistency across records, prepare requested online forms or annexures, schedule consultation calls, and communicate application updates with you.",
      "We do NOT sell, rent, or trade client personal data or documents to third-party marketers. Documents and personal inputs are entered or shared only with your explicit consent where required to submit your requested application on official government portals (such as passportindia.gov.in) or to send consultation calendar invites.",
    ],
  },
  {
    heading: "4. Data Security, Retention & Deletion Rights",
    paragraphs: [
      "We retain shared document copies only for as long as required to complete your active application support or meet basic statutory accounting records.",
      "At any time after completion or cancellation of your inquiry, you may request permanent deletion or correction of your shared files, chat documents, or contact records by messaging us on WhatsApp at 7082942901 or emailing infotech@thepassportsexperts.com. Verified deletion requests are acted upon promptly.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LegalDocumentLayout
        currentPath="/privacy-policy"
        title="Privacy Policy"
        subtitle="How The Passports Experts collects, uses, safeguards, and deletes personal details and application documents in line with Indian DPDP principles."
        calloutTitle="Consent-Based Document Handling"
        calloutBody="Documents shared for pre-audit or form preparation are never sold to third parties, are submitted only to requested official portals with your consent, and can be deleted upon request via WhatsApp (7082942901) or email."
        sections={SECTIONS}
      />
    </>
  );
}

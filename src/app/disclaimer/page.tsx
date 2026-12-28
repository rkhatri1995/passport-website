import React from "react";
import type { Metadata } from "next";
import LegalDocumentLayout, { type LegalSectionBlock } from "@/components/LegalDocumentLayout";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/disclaimer`;

export const metadata: Metadata = {
  title: "Disclaimer | The Passports Experts",
  description:
    "Important non-affiliation and scope disclaimer for The Passports Experts, an independent private documentation consultancy in Sonipat, Haryana.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Disclaimer | The Passports Experts",
    description:
      "Independent private documentation consultancy disclaimer regarding MEA, Passport Seva, UIDAI, Income Tax, and ECI portals.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Disclaimer", path: "/disclaimer" },
]);

const SECTIONS: LegalSectionBlock[] = [
  {
    heading: "1. Independent Private Documentation Consultancy",
    paragraphs: [
      "The Passports Experts is an independent private documentation, pre-audit, and application assistance consultancy. We are NOT a government office, statutory authority, or authorized nodal franchise of any Ministry or Government department.",
      "Specifically, we are not affiliated with, endorsed by, or connected to the Ministry of External Affairs (MEA), Passport Seva (passportindia.gov.in), the Unique Identification Authority of India (UIDAI), the Income Tax Department (NSDL / Protean / UTIITSL), or the Election Commission of India (ECI).",
    ],
  },
  {
    heading: "2. Option to Apply Directly on Official Portals",
    paragraphs: [
      "Every Indian citizen has the full right to prepare and submit passport, Aadhaar, PAN, Voter ID, or civil certificate applications directly through official government portals—including passportindia.gov.in—without paying any private consultancy fee.",
      "Our assistance is strictly optional and is opted into by clients seeking document matching checks, annexure formatting, and guided online form preparation.",
    ],
  },
  {
    heading: "3. No Guarantee of Approval, Slots, Verification, or Timelines",
    paragraphs: [
      "While we audit forms and supporting records diligently to help minimize avoidable clerical errors before counter submission, we make no guarantee regarding:",
    ],
    bullets: [
      "Final approval, grant, printing, or dispatch of any passport, PCC, Apostille, PAN, Aadhaar, or civil certificate.",
      "Availability of specific PSK / POPSK appointment dates or Tatkaal quota slots released by government servers.",
      "Outcomes or turnaround speed of Police Verification (Pre-PV or Post-PV) or counter verification by Passport Granting Officers.",
      "Exact delivery timelines, which remain solely within the statutory jurisdiction of the relevant government authority.",
    ],
  },
  {
    heading: "4. Accuracy of Information",
    paragraphs: [
      "Guides, checklists, and fee references published on this website are prepared for general informational guidance based on publicly available circulars. Statutory rules, annexure formats, and portal charges may change at any time per official MEA or government notifications, which always supersede informational summaries on this site.",
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LegalDocumentLayout
        currentPath="/disclaimer"
        title="Disclaimer"
        subtitle="Non-affiliation statement, government authority boundaries, and service limitation disclosures for The Passports Experts."
        calloutTitle="Private Consultancy Notice"
        calloutBody="The Passports Experts is a private consultancy not affiliated with MEA, Passport Seva (passportindia.gov.in), UIDAI, Income Tax, or ECI. You may apply directly on official government portals at any time."
        sections={SECTIONS}
      />
    </>
  );
}

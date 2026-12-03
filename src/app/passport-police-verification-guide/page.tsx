import React from "react";
import { Metadata } from "next";
import PoliceVerificationClient from "@/components/PoliceVerificationClient";
import { POLICE_VERIFICATION_DATA } from "@/data/knowledgeHub";
import {
  BASE_URL,
  LOGO_URL,
  getGenericServiceJsonLd,
  getFaqJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/passport-police-verification-guide`;

export const metadata: Metadata = {
  title: "Passport Police Verification Guide India | Pre-PV vs. Post-PV & ARN Tracking",
  description:
    "Understand Pre-Police Verification vs. Post-PV (Tatkaal), documents required during home or Thana inspection, and how to track your 15-character File Number / ARN.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Passport Police Verification & ARN Tracking Guide | The Passport Experts",
    description:
      "Clear walkthrough of India's passport police verification rules, neighbor witnesses, and RPO hold resolution.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passport Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const serviceSchema = getGenericServiceJsonLd({
  path: "/passport-police-verification-guide",
  name: "Passport Police Verification & RPO Hold Clearance Assistance",
  serviceType: "Police Verification Compliance & File Hold Resolution",
  description:
    "Guidance for Pre-PV, Post-PV, address discrepancy clearance, and RPO adverse police report resolution across India.",
});

const faqSchema = getFaqJsonLd(POLICE_VERIFICATION_DATA.faqs);
const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Resources", path: "/passport-annexures" },
  { name: "Police Verification Guide", path: "/passport-police-verification-guide" },
]);

export default function PassportPoliceVerificationGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PoliceVerificationClient />
    </>
  );
}

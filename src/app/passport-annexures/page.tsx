import React from "react";
import { Metadata } from "next";
import AnnexuresHubClient from "@/components/AnnexuresHubClient";
import {
  BASE_URL,
  LOGO_URL,
  getGenericServiceJsonLd,
  getFaqJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/passport-annexures`;

export const metadata: Metadata = {
  title: "Indian Passport Annexures Guide (C, D, E, F, G, H, J) | Format & Rules",
  description:
    "Complete directory of official Passport Seva annexures in India: Annexure J (Spouse Joint Declaration), Annexure D & C (Minors), Annexure F (Lost Passport), and NOC G/H.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Indian Passport Annexures Hub (C to J) | The Passport Experts",
    description:
      "Plain-English guide to every MEA Passport Seva declaration and affidavit format.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passport Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const serviceSchema = getGenericServiceJsonLd({
  path: "/passport-annexures",
  name: "Passport Annexures & Affidavit Drafting Services",
  serviceType: "Passport Declaration & Affidavit Preparation",
  description:
    "Preparation and pre-audit of Annexure C, D, E, F, G, H, and J declarations for Indian passport applications.",
});

const faqSchema = getFaqJsonLd([
  {
    q: "Do all passport annexures need to be printed on non-judicial stamp paper?",
    a: "No. Most current Passport Seva declarations—including Annexure C, Annexure D, Annexure E, and Annexure J—are submitted on plain white A4 paper with self-attestation.",
  },
  {
    q: "Which annexure is needed to add a spouse's name without a Marriage Certificate?",
    a: "You need Annexure J (Joint Declaration in lieu of Marriage Certificate), signed by both husband and wife with a joint photograph.",
  },
]);

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Passport Annexures", path: "/passport-annexures" },
]);

export default function PassportAnnexuresPage() {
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
      <AnnexuresHubClient />
    </>
  );
}

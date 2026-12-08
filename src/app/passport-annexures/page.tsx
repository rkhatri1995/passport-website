import React from "react";
import { Metadata } from "next";
import AnnexuresHubClient from "@/components/AnnexuresHubClient";
import {
  BASE_URL,
  LOGO_URL,
  getGenericServiceJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/passport-annexures`;

export const metadata: Metadata = {
  title: "Indian Passport Annexures Guide (C, D, E, F, G, H, J) | Format & Rules",
  description:
    "Complete directory of official Passport Seva annexures in India: Annexure J (Spouse Joint Declaration), Annexure D & C (Minors), Annexure F (Lost Passport), and NOC G/H.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Indian Passport Annexures Hub (C to J) | The Passports Experts",
    description:
      "Plain-English guide to every MEA Passport Seva declaration and affidavit format.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AnnexuresHubClient />
    </>
  );
}

import React from "react";
import { Metadata } from "next";
import AnnexureJClient from "@/components/AnnexureJClient";
import { ANNEXURE_J_DATA } from "@/data/knowledgeHub";
import {
  BASE_URL,
  LOGO_URL,
  getGenericServiceJsonLd,
  getFaqJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/passport-annexure-j`;

export const metadata: Metadata = {
  title: "Passport Annexure J Form Guide | Joint Declaration by Spouse in India",
  description:
    "Step-by-step guide to Annexure J (Joint Declaration in lieu of Marriage Certificate) for adding a spouse's name or post-marriage updates in an Indian passport.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Passport Annexure J Form Guide | Joint Declaration by Spouse",
    description:
      "Learn who needs Annexure J, how to sign the joint photograph, required supporting proofs, and common PSK rejection mistakes.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passport Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const serviceSchema = getGenericServiceJsonLd({
  path: "/passport-annexure-j",
  name: "Annexure J Joint Declaration Assistance",
  serviceType: "Passport Annexure & Spouse Declaration Drafting",
  description:
    "Form-filling assistance, spelling audit, and pre-verification for Passport Annexure J (Joint Declaration in lieu of Marriage Certificate).",
});

const faqSchema = getFaqJsonLd(ANNEXURE_J_DATA.faqs);
const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Passport Annexures", path: "/passport-annexures" },
  { name: "Annexure J", path: "/passport-annexure-j" },
]);

export default function PassportAnnexureJPage() {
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
      <AnnexureJClient />
    </>
  );
}

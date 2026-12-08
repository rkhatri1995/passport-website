import React from "react";
import { Metadata } from "next";
import ChecklistHubClient from "@/components/ChecklistHubClient";
import {
  BASE_URL,
  LOGO_URL,
  getGenericServiceJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/passport-document-checklist`;

export const metadata: Metadata = {
  title: "Indian Passport Document Checklist | Fresh, Renewal, Minor, Tatkaal & ECNR",
  description:
    "Filterable Passport Seva document checklist for India: Fresh Adult, Renewal/Re-issue, Minor (<18), Tatkaal 3-of-13 rule, and Non-ECR (ECNR) eligibility.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Indian Passport Document Checklist | The Passports Experts",
    description:
      "Verify required address, identity, DOB, and Non-ECR documents before your PSK appointment.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const serviceSchema = getGenericServiceJsonLd({
  path: "/passport-document-checklist",
  name: "Passport Document Verification & Checklist Audit",
  serviceType: "Passport Documentation Pre-Audit",
  description:
    "Pre-verification of Aadhaar, PAN, 10th certificate, birth certificate, and Tatkaal 3-of-13 proofs across India.",
});

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Resources", path: "/passport-annexures" },
  { name: "Document Checklist", path: "/passport-document-checklist" },
]);

export default function PassportDocumentChecklistPage() {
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
      <ChecklistHubClient />
    </>
  );
}

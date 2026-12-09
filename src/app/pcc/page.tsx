import React from "react";
import { Metadata } from "next";
import PccHubClient from "@/components/PccHubClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/pcc`;

export const metadata: Metadata = {
  title:
    "Police Clearance Certificate (PCC) — Official Guidelines & Document Checklist",
  description:
    "Read the official MEA Police Clearance Certificate (PCC) guidelines, 17 ECR countries checklist, Non-ECR & Dependent Family rules, and Indians Abroad requirements in English or Hindi.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Police Clearance Certificate (PCC) — Official Guidelines | The Passports Experts",
    description:
      "Complete MEA Police Clearance Certificate (PCC) eligibility, ECR vs Non-ECR document checklist, and dependent/abroad applicant rules in English & Hindi.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "PCC Guidelines", path: "/pcc" },
]);

export default function PccPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PccHubClient />
    </>
  );
}

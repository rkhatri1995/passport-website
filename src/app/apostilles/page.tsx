import React from "react";
import { Metadata } from "next";
import ApostillesHubClient from "@/components/ApostillesHubClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/apostilles`;

export const metadata: Metadata = {
  title:
    "Attestation / Apostille — Official MEA Guidelines & Fee Structure",
  description:
    "Read official MEA guidelines for Hague Apostille, Normal Attestation, e-Sanad, RAC authentication, authorized outsource centres, decentralized RPOs, and fee structure in English or Hindi.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Attestation / Apostille — Official MEA Guidelines | The Passports Experts",
    description:
      "Complete MEA Consular Services guidelines for Apostille & Normal Attestation, authorized outsource service providers, 16 decentralized RPOs, and official fees in English & Hindi.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Apostilles", path: "/apostilles" },
]);

export default function ApostillesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ApostillesHubClient />
    </>
  );
}

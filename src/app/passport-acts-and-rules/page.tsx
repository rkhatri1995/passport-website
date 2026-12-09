import React from "react";
import { Metadata } from "next";
import ActsRulesHubClient from "@/components/ActsRulesHubClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/passport-acts-and-rules`;

export const metadata: Metadata = {
  title: "Indian Passport Acts & Rules | Act 1967, Rules 1980, G.S.R. Circulars",
  description:
    "Read the Passports Act 1967, Passports Rules 1980, G.S.R. 570(E) criminal case rules, DOB proof amendments (2025), and 2026 Fee revisions in English or Hindi.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Indian Passport Acts & Rules | The Passports Experts",
    description:
      "Browse all 8 Indian Passport Acts, Rules, and MEA Gazette notifications directly on the website in English or Hindi.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Passport Acts & Rules", path: "/passport-acts-and-rules" },
]);

export default function PassportActsAndRulesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ActsRulesHubClient />
    </>
  );
}

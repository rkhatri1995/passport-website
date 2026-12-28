import React from "react";
import type { Metadata } from "next";
import ChargesPageClient from "@/components/ChargesPageClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/charges`;

export const metadata: Metadata = {
  title: "Consultancy Charges & Passport Fees (2026) | The Passports Experts",
  description:
    "Transparent consultancy service charges separated cleanly from official government fees (Gazette G.S.R. 516(E) w.e.f. 1 July 2026) across Passport, PCC, Apostille, Gazette, Aadhaar, PAN, Voter ID & Haryana certificates.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Consultancy Charges & Passport Fees | The Passports Experts",
    description:
      "Clear side-by-side separation of official government portal fees (G.S.R. 516(E)) from private consultancy assistance charges.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Charges & Fees", path: "/charges" },
]);

export default function ChargesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ChargesPageClient />
    </>
  );
}

import React from "react";
import type { Metadata } from "next";
import ChargesPageClient from "@/components/ChargesPageClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/charges`;

export const metadata: Metadata = {
  title: "Consultancy Charges & Passport Fees | The Passports Experts",
  description:
    "Transparent consultancy fee breakdown (Normal ₹499, Tatkaal ₹999, Pay After Work) separated clearly from official Ministry of External Affairs government passport fees.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Consultancy Charges & Passport Fees | The Passports Experts",
    description:
      "Clear separation of private consultancy fees from official Passport Seva statutory fees.",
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

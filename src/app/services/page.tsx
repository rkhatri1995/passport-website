import React from "react";
import { Metadata } from "next";
import ServicesPageClient from "@/components/ServicesPageClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/services`;

export const metadata: Metadata = {
  title: "Our Services | Passport, Tatkaal & Documentation Consultancy",
  description:
    "Explore Our Services at The Passports Experts India: Fresh Passport, Tatkaal Fast-Track, Renewal, Lost/Damaged booklets, PAN/Aadhaar corrections, and Official Documentation.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Our Services | The Passports Experts",
    description:
      "Pan-India Passport Services, Tatkaal pre-checks, Government Official Document Services, Apostilles, and PCC.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServicesPageClient />
    </>
  );
}

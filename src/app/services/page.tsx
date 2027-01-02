import React, { Suspense } from "react";
import { Metadata } from "next";
import ServicesDirectoryClient from "@/components/ServicesDirectoryClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/services`;

export const metadata: Metadata = {
  title: "All 179 Services — Passport, PAN, Apostille, Visa, Voter ID, Gazette, MSME & LOC | The Passports Experts",
  description:
    "Unified directory of 179 All-India documentation services: Passport (62), PAN Card (29), MEA Apostille (13), Visa & FRRO (30), Voter ID (17), Gazette of India (14), MSME Udyam (9), and LOC (5). Pay After Work.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "All 179 Services | The Passports Experts",
    description:
      "Browse Passport, PAN Card, MEA Apostille, Visa & FRRO, Voter ID, Gazette of India, Business MSME (Udyam), and LOC assistance across India.",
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
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center p-8 text-sm font-bold text-[#0B3A75]">
            Loading all 179 services...
          </div>
        }
      >
        <ServicesDirectoryClient />
      </Suspense>
    </>
  );
}

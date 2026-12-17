import React from "react";
import { Metadata } from "next";
import BookCallPageClient from "@/components/BookCallPageClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/book-call`;

export const metadata: Metadata = {
  title: "Book a 10-Minute Call | Passport, PCC & Apostille Consultation",
  description:
    "Book a 10-minute Google Meet consultation with The Passports Experts (1st call FREE) for Fresh Passport, Renewal, Tatkaal, PCC, or MEA Apostille support across India.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Book a 10-Minute Call | The Passports Experts",
    description:
      "Pick a live 10-minute IST slot and get an instant Google Meet link for your passport & documentation query.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Book a Call", path: "/book-call" },
]);

export default function BookCallPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BookCallPageClient />
    </>
  );
}

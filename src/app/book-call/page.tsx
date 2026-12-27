import React from "react";
import { Metadata } from "next";
import BookCallPageClient from "@/components/BookCallPageClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/book-call`;

export const metadata: Metadata = {
  title: "Book a 30-Minute Call | Passport, PCC & Apostille Consultation",
  description:
    "First call FREE with The Passports Experts — ask anything about passport or documentation. Next calls ₹100 only for 30 minutes. Pay After Work: pay our consultancy after your government form is filled and government payment is done.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Book a 30-Minute Call | The Passports Experts",
    description:
      "Pick a live 30-minute IST slot and get an instant Google Meet link for your passport & documentation query.",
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

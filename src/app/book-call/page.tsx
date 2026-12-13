import React from "react";
import { Metadata } from "next";
import BookCallPageClient from "@/components/BookCallPageClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/book-call`;

export const metadata: Metadata = {
  title: "Book a Direct Call | Passport, PCC & Apostille Consultation",
  description:
    "Schedule a direct phone consultation call with The Passports Experts via Calendly for Fresh Passport, Renewal, Tatkaal, PCC, or MEA Apostille support across India.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Book a Direct Call | The Passports Experts",
    description:
      "Pick a convenient IST time slot to speak directly with a passport & documentation specialist.",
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

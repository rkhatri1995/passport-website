import React from "react";
import { Metadata } from "next";
import FeesGuideClient from "@/components/FeesGuideClient";
import {
  BASE_URL,
  LOGO_URL,
  getGenericServiceJsonLd,
  getFaqJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/passport-fees-india`;

export const metadata: Metadata = {
  title: "Indian Passport Fees Structure (2026) | Normal vs. Tatkaal, 36p & 60p, Minor & PCC",
  description:
    "Updated Indian passport fee table and quick estimator: Normal vs. Tatkaal fees, 36-page vs. 60-page booklets, Minor passports, Lost/Damaged replacement, and PCC.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Indian Passport Fees Structure | The Passport Experts",
    description:
      "Compare Normal and Tatkaal fees for 36-page, 60-page, Minor, Lost/Damaged passports, and PCC in India.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passport Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const serviceSchema = getGenericServiceJsonLd({
  path: "/passport-fees-india",
  name: "Indian Passport Fee Advisory & Slot Booking",
  serviceType: "Passport Application & Fee Filing Assistance",
  description:
    "Transparent statutory fee guidance and PSK slot booking for Normal, Tatkaal, Minor, Lost, and PCC applications in India.",
});

const faqSchema = getFaqJsonLd([
  {
    q: "How much extra does a Tatkaal passport cost compared to Normal?",
    a: "Tatkaal adds a ₹2,500 priority surcharge on top of the standard Normal booklet fee.",
  },
  {
    q: "Is the Passport Seva fee refundable if my application is rejected?",
    a: "No, statutory Passport Seva fees are non-refundable once paid.",
  },
]);

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Resources", path: "/passport-annexures" },
  { name: "Passport Fees India", path: "/passport-fees-india" },
]);

export default function PassportFeesIndiaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FeesGuideClient />
    </>
  );
}

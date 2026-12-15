import React from "react";
import { Metadata } from "next";
import GeneralFaqsPageClient from "@/components/GeneralFaqsPageClient";
import { DETAILED_FAQ_SCHEMA_ITEMS } from "@/data/detailedFaqs";
import { BASE_URL, LOGO_URL, getFaqJsonLd, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/faqs`;

export const metadata: Metadata = {
  title: "Passport & Document FAQs — Complete Guide | The Passports Experts",
  description:
    "Complete guide to Indian Passport & Document FAQs: Tatkaal 3-of-13 rules, name/address corrections, POPSK appointments, police verification, minor & lost passport re-issue.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Passport & Document FAQs — Complete Guide | The Passports Experts",
    description:
      "Complete guide to Indian Passport & Document FAQs: Tatkaal 3-of-13 rules, name/address corrections, POPSK appointments, police verification, minor & lost passport re-issue.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const faqSchema = getFaqJsonLd(DETAILED_FAQ_SCHEMA_ITEMS);
const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "FAQs", path: "/faqs" },
]);

export default function GeneralFaqsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GeneralFaqsPageClient />
    </>
  );
}

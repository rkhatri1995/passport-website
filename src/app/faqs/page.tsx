import React from "react";
import { Metadata } from "next";
import GeneralFaqsPageClient from "@/components/GeneralFaqsPageClient";
import { HOMEPAGE_FAQ_SCHEMA_ITEMS } from "@/data/homepageFaqs";
import { BASE_URL, LOGO_URL, getFaqJsonLd, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/faqs`;

export const metadata: Metadata = {
  title: "Passport FAQs India | Tatkaal, Renewal, Annexures & Police Verification",
  description:
    "Comprehensive Frequently Asked Questions on Pan-India online passport applications, Tatkaal 3-of-13 rules, renewals, minor/lost booklets, PCC, and police verification.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Passport FAQs India | The Passports Experts",
    description:
      "Clear answers on online Pan-India passport filings, Tatkaal 3-of-13 eligibility, renewals, and police verification.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const faqSchema = getFaqJsonLd(HOMEPAGE_FAQ_SCHEMA_ITEMS);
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

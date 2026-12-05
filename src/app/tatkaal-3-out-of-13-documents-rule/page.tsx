import React from "react";
import type { Metadata } from "next";
import TatkaalGuideClient from "@/components/TatkaalGuideClient";
import { TATKAAL_GUIDE_FAQS } from "@/data/tatkaalGuide";
import {
  BASE_URL,
  LOGO_URL,
  getGenericServiceJsonLd,
  getFaqJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/tatkaal-3-out-of-13-documents-rule`;

export const metadata: Metadata = {
  title: "Tatkaal Passport 3 Out of 13 Documents Rule | Official List, Exceptions & FAQs",
  description:
    "Complete guide to the Indian Tatkaal passport 3-out-of-13 documents rule. Check the official 13 eligible documents, exceptions, and FAQs for fast-track passport approval.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Tatkaal Passport 3 Out of 13 Documents Rule | Official List, Exceptions & FAQs",
    description:
      "Complete guide to the Indian Tatkaal passport 3-out-of-13 documents rule. Check the official 13 eligible documents, exceptions, and FAQs for fast-track passport approval.",
    url: PAGE_URL,
    type: "article",
    siteName: "The Passport Experts",
    images: [{ url: LOGO_URL, alt: "The Passport Experts" }],
  },
};

const serviceSchema = getGenericServiceJsonLd({
  path: "/tatkaal-3-out-of-13-documents-rule",
  name: "Tatkaal Passport 3 Out of 13 Documents Rule Guide",
  serviceType: "Tatkaal Passport Document Pre-Verification",
  description:
    "Official MEA 3-out-of-13 documents list, minor 2-of-6 rule, ineligible category exceptions, and Tatkaal guidance across India.",
});

const faqSchema = getFaqJsonLd(TATKAAL_GUIDE_FAQS);

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Tatkaal Assistance", path: "/tatkaal-passport-assistance" },
  { name: "3 Out of 13 Documents Rule", path: "/tatkaal-3-out-of-13-documents-rule" },
]);

export default function Tatkaal3OutOf13Page() {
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
      <TatkaalGuideClient />
    </>
  );
}

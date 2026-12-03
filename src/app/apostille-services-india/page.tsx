import React from "react";
import { Metadata } from "next";
import ApostilleClient from "@/components/ApostilleClient";
import { APOSTILLE_DATA } from "@/data/knowledgeHub";
import {
  BASE_URL,
  LOGO_URL,
  getGenericServiceJsonLd,
  getFaqJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/apostille-services-india`;

export const metadata: Metadata = {
  title: "MEA Apostille Services India | Personal, Educational & Commercial Attestation",
  description:
    "Fast MEA Apostille & Hague Convention document legalization across India. SDM, State HRD, Home Department, and Chamber of Commerce attestation for degrees, birth/marriage certificates, PCC, and commercial files.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "MEA Apostille Services India | The Passport Experts",
    description:
      "Hague Convention Apostille & Embassy Attestation for personal, educational, and commercial documents across India.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passport Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const serviceSchema = getGenericServiceJsonLd({
  path: "/apostille-services-india",
  name: "MEA Apostille & Document Attestation Services India",
  serviceType: "Document Legalization & Hague Apostille Facilitation",
  description:
    "End-to-end State HRD, Home Dept, SDM, Chamber of Commerce, and MEA Apostille sticker legalization across India.",
});

const faqSchema = getFaqJsonLd(APOSTILLE_DATA.faqs);
const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/#services" },
  { name: "MEA Apostille Services India", path: "/apostille-services-india" },
]);

export default function ApostilleServicesPage() {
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
      <ApostilleClient />
    </>
  );
}

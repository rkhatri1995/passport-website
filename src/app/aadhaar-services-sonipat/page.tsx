import React from "react";
import type { Metadata } from "next";
import AadhaarSonipatClient, {
  type AadhaarFaqItem,
} from "@/components/AadhaarSonipatClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";
import { BUSINESS_CONFIG } from "@/lib/businessConfig";

const AADHAAR_SONIPAT_FAQS: AadhaarFaqItem[] = [
  {
    q: "Are you an official UIDAI Aadhaar Seva Kendra (ASK)?",
    a: "No. The Passports Experts is an independent private consultancy in Model Town, Sonipat assisting with document checklists and guidance. We are not affiliated with UIDAI or any government office. Official biometric capture takes place at authorised Aadhaar centres / ASKs.",
  },
  {
    q: "Are fingerprints or iris scans required for Newborn Baby Aadhaar (below 5 years)?",
    a: "No. For Baal Aadhaar (children below 5 years), only the child's facial photograph is captured along with the Birth Certificate and Aadhaar authentication of at least one parent or legal guardian.",
  },
  {
    q: "How can I retrieve a lost Aadhaar number or order a replacement PVC card?",
    a: "If your mobile number or email is linked, retrieve your existing UID/EID via OTP on myAadhaar, download e-Aadhaar, or order a replacement UIDAI PVC card (delivered only to the address on UIDAI records). If your registered mobile is lost or unlinked, visit an authorised Aadhaar centre with original valid Proof of Identity (PoI) and biometric verification. A new Aadhaar number is not generated.",
  },
  {
    q: "What if I do not have my own Proof of Address for an Aadhaar Address Update?",
    a: "You may apply through the Head of Family (HoF) address update route using the HoF's Aadhaar, a valid Proof of Relationship document, and the HoF's consent.",
  },
  {
    q: "Is any document required to update my mobile number or email ID in Aadhaar?",
    a: "No supporting document is required. Updating a mobile number or email requires physical presence and biometric verification at an authorised centre (or the official app route where applicable).",
  },
];

const PAGE_URL = `${BASE_URL}/aadhaar-services-sonipat`;

export const metadata: Metadata = {
  title: "Aadhaar Card Services in Sonipat — Model Town, Near POPSK",
  description:
    "Private documentation guidance in Sonipat for Newborn Baby Aadhaar (Baal Aadhaar), Address Update, Mobile & Email Update, Name/DOB/Gender Update, and Lost Aadhaar Card retrieval & PVC card assistance.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Aadhaar Card Services in Sonipat — Model Town, Near POPSK",
    description:
      "Official UIDAI document checklists and guidance from Model Town, Sonipat near POPSK. Contact on WhatsApp / Call for details.",
    url: PAGE_URL,
    type: "website",
    siteName: BUSINESS_CONFIG.brandName,
    images: [{ url: LOGO_URL, alt: BUSINESS_CONFIG.brandName }],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}/#service`,
  name: "Aadhaar Card Services in Sonipat — Model Town, Near POPSK",
  serviceType: "Aadhaar Documentation Guidance & Checklist Support",
  description:
    "Private consultancy assisting with Aadhaar documentation checklists and guidance in Sonipat: Newborn Baby Aadhaar (Baal Aadhaar), Address Update, Mobile & Email Update, Name/DOB/Gender Update, and Lost Aadhaar Card Assistance (UID/EID retrieval & PVC card). Not affiliated with UIDAI.",
  url: PAGE_URL,
  areaServed: {
    "@type": "City",
    name: "Sonipat",
  },
  provider: {
    "@type": "LocalBusiness",
    name: BUSINESS_CONFIG.brandName,
    telephone: BUSINESS_CONFIG.phone,
    email: BUSINESS_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_CONFIG.streetAddress,
      addressLocality: BUSINESS_CONFIG.addressLocality,
      addressRegion: BUSINESS_CONFIG.addressRegion,
      postalCode: BUSINESS_CONFIG.postalCode,
      addressCountry: BUSINESS_CONFIG.addressCountry,
    },
    aggregateRating: BUSINESS_CONFIG.aggregateRatingSchema,
    openingHoursSpecification: BUSINESS_CONFIG.openingHoursSpecification,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${PAGE_URL}/#faq`,
  mainEntity: AADHAAR_SONIPAT_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Sonipat Hub", path: "/passport-agent-sonipat" },
  { name: "Aadhaar Services Sonipat", path: "/aadhaar-services-sonipat" },
]);

export default function AadhaarServicesSonipatPage() {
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
      <AadhaarSonipatClient faqs={AADHAAR_SONIPAT_FAQS} />
    </>
  );
}

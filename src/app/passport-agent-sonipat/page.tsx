import React from "react";
import { Metadata } from "next";
import SonipatPageClient, { type SonipatFaqItem } from "@/components/SonipatPageClient";
import { BASE_URL, LOGO_URL, SUPPORT_PHONE } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Trusted Passport Agent in Sonipat | Beside POPSK Model Town",
  description:
    "Trusted Passport Agent in Sonipat beside Model Town POPSK. Fast Tatkaal, Fresh, Renewal & Minor passport assistance across all Sonipat sectors, Kundli, Murthal & Gohana.",
  alternates: { canonical: "/passport-agent-sonipat" },
};

const SONIPAT_FAQS: SonipatFaqItem[] = [
  {
    q: "Where is your office located relative to the Sonipat POPSK?",
    a: "Our Sonipat headquarters is located at SCO 2, Model Town, Old DC Road, right beside the Post Office and Post Office Passport Seva Kendra (POPSK) in Sonipat (131001). You can walk in directly for file checking, affidavits, or appointment guidance.",
  },
  {
    q: "How fast can I get a Tatkaal passport in Sonipat?",
    a: "Under the Tatkaal scheme, once your 3-of-13 MEA documents are verified and your PSK slot (such as PSK Herald House ITO, PSK Shalimar Place, or PSK Ambala) is completed, dispatch typically takes 1 to 3 working days.",
  },
  {
    q: "Do you assist applicants from HUDA Sectors, Kundli, Murthal, and Rai?",
    a: "Yes. We serve all central HUDA sectors (12, 13, 14, 15, 23, 7, 8, 26, 27), Model Town, Adarsh Nagar, as well as Murthal, Bahalgarh, Gohana Road, Rohtak Road, Rajiv Gandhi Education City (Sectors 33–35), Rai, Kundli/TDI City, and Ganaur.",
  },
  {
    q: "Can I get my documents verified on WhatsApp before visiting the office?",
    a: "Yes! Send clear photos of your Aadhaar, PAN, and 10th certificate or old passport on WhatsApp (+91-70829-42901). Our Sonipat desk audits every detail for mismatches before you visit the POPSK or our Model Town office.",
  },
];

const SONIPAT_AREA_SERVED = [
  "Sonipat",
  "Model Town",
  "Sector 12",
  "Sector 13",
  "Sector 14",
  "Sector 15",
  "Sector 23",
  "Adarsh Nagar",
  "Sector 7",
  "Sector 8",
  "Sector 26",
  "Sector 27",
  "Murthal",
  "Bahalgarh",
  "Gohana Road",
  "Rohtak Road",
  "Rajiv Gandhi Education City",
  "Rai",
  "Kundli",
  "Ganaur",
];

const sonipatStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${BASE_URL}/passport-agent-sonipat/#localbusiness`,
      name: "The Passports Experts — Sonipat HQ",
      url: `${BASE_URL}/passport-agent-sonipat`,
      logo: LOGO_URL,
      image: LOGO_URL,
      description:
        "Trusted Passport Agent in Sonipat beside Model Town POPSK. Fast Tatkaal, Fresh, Renewal & Minor passport assistance across all Sonipat sectors, Kundli, Murthal & Gohana.",
      telephone: SUPPORT_PHONE,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "SCO 2, Model Town, Old DC Road, Near Passport and Post Office",
        addressLocality: "Sonipat",
        addressRegion: "Haryana",
        postalCode: "131001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "28.9868965",
        longitude: "77.0260556",
      },
      areaServed: SONIPAT_AREA_SERVED.map((area) => ({
        "@type": "Place",
        name: area,
      })),
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "250",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/passport-agent-sonipat/#faq`,
      mainEntity: SONIPAT_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function SonipatPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sonipatStructuredData) }}
      />
      <SonipatPageClient faqs={SONIPAT_FAQS} />
    </>
  );
}

import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Kolkata | 100% Digital Assistance",
  description: "100% Online passport assistance for Kolkata and West Bengal residents. Expedited appointments for PSK Anandapur (Ruby) and RPO Kolkata.",
  alternates: { canonical: "/passport-agent-kolkata" },
};

const kolkataServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-kolkata",
  cityName: "Kolkata",
  stateOrRegion: "West Bengal",
  description: "100% Online passport assistance for Kolkata and West Bengal residents. Expedited appointments for PSK Anandapur (Ruby) and RPO Kolkata."
});

export default function KolkataPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(kolkataServiceSchema) }}
      />
      <CityPageTemplate
      cityName="Kolkata"
      stateOrRegion="West Bengal"
      isPhysicalHub={false}
      addressOrCoverage="100% Online Digital Documentation Services across Greater Kolkata, Salt Lake, New Town, Howrah & North 24 Parganas"
      pskList={[
        "PSK Anandapur (near Ruby Hospital, EM Bypass)",
        "RPO Kolkata, Brabourne Road",
        "POPSK Howrah Head Post Office",
        "POPSK Barasat & Siliguri"
      ]}
      metaDescription="100% Online passport assistance for Kolkata and West Bengal residents."
      heroHeadline="Online Passport Agent & Consultant for Kolkata (100% Digital)"
      heroDescription="Fast-track passport assistance in Kolkata with zero branch visits. 100% online document audit, form filling, and Tatkaal appointment booking for PSK Anandapur (Ruby) and Howrah POPSK."
      faqSlug="passport-agent-kolkata"
    />
    </>
  );
}

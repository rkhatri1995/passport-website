import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Pune | 100% Digital Assistance",
  description: "100% Online passport assistance for Pune IT & auto professionals. Fast appointments for PSK Mundhwa and RPO Pune (Senapati Bapat Road).",
  alternates: { canonical: "/passport-agent-pune" },
};

const puneServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-pune",
  cityName: "Pune",
  stateOrRegion: "Maharashtra",
  description: "100% Online passport assistance for Pune IT & auto professionals. Fast appointments for PSK Mundhwa and RPO Pune (Senapati Bapat Road)."
});

export default function PunePassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(puneServiceSchema) }}
      />
      <CityPageTemplate
      cityName="Pune"
      stateOrRegion="Maharashtra"
      isPhysicalHub={false}
      addressOrCoverage="100% Online Digital Documentation Services across Pune, PCMC, Hinjewadi, Magarpatta & Kharadi"
      pskList={[
        "PSK Mundhwa (Koregaon Park Annexe)",
        "RPO Pune, Senapati Bapat Road",
        "POPSK Pimpri-Chinchwad (PCMC)",
        "POPSK Kolhapur & Satara"
      ]}
      metaDescription="100% Online passport assistance for Pune IT & auto professionals."
      heroHeadline="Online Passport Agent & Consultant for Pune (100% Digital)"
      heroDescription="Fast-track passport assistance in Pune without office visits. 100% online document audit, form filling, and Tatkaal appointment booking for PSK Mundhwa and PCMC POPSK."
      faqSlug="passport-agent-pune"
    />
    </>
  );
}

import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Chennai | 100% Digital Services",
  description: "100% Online passport assistance for Chennai and Tamil Nadu residents. Expedited appointments for PSK Saligramam, Aminjikarai, and Tambaram.",
  alternates: { canonical: "/passport-agent-chennai" },
};

const chennaiServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-chennai",
  cityName: "Chennai",
  stateOrRegion: "Tamil Nadu",
  description: "100% Online passport assistance for Chennai and Tamil Nadu residents. Expedited appointments for PSK Saligramam, Aminjikarai, and Tambaram."
});

export default function ChennaiPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(chennaiServiceSchema) }}
      />
      <CityPageTemplate
      cityName="Chennai"
      stateOrRegion="Tamil Nadu"
      isPhysicalHub={false}
      addressOrCoverage="100% Online Digital Documentation Services across Greater Chennai, OMR Tech Corridor, Tambaram & Kanchipuram"
      pskList={[
        "PSK Saligramam (Arcot Road)",
        "PSK Aminjikarai (Poonamallee High Rd)",
        "PSK Tambaram (GST Road)",
        "RPO Chennai, Anna Salai"
      ]}
      metaDescription="100% Online passport assistance for Chennai and Tamil Nadu residents."
      heroHeadline="Online Passport Agent & Consultant for Chennai (100% Digital)"
      heroDescription="Fast-track passport assistance in Chennai without stepping out. 100% online document audit, form filling, and Tatkaal appointment booking for PSK Saligramam, Aminjikarai, and Tambaram."
      faqSlug="passport-agent-chennai"
    />
    </>
  );
}

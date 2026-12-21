import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Hyderabad | 100% Digital Services",
  description: "100% Online passport assistance for Hyderabad and Secunderabad residents. Expedited appointments for PSK Ameerpet, Begumpet, and Tolichowki.",
  alternates: { canonical: "/passport-agent-hyderabad" },
};

const hyderabadServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-hyderabad",
  cityName: "Hyderabad",
  stateOrRegion: "Telangana",
  description: "100% Online passport assistance for Hyderabad and Secunderabad residents. Expedited appointments for PSK Ameerpet, Begumpet, and Tolichowki."
});

export default function HyderabadPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hyderabadServiceSchema) }}
      />
      <CityPageTemplate
      cityName="Hyderabad"
      stateOrRegion="Telangana"
      isPhysicalHub={false}
      addressOrCoverage="100% Online Digital Documentation Services across Hyderabad, Secunderabad, Cyberabad & Hitec City"
      pskList={[
        "PSK Ameerpet (Aditya Enclave)",
        "PSK Begumpet (Gowra Trinity)",
        "PSK Tolichowki",
        "RPO Hyderabad (Kummaraguda, Secunderabad)"
      ]}
      metaDescription="100% Online passport assistance for Hyderabad and Secunderabad residents."
      heroHeadline="Online Passport Agent & Consultant for Hyderabad (100% Digital)"
      heroDescription="Fast-track passport assistance in Hyderabad and Secunderabad. 100% online document audit, form filling, and Tatkaal appointment booking for PSK Ameerpet, Begumpet, and Tolichowki."
      faqSlug="passport-agent-hyderabad"
    />
    </>
  );
}

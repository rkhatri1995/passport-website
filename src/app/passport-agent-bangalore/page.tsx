import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Bangalore | 100% Digital Assistance",
  description: "100% Online passport assistance for Bangalore IT professionals and residents. Fast-track appointments for PSK Lalbagh, PSK Whitefield (GM Tech Park, EPIP Zone), and POPSK Jalahalli.",
  alternates: { canonical: "/passport-agent-bangalore" },
};

const bangaloreServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-bangalore",
  cityName: "Bangalore",
  stateOrRegion: "Karnataka",
  description: "100% Online passport assistance for Bangalore IT professionals and residents. Fast-track appointments for PSK Lalbagh, PSK Whitefield (GM Tech Park), and POPSK Jalahalli."
});

export default function BangalorePassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bangaloreServiceSchema) }}
      />
      <CityPageTemplate
      cityName="Bangalore"
      stateOrRegion="Karnataka"
      isPhysicalHub={false}
      addressOrCoverage="100% Online Digital Documentation Services across Bengaluru, Whitefield, Electronic City & NCR Corridor"
      pskList={[
        "PSK Bengaluru Lalbagh (Prestige Libra)",
        "PSK Bengaluru Whitefield (GM Tech Park, EPIP Zone)",
        "POPSK Jalahalli (BEL Road)",
        "RPO Bengaluru, Koramangala"
      ]}
      metaDescription="100% Online passport assistance for Bangalore IT professionals and residents."
      heroHeadline="Online Passport Agent & Consultant for Bangalore (100% Digital)"
      heroDescription="Fast-track passport assistance in Bengaluru without leaving your desk. 100% online document vetting, error-free form filling, and Tatkaal slots for PSK Lalbagh, PSK Whitefield (GM Tech Park), and POPSK Jalahalli."
      faqSlug="passport-agent-bangalore"
    />
    </>
  );
}

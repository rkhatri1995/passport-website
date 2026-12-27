import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Mumbai | 100% Digital Assistance",
  description: "100% Online passport consultancy for Mumbai applicants. Remote document vetting, Tatkaal priority booking for PSK Lower Parel, Andheri, and Malad.",
  alternates: { canonical: "/passport-agent-mumbai" },
};

const mumbaiServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-mumbai",
  cityName: "Mumbai",
  stateOrRegion: "Maharashtra",
  description: "100% Online passport consultancy for Mumbai applicants. Remote document vetting, Tatkaal priority booking for PSK Lower Parel, Andheri, and Malad."
});

export default function MumbaiPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mumbaiServiceSchema) }}
      />
      <CityPageTemplate
      cityName="Mumbai"
      stateOrRegion="Maharashtra"
      isPhysicalHub={false}
      addressOrCoverage="100% Online Digital Documentation Services across Greater Mumbai, Navi Mumbai, Thane & Kalyan"
      pskList={[
        "PSK Lower Parel (Trade World)",
        "PSK Andheri East",
        "PSK Malad West",
        "RPO Mumbai (Bandra Kurla Complex)",
        "POPSK Thane & Navi Mumbai"
      ]}
      metaDescription="100% Online passport consultancy for Mumbai applicants."
      heroHeadline="Online Passport Agent & Consultant for Mumbai (100% Digital)"
      heroDescription="Get expert passport assistance in Mumbai without visiting an office. 100% online document audit, form filling, and Tatkaal appointment booking for PSK Lower Parel, Andheri, Malad, and Thane."
      faqSlug="passport-agent-mumbai"
    />
    </>
  );
}

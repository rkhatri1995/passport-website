import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getHubCityJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Trusted Passport Agent in Delhi NCR | Tatkaal & Normal Passport Consultant",
  description: "Fast-track passport assistance in Delhi NCR. Serving RPO Delhi, PSK ITO Herald House, PSK Shalimar Place, and Gurugram. 100% error-free Tatkaal filings.",
  alternates: { canonical: "/passport-agent-delhi" },
};

const delhiHubSchema = getHubCityJsonLd({
  slug: "passport-agent-delhi",
  cityName: "Delhi NCR",
  stateOrRegion: "National Capital Region",
  description: "Fast-track passport assistance in Delhi NCR. Serving RPO Delhi, PSK ITO Herald House, PSK Shalimar Place, and Gurugram. 100% error-free Tatkaal filings.",
  streetAddress: "Serving Central Delhi, South Delhi, West Delhi, North Delhi, Gurugram, Noida & NCR",
  addressLocality: "Delhi NCR",
  addressRegion: "Delhi",
  postalCode: "110001",
  latitude: "28.6139",
  longitude: "77.2090",
  localities: [
    "Delhi NCR",
    "Central Delhi",
    "South Delhi",
    "West Delhi",
    "North Delhi",
    "ITO",
    "Shalimar Place",
    "Gurugram",
    "Noida"
  ]
});

export default function DelhiPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(delhiHubSchema) }}
      />
      <CityPageTemplate
      cityName="Delhi NCR"
      stateOrRegion="National Capital Region"
      isPhysicalHub={true}
      mapEmbedUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d929631.6198733507!2d77.43156985092241!3d28.401095614135688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41c80f65e59b39fb%3A0x77ae63d82fd69197!2sThe%20Passports%20Experts!5e1!3m2!1sen!2sin!4v1795610894401!5m2!1sen!2sin"
      addressOrCoverage="Serving Central Delhi, South Delhi, West Delhi, North Delhi, Gurugram, Noida & NCR"
      pskList={[
        "PSK Herald House, ITO",
        "PSK Shalimar Place, Outer Ring Rd",
        "PSK Gurugram, Udyog Vihar",
        "RPO Delhi, Bhikaji Cama Place"
      ]}
      metaDescription="Fast-track passport assistance in Delhi NCR."
      heroHeadline="Trusted Passport Agent in Delhi NCR (Private Consultant)"
      heroDescription="Fast-track assistance for Passport Renewal, New Applications, Tatkaal Appointments, and Lost Passports. Simple, secure, and hassle-free document guidance across Delhi, Gurugram, Noida, and NCR."
      faqSlug="passport-agent-delhi"
    />
    </>
  );
}

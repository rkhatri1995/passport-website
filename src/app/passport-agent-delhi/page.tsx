import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getHubCityJsonLd, getFaqJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Trusted Passport Agent in Delhi NCR | Tatkaal & Normal Passport Consultant",
  description: "Fast-track passport assistance in Delhi NCR. Serving RPO Delhi, PSK ITO Herald House, PSK Shalimar Place, and Gurugram. 100% error-free Tatkaal filings.",
};

const DELHI_FAQS = [
  {
    q: "Which Regional Passport Office (RPO) and PSKs handle applications in Delhi NCR?",
    a: "RPO Delhi (Hudco Vishala Building, Bhikaji Cama Place) oversees jurisdictions across Delhi and adjoining areas. Biometric appointments are processed at PSK Herald House (ITO), PSK Shalimar Place (Outer Ring Road), and PSK Gurugram."
  },
  {
    q: "How fast can I get a Tatkaal passport appointment in Delhi?",
    a: "Tatkaal appointments are booked under MEA priority quotas and typically dispatched within 1 to 3 business days following successful counter verification, provided all 3-of-13 mandatory Tatkaal compliance documents are pre-audited."
  },
  {
    q: "How is Delhi Police verification conducted for passport applicants?",
    a: "After biometric clearance at the PSK, your file is electronically routed to your local Delhi Police Special Branch / Police Station. An officer contacts you to inspect original address proofs and requires verification signatures from two local resident neighbors."
  },
  {
    q: "Can I renew an expired Indian passport if I live in Delhi on rent?",
    a: "Yes. Renters in Delhi can submit a Registered Rent Agreement (minimum 1-year tenure) or active Aadhaar with updated Delhi rental address, paired with an active electricity or piped gas bill in the landlord's name."
  },
  {
    q: "What should I do if my passport application is stalled or placed 'On Hold' at RPO Delhi?",
    a: "Common reasons for files being placed on hold include address mismatches, missing gazette notifications for surname changes, or adverse police reports. We review your objection notice, draft required legal affidavits, and prepare your response dossier for prompt file clearance."
  }
];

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

const delhiFaqSchema = getFaqJsonLd(DELHI_FAQS);

export default function DelhiPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(delhiHubSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(delhiFaqSchema) }}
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
      faqs={DELHI_FAQS}
    />
    </>
  );
}

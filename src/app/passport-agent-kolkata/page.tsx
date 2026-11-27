import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd, getFaqJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Kolkata | 100% Digital Assistance",
  description: "100% Online passport assistance for Kolkata and West Bengal residents. Expedited appointments for PSK Anandapur (Ruby) and RPO Kolkata.",
};

const KOLKATA_FAQS = [
  {
    q: "How does your 100% online passport service operate for Kolkata applicants?",
    a: "You do not need to visit an agent's counter in person. Share your identity proof photographs via WhatsApp. Our compliance specialists verify all names, spellings, and address proofs, file the online application, and book your appointment slot at PSK Anandapur or local POPSKs."
  },
  {
    q: "Which Passport Seva Kendras (PSKs) serve Kolkata and West Bengal?",
    a: "Under RPO Kolkata (Brabourne Road), the primary large-scale passport center is PSK Anandapur (near Ruby General Hospital, EM Bypass). Additional POPSKs operate across Howrah, Barasat, Siliguri, and Asansol."
  },
  {
    q: "How is police verification carried out under Kolkata Police and Bidhannagar Police?",
    a: "Following your biometric capture at PSK Anandapur, your dossier is transmitted to the Kolkata Police Special Branch or Bidhannagar / Howrah Police. An investigating officer verifies your residential stay and reviews original documents."
  },
  {
    q: "How do I resolve name spelling discrepancies in West Bengal Madhyamik Admit Card vs Aadhaar?",
    a: "Discrepancies between Madhyamik (10th) marksheets and Aadhaar are a primary cause of rejection at PSK Anandapur. We draft necessary legal affidavits and guide you through demographic correction before your counter appointment."
  },
  {
    q: "Can I apply for a Tatkaal passport in Kolkata for emergency international travel?",
    a: "Yes. Tatkaal applications supported by 3-of-13 mandatory pre-audited government documents are expedited by RPO Kolkata and dispatched within 1 to 3 business days."
  }
];

const kolkataServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-kolkata",
  cityName: "Kolkata",
  stateOrRegion: "West Bengal",
  description: "100% Online passport assistance for Kolkata and West Bengal residents. Expedited appointments for PSK Anandapur (Ruby) and RPO Kolkata."
});

const kolkataFaqSchema = getFaqJsonLd(KOLKATA_FAQS);

export default function KolkataPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(kolkataServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(kolkataFaqSchema) }}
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
      heroDescription="Fast-track passport assistance in Kolkata with zero branch visits. 100% online document audit, form filing, and Tatkaal appointment booking for PSK Anandapur (Ruby) and Howrah POPSK."
      faqs={KOLKATA_FAQS}
    />
    </>
  );
}

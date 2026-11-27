import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd, getFaqJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Pune | 100% Digital Assistance",
  description: "100% Online passport assistance for Pune IT & auto professionals. Fast appointments for PSK Mundhwa and RPO Pune (Senapati Bapat Road).",
};

const PUNE_FAQS = [
  {
    q: "How does the online passport consultation work for Pune applicants?",
    a: "You simply send your identity and address documents to our team over WhatsApp. We complete full compliance auditing, fill out the official Passport Seva application, pay fees, and lock in your appointment at PSK Mundhwa or local POPSKs."
  },
  {
    q: "Where is the primary Passport Seva Kendra (PSK) located in Pune?",
    a: "The primary PSK in Pune is located at Mundhwa (Zero One, Pingale Wasti, Koregaon Park Annexe). RPO Pune is situated on Senapati Bapat Road, Shivajinagar. In addition, POPSKs operate in Pimpri-Chinchwad and Kolhapur."
  },
  {
    q: "Can Pune IT professionals living in rental housing apply with a registered agreement?",
    a: "Yes. An officially registered Leave and License agreement under the Maharashtra e-Registration system is legally recognized as valid address proof when paired with bank statements or utility bills."
  },
  {
    q: "How long does Pune Police verification take after counter clearance?",
    a: "Pune City Police and Pimpri-Chinchwad Police Commissionerates generally complete verification within 7 to 14 days for normal applications, and post-issuance verification for Tatkaal cases."
  },
  {
    q: "What is required for passport renewal when previous passport has minor wear or damaged covers?",
    a: "If your passport cover is damaged or lamination has separated, it must be filed under the 'Damaged Passport' re-issue category with an Annexure F explanation affidavit. Our team drafts the affidavit for immediate clearance."
  }
];

const puneServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-pune",
  cityName: "Pune",
  stateOrRegion: "Maharashtra",
  description: "100% Online passport assistance for Pune IT & auto professionals. Fast appointments for PSK Mundhwa and RPO Pune (Senapati Bapat Road)."
});

const puneFaqSchema = getFaqJsonLd(PUNE_FAQS);

export default function PunePassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(puneServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(puneFaqSchema) }}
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
      heroDescription="Fast-track passport assistance in Pune without office visits. 100% online document audit, form filing, and Tatkaal appointment booking for PSK Mundhwa and PCMC POPSK."
      faqs={PUNE_FAQS}
    />
    </>
  );
}

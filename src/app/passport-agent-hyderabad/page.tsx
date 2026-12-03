import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd, getFaqJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Hyderabad | 100% Digital Services",
  description: "100% Online passport assistance for Hyderabad and Secunderabad residents. Expedited appointments for PSK Ameerpet, Begumpet, and Tolichowki.",
};

const HYDERABAD_FAQS = [
  {
    q: "Is there any requirement to visit your office in person from Hyderabad?",
    a: "No. Our services for Hyderabad and Telangana are 100% remote and digital. You share your files over WhatsApp or our online intake form. We pre-vet all documents, format your Annexures, file on Passport Seva, and book your preferred PSK counter slot."
  },
  {
    q: "Which PSKs operate under Regional Passport Office (RPO) Hyderabad?",
    a: "RPO Hyderabad (Secunderabad) operates 3 major Passport Seva Kendras: PSK Ameerpet (Aditya Enclave), PSK Begumpet (Gowra Trinity), and PSK Tolichowki. In addition, POPSKs operate across Warangal, Nizamabad, and Karimnagar."
  },
  {
    q: "How does Telangana Police verification proceed for Hyderabad applicants?",
    a: "The electronic passport dossier is transferred to the Hyderabad/Cyberabad/Rachakonda Police Commissionerate. A designated Special Branch officer conducts physical verification with your neighbors and audits original certificates."
  },
  {
    q: "Can students in Hyderabad traveling to the USA, UK, or Europe get emergency Tatkaal passports?",
    a: "Yes. Students with confirmed university admissions, I-20 forms, or tight visa appointment dates can apply under the Tatkaal fast-track category with pre-audited 3-of-13 identity proofs."
  },
  {
    q: "How do I resolve name spelling discrepancies in my SSC Memo vs Aadhaar in Hyderabad?",
    a: "Discrepancies between your Telangana SSC 10th Marks Memo and Aadhaar will lead to rejection at PSK counters. We guide you through biometric Aadhaar demographic alignment or state gazette notifications to ensure first-pass approval."
  }
];

const hyderabadServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-hyderabad",
  cityName: "Hyderabad",
  stateOrRegion: "Telangana",
  description: "100% Online passport assistance for Hyderabad and Secunderabad residents. Expedited appointments for PSK Ameerpet, Begumpet, and Tolichowki."
});

const hyderabadFaqSchema = getFaqJsonLd(HYDERABAD_FAQS);

export default function HyderabadPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hyderabadServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hyderabadFaqSchema) }}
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
      heroDescription="Fast-track passport assistance in Hyderabad and Secunderabad. 100% online document audit, form filing, and Tatkaal appointment booking for PSK Ameerpet, Begumpet, and Tolichowki."
      faqs={HYDERABAD_FAQS}
    />
    </>
  );
}

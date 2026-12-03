import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd, getFaqJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Chennai | 100% Digital Services",
  description: "100% Online passport assistance for Chennai and Tamil Nadu residents. Expedited appointments for PSK Saligramam, Aminjikarai, and Tambaram.",
};

const CHENNAI_FAQS = [
  {
    q: "Can Chennai residents complete the full passport application process online?",
    a: "Yes. Our Chennai service is 100% online. You send your documents via WhatsApp or our online intake form. Our consultants audit all paperwork, file the official MEA application, and reserve your biometric slot at your preferred Chennai PSK."
  },
  {
    q: "Which PSKs operate under Regional Passport Office (RPO) Chennai?",
    a: "RPO Chennai (Rayala Towers, Anna Salai) operates 3 primary Passport Seva Kendras: PSK Saligramam (Arcot Road), PSK Aminjikarai (Poonamallee High Road), and PSK Tambaram (GST Road)."
  },
  {
    q: "How does Tamil Nadu Police verification work for Chennai passport applicants?",
    a: "The electronic file is sent from the PSK counter to the Greater Chennai Police Commissionerate. A local beat officer visits your address, inspects your original certificates, and collects witness statements from two resident neighbors."
  },
  {
    q: "Can Non-Resident Indians (NRIs) and seafarers in Chennai get expedited PCC and passport renewals?",
    a: "Yes. Our team assists overseas workers, seafarers with CDC books, and Gulf emigrants with expedited Police Clearance Certificates (PCC) and Tatkaal passport renewals within 1 to 3 days."
  },
  {
    q: "What documents are required to apply for Non-ECR status in Chennai?",
    a: "To obtain Non-ECR status, you must submit your 10th Class SSLC marksheet or a higher degree certificate from an accredited Tamil Nadu board or recognized university, exempting you from emigration check requirements."
  }
];

const chennaiServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-chennai",
  cityName: "Chennai",
  stateOrRegion: "Tamil Nadu",
  description: "100% Online passport assistance for Chennai and Tamil Nadu residents. Expedited appointments for PSK Saligramam, Aminjikarai, and Tambaram."
});

const chennaiFaqSchema = getFaqJsonLd(CHENNAI_FAQS);

export default function ChennaiPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(chennaiServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(chennaiFaqSchema) }}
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
      heroDescription="Fast-track passport assistance in Chennai without stepping out. 100% online document audit, form filing, and Tatkaal appointment booking for PSK Saligramam, Aminjikarai, and Tambaram."
      faqs={CHENNAI_FAQS}
    />
    </>
  );
}

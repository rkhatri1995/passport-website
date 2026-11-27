import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getHubCityJsonLd, getFaqJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Trusted Passport Agent in Sonipat | Beside POPSK Model Town",
  description: "Walk-in passport consultancy directly adjacent to Post Office Passport Seva Kendra (POPSK) Sonipat. Same-day document audit, Tatkaal fast-track, and affidavit drafting.",
};

const SONIPAT_FAQS = [
  {
    q: "Where is the Sonipat Post Office Passport Seva Kendra (POPSK) located?",
    a: "The Sonipat POPSK is located in the Head Post Office complex in Model Town, Old DC Road, Sonipat. Our consultancy office (SCO 2) is situated directly adjacent, enabling immediate walk-in document photocopying, notarization, and checklist audits before counter entry."
  },
  {
    q: "Can I get an appointment at Sonipat POPSK on the same week?",
    a: "Yes. Normal appointments at POPSK Sonipat are generally available within 3 to 7 working days, while Tatkaal priority slots can be expedited in 1 to 3 days under jurisdictional quotas."
  },
  {
    q: "How is Haryana Police verification carried out for Sonipat residents?",
    a: "The electronic file from POPSK Sonipat is forwarded to the Superintendent of Police (SP) Office Sonipat, then to your local police station (e.g., City Sonipat, Civil Lines, Kundli, Rai, or Ganaur). Two local neighbor witness statements and original documents are audited."
  },
  {
    q: "Do you assist applicants from adjoining Haryana districts like Panipat, Rohtak, and Jind?",
    a: "Yes. Citizens from Panipat, Rohtak, Jind, and Karnal frequently visit our Model Town desk for complex name change gazette documentation, minor passport affidavits, and urgent Tatkaal booking."
  },
  {
    q: "Can I apply for a minor child's passport at the Sonipat POPSK?",
    a: "Yes. Minor passport applications require both parents' original passports and Annexure D (consent affidavit). If either parent is abroad, specific consular attestation rules apply, which our office drafts and verifies."
  }
];

const sonipatHubSchema = getHubCityJsonLd({
  slug: "passport-agent-sonipat",
  cityName: "Sonipat",
  stateOrRegion: "Haryana",
  description: "Walk-in passport consultancy directly adjacent to Post Office Passport Seva Kendra (POPSK) Sonipat. Same-day document audit, Tatkaal fast-track, and affidavit drafting.",
  streetAddress: "SCO 2, Model Town, Old DC Road, Beside Post Office & POPSK",
  addressLocality: "Sonipat",
  addressRegion: "Haryana",
  postalCode: "131001",
  latitude: "28.9868965",
  longitude: "77.0260556",
  localities: [
    "Sonipat",
    "Model Town",
    "Old DC Road",
    "Kundli",
    "Rai",
    "Ganaur",
    "Panipat",
    "Haryana"
  ]
});

const sonipatFaqSchema = getFaqJsonLd(SONIPAT_FAQS);

export default function SonipatPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sonipatHubSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sonipatFaqSchema) }}
      />
      <CityPageTemplate
      cityName="Sonipat"
      stateOrRegion="Haryana"
      isPhysicalHub={true}
      mapEmbedUrl="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d265.70226888170555!2d77.02605565355395!3d28.986896510506625!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390db1eb02ce6be7%3A0x368787778138b9f3!2sThe%20Passports%20Experts!5e1!3m2!1sen!2sin!4v1795449017817!5m2!1sen!2sin"
      addressOrCoverage="SCO 2, Model Town, Old DC Road, Beside Post Office & POPSK, Sonipat, Haryana – 131001"
      pskList={[
        "POPSK Sonipat, Head Post Office",
        "PSK Ambala / RPO Chandigarh Liaison",
        "PSK Herald House, ITO (Tatkaal)",
        "PSK Shalimar Place, Delhi"
      ]}
      metaDescription="Walk-in passport consultancy directly adjacent to Post Office Passport Seva Kendra (POPSK) Sonipat."
      heroHeadline="Trusted Passport Agent in Sonipat (Private Consultant)"
      heroDescription="Headquarters located right beside the Sonipat POPSK in Model Town. Fast-track assistance for Passport Renewal, New Applications, Tatkaal Appointments, and Complex Document Clearances."
      faqs={SONIPAT_FAQS}
    />
    </>
  );
}

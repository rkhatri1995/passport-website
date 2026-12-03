import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd, getFaqJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Bangalore | 100% Digital Assistance",
  description: "100% Online passport assistance for Bangalore IT professionals and residents. Fast-track appointments for PSK Lalbagh, PSK Whitefield (GM Tech Park, EPIP Zone), and POPSK Jalahalli.",
};

const BANGALORE_FAQS = [
  {
    q: "How does your 100% online passport service work for Bangalore residents?",
    a: "You do not need to take leave from work or travel to an agent. Share your document photos via WhatsApp. We perform a complete pre-submission compliance audit, correct mismatches, file the online MEA application, pay the statutory fees, and schedule your appointment at your preferred Bangalore PSK."
  },
  {
    q: "Which Passport Seva Kendras (PSKs) serve Bengaluru and tech corridors?",
    a: "Under RPO Bengaluru (Koramangala), major passport centers include PSK Bengaluru Lalbagh (Prestige Libra, near Urvashi Theatre), PSK Bengaluru Whitefield (GM Tech Park, EPIP Zone, near Nallurhalli Metro Station — relocated from Sai Arcade Marathahalli), and POPSK Jalahalli (BEL Road)."
  },
  {
    q: "Can IT professionals in Bangalore apply if their permanent address is outside Karnataka?",
    a: "Yes. Current address proof in Bangalore is required (e.g., Registered Rent Agreement, Bank Passbook of a nationalized/private bank with stamped photo and Bangalore address, or HR letter on company letterhead with active utility bills)."
  },
  {
    q: "How is Karnataka Police verification conducted for Bangalore applicants?",
    a: "Bengaluru City Police utilizes the mPassport Police App. A beat constable from your jurisdiction police station conducts field verification, takes digital photographs of original IDs, and uploads clearances directly to the MEA system."
  },
  {
    q: "How quickly can I get a Tatkaal passport in Bangalore for urgent onsite international travel?",
    a: "Tatkaal applications with valid 3-of-13 compliance documents are prioritized by RPO Bengaluru and dispatched within 1 to 3 working days following counter biometric capture."
  }
];

const bangaloreServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-bangalore",
  cityName: "Bangalore",
  stateOrRegion: "Karnataka",
  description: "100% Online passport assistance for Bangalore IT professionals and residents. Fast-track appointments for PSK Lalbagh, PSK Whitefield (GM Tech Park), and POPSK Jalahalli."
});

const bangaloreFaqSchema = getFaqJsonLd(BANGALORE_FAQS);

export default function BangalorePassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bangaloreServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bangaloreFaqSchema) }}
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
      heroDescription="Fast-track passport assistance in Bengaluru without leaving your desk. 100% online document vetting, error-free form filing, and Tatkaal slots for PSK Lalbagh, PSK Whitefield (GM Tech Park), and POPSK Jalahalli."
      faqs={BANGALORE_FAQS}
    />
    </>
  );
}

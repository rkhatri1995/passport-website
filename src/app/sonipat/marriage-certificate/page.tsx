import React from "react";
import { Metadata } from "next";
import SonipatDocumentPageClient, {
  type SonipatDocumentPageData,
} from "@/components/SonipatDocumentPageClient";
import {
  BASE_URL,
  LOGO_URL,
  SUPPORT_PHONE,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
} from "@/lib/jsonLd";

const PAGE_PATH = "/sonipat/marriage-certificate";
const PAGE_URL = `${BASE_URL}${PAGE_PATH}`;

export const metadata: Metadata = {
  title:
    "Marriage Certificate Registration in Sonipat, Haryana | Normal & Tatkaal Guide",
  description:
    "Apply for Marriage Certificate registration in Sonipat, Haryana. Compare normal vs. urgent/Tatkaal timelines, required documents, 2-witness rules, and passport spouse-name addition guidance.",
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title:
      "Marriage Certificate Registration in Sonipat, Haryana | The Passports Experts",
    description:
      "Complete guide to Marriage Certificate registration in Sonipat: Saral Haryana checklist, normal vs. Tatkaal overview, witness requirements & passport spouse-name updates.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const MARRIAGE_CERT_DATA: SonipatDocumentPageData = {
  badgeText: "SONIPAT ESSENTIAL DOCUMENTS • MARRIAGE REGISTRATION",
  breadcrumbLabel: "Marriage Certificate in Sonipat",
  h1: "Marriage Certificate Registration in Sonipat, Haryana",
  subtitle:
    "End-to-end document pre-audit and Haryana Marriage Registration preparation in Sonipat. Whether you need a Marriage Certificate for adding your spouse's name to your Indian Passport, spouse visas, or joint banking—we verify your file, witness IDs, and affidavits beforehand.",
  localLine:
    "Model Town, Sonipat assistance covering Municipal Corporation Sonipat, Rai, Ganaur, Gohana & Kharkhoda Registrar jurisdictions.",
  whatsappText:
    "Hi, I need Marriage Certificate registration assistance in Sonipat.",
  highlights: [
    {
      title: "HARYANA REGISTRATION",
      value: "Normal & Urgent Guidance",
      desc: "Structured Saral Haryana filing & Tehsil/Municipal Registrar verification across Sonipat district.",
    },
    {
      title: "WITNESS REQUIREMENT",
      value: "2 Adult Witnesses",
      desc: "Two witnesses (family members or acquaintances above 18) with valid Aadhaar & PAN/Voter ID.",
    },
    {
      title: "TOP PASSPORT USE CASE",
      value: "Spouse Name & Dependent Visas",
      desc: "Required for embassy dependent/PR visas and recommended alongside Passport re-issue after marriage.",
    },
  ],
  tracksTitle: "Normal vs. Urgent (Tatkaal) Marriage Certificate Overview",
  tracksSubtitle:
    "Haryana supports standard registration and priority Tatkaal-style expedited processing where urgent official travel or visa deadlines apply.",
  tracks: [
    {
      label: "Normal Marriage Registration",
      badge: "STANDARD TIMELINE",
      timeline: "Approx. 15–30 Working Days",
      summary:
        "Standard registration route through the Sonipat Municipal / Tehsil Registrar portal for newlyweds or previously solemnized marriages.",
      points: [
        "Complete Saral Haryana online application preparation & fee challan check.",
        "Document verification at the respective Ward / Tehsil Registrar office.",
        "Presence of Bride, Groom, and 2 adult witnesses with original IDs.",
        "Digitally signed Haryana Marriage Certificate issued after verification.",
      ],
    },
    {
      label: "Urgent / Tatkaal Registration Assistance",
      badge: "PRIORITY FILE AUDIT",
      timeline: "Fast-Track Slot Preparation",
      summary:
        "Designed for couples facing imminent Spouse Visa, Passport Tatkaal, or overseas travel deadlines needing zero-objection filing.",
      points: [
        "Same-day pre-audit of wedding proofs, DOB records, and joint affidavits.",
        "Strict name/father's name alignment check across Aadhaar, PAN & Passports.",
        "Priority appointment & registrar counter readiness checklist.",
        "Guidance on Annexure J fallback if Passport re-issue is needed immediately.",
      ],
    },
  ],
  checklistTitle: "Documents Required for Marriage Certificate in Sonipat",
  checklistSubtitle:
    "Every document below must match across Bride, Groom, and Witness IDs to avoid Registrar objections or delays.",
  checklist: [
    {
      title: "Age & Identity Proofs (Both)",
      detail:
        "Aadhaar Card, PAN Card, and Class 10th Marksheet / Birth Certificate / Passport proving legal marriage age (21+ Groom, 18+ Bride).",
      tag: "BRIDE & GROOM",
    },
    {
      title: "Sonipat Address Proofs",
      detail:
        "Aadhaar, Voter ID, Driving License, or Electricity/Utility proof showing residence of at least one spouse in Sonipat district.",
      tag: "JURISDICTION",
    },
    {
      title: "Wedding Card & Ceremony Photos",
      detail:
        "Printed Wedding Invitation Card, 2–4 clear ceremony photographs showing marriage rituals (e.g., varmala/pheras/nikah/anand karaj), plus joint passport photos.",
      tag: "PROOF OF MARRIAGE",
    },
    {
      title: "2 Witnesses + Affidavit",
      detail:
        "Aadhaar & PAN/Voter ID of two adult witnesses, signed marriage declaration/affidavit, and Temple/Gurdwara/Priestly certificate if applicable.",
      tag: "WITNESSES",
    },
  ],
  rulesTitle: "Witness Rules, Passport Spouse Addition & Common Pitfalls",
  rulesSubtitle:
    "Verify these key requirements before scheduling your Sonipat Registrar or POPSK Passport appointment.",
  rules: [
    "Witness Eligibility: Both witnesses must be adults (18+), carry original Aadhaar & one secondary photo ID, and appear with the couple on the verification date.",
    "Passport Spouse Name Addition: While POPSK accepts Annexure J (Joint Declaration) if a Marriage Certificate isn't ready, embassies and dependent visas strictly require an official Registrar Marriage Certificate.",
    "Surname Change Alignment: If updating the bride's surname after marriage, align Aadhaar first or carry the registered Marriage Certificate alongside Gazette/affidavit guidance.",
    "Jurisdiction Check: Registration applies in the sub-district/municipal limit where the marriage took place or where either spouse resides in Sonipat.",
  ],
  faqs: [
    {
      q: "How long does it take to get a Marriage Certificate in Sonipat?",
      a: "Under the normal Haryana registration route, verification and issuance typically take around 15 to 30 working days after submission depending on jurisdiction workload. If you have urgent visa or passport deadlines, our Sonipat desk helps prepare a zero-error file for priority/Tatkaal processing where eligible.",
    },
    {
      q: "Who can be a witness for Marriage Certificate registration in Haryana?",
      a: "Any two adults (aged 18 years or above)—including parents, siblings, relatives, or friends—who attended the marriage and hold valid original Aadhaar and photo ID proof (PAN/Voter ID/Passport) can sign and appear as witnesses.",
    },
    {
      q: "Is a Marriage Certificate mandatory to add a spouse's name to an Indian Passport?",
      a: "For Indian Passport spouse-name addition at POPSK/PSK, applicants can apply using either a registered Marriage Certificate OR Annexure J (Joint Declaration signed by both husband and wife with a joint photograph). However, for foreign Spouse Visas, PR, and Apostille legalization, the registered Marriage Certificate is mandatory.",
    },
    {
      q: "What if our marriage took place years ago and we never registered it?",
      a: "Older marriages can still be registered in Sonipat with supporting marriage proofs (old wedding invitation, ceremony photos, children's birth certificates if applicable, joint address proof, affidavit, and 2 witnesses). Send your available papers on WhatsApp (+91-70829-42901) for a quick pre-check.",
    },
  ],
  crossLinks: [
    {
      href: "/passport-annexure-j",
      eyebrow: "SPOUSE PASSPORT ADDITION",
      title: "Passport Annexure J Guide",
      desc: "Adding a spouse's name to your passport right away? Check Annexure J joint declaration & joint photo rules.",
    },
    {
      href: "/book-call",
      eyebrow: "10-MIN EXPERT CALL",
      title: "Book a Consultation Call",
      desc: "1st 10-minute Google Meet consultation is FREE — verify witness IDs, surname rules & timelines.",
    },
    {
      href: "/apostille-services-india",
      eyebrow: "OVERSEAS SPOUSE VISA",
      title: "MEA Marriage Certificate Apostille",
      desc: "Moving abroad? Get your Haryana Marriage Certificate SDM/MEA Apostilled for Hague & embassy use.",
    },
  ],
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Sonipat Hub", path: "/passport-agent-sonipat" },
  { name: "Marriage Certificate in Sonipat", path: PAGE_PATH },
]);

const faqSchema = getFaqJsonLd(MARRIAGE_CERT_DATA.faqs);

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Marriage Certificate Registration Assistance in Sonipat",
  serviceType: "Marriage Registration & Document Pre-Audit",
  provider: {
    "@type": "LocalBusiness",
    name: "The Passports Experts — Sonipat HQ",
    telephone: SUPPORT_PHONE,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town",
      addressLocality: "Sonipat",
      addressRegion: "Haryana",
      postalCode: "131001",
      addressCountry: "IN",
    },
  },
  areaServed: "Sonipat, Haryana",
  url: PAGE_URL,
};

export default function SonipatMarriageCertificatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SonipatDocumentPageClient data={MARRIAGE_CERT_DATA} />
    </>
  );
}

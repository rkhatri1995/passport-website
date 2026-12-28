import React from "react";
import type { Metadata } from "next";
import LegalDocumentLayout, { type LegalSectionBlock } from "@/components/LegalDocumentLayout";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/terms-and-conditions`;

export const metadata: Metadata = {
  title: "Terms & Conditions | The Passports Experts",
  description:
    "Terms and conditions governing genuine document requirements, consultancy scope boundaries, intellectual property, and Indian governing law for The Passports Experts.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Terms & Conditions | The Passports Experts",
    description:
      "Service scope, genuine documentation rules, intellectual property notice, and governing law for The Passports Experts.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Terms & Conditions", path: "/terms-and-conditions" },
]);

const SECTIONS: LegalSectionBlock[] = [
  {
    heading: "1. Genuine Documents & Lawful Applications Only",
    paragraphs: [
      "By engaging The Passports Experts, you represent and warrant that every identity record, address proof, birth certificate, marksheet, and declaration you provide is 100% authentic, accurate, and lawfully issued to you.",
      "We maintain a strict zero-tolerance policy against forged, altered, backdated, or fabricated proofs, as well as unlawful duplicate applications (such as applying for a second active Indian passport, holding duplicate PAN cards, or suppressing prior passport/rejection history). Any suspected misrepresentation will result in immediate termination of service.",
    ],
  },
  {
    heading: "2. Scope of Consultancy Services",
    paragraphs: [
      "Our scope is limited strictly to private document pre-audit, guidance on official MEA/statutory requirements, annexure formatting, online portal form filling, and appointment slot orientation.",
      "You remain solely responsible for reviewing your draft form before final submission, paying statutory government fees where applicable, carrying original supporting documents in person to the PSK/POPSK or authority counter, completing biometrics, and cooperating truthfully with police verification.",
    ],
  },
  {
    heading: "3. Intellectual Property Notice",
    paragraphs: [
      "All original written guides, structured checklists, layouts, graphics, and informational content published on thepassportsexperts.com are the intellectual property of The Passports Experts unless expressly attributed to public statutory acts or official government circulars. Unauthorized commercial scraping, mirroring, or republication is prohibited.",
    ],
  },
  {
    heading: "4. Communication, Disputes & Governing Law",
    paragraphs: [
      "If you have any concern regarding a service rendered, payment reconciliation, or draft accuracy, we encourage contacting us promptly via WhatsApp (7082942901) or email (infotech@thepassportsexperts.com) so we can review records and resolve the matter amicably and transparently.",
      "These Terms & Conditions and any disputes arising out of or in connection with our services are governed by and construed in accordance with the laws of India, subject to applicable statutory consumer and civil rights without arbitrary or unfair claim cutoffs.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LegalDocumentLayout
        currentPath="/terms-and-conditions"
        title="Terms & Conditions"
        subtitle="Rules on genuine documentation, private consultancy scope boundaries, intellectual property, and Indian governing law."
        calloutTitle="Authentic Records Requirement"
        calloutBody="Assistance is provided exclusively for genuine applicants submitting authentic documents and lawful single-identity applications under Indian law."
        sections={SECTIONS}
      />
    </>
  );
}

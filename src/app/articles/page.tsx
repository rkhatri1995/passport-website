import React from "react";
import { Metadata } from "next";
import EditorialHubClient, { type EditorialPostItem } from "@/components/EditorialHubClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/articles`;

export const metadata: Metadata = {
  title: "Passport & Documentation Articles | MEA Rules, Annexures & RPO Guides",
  description:
    "In-depth articles on Indian Passport Seva documentation, Tatkaal 3-of-13 eligibility rules, Annexure J declarations, Police Verification clearance, and fee schedules.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Passport & Documentation Articles | The Passports Experts",
    description:
      "Structured Pan-India articles on Indian passport rules, Tatkaal verification, Annexures C–J, and apostilles.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const ARTICLES_LIST: EditorialPostItem[] = [
  {
    title: "Tatkaal 3-of-13 Document Rule Explained (2026 Checklist)",
    excerpt:
      "Understand every qualifying document on MEA's official 13-item list, character-matching requirements across Aadhaar & PAN, and Tatkaal disqualifiers.",
    category: "TATKAAL RULES",
    readTime: "6 min read",
    dateLabel: "2026 Guide",
    href: "/tatkaal-3-out-of-13-documents-rule",
  },
  {
    title: "Annexure J Complete Guide: Adding Spouse Name Without Marriage Certificate",
    excerpt:
      "Step-by-step instructions for drafting the Joint Declaration (Annexure J), photograph cross-signing rules, and PSK counter compliance.",
    category: "ANNEXURES",
    readTime: "5 min read",
    dateLabel: "2026 Guide",
    href: "/passport-annexure-j",
  },
  {
    title: "Pre-PV vs. Post-PV Police Verification & File Hold Resolution",
    excerpt:
      "Learn how local thana verification works for Normal and Tatkaal applications, two-witness rules, and clearing adverse or pending status.",
    category: "VERIFICATION",
    readTime: "7 min read",
    dateLabel: "2026 Guide",
    href: "/passport-police-verification-guide",
  },
  {
    title: "Complete Directory of Passport Annexures (C, D, E, F, G, H & J)",
    excerpt:
      "Know which official declaration applies for minors, single parents, lost or damaged booklets, and Government/PSU No-Objection Certificates.",
    category: "FORMS",
    readTime: "6 min read",
    dateLabel: "2026 Guide",
    href: "/passport-annexures",
  },
  {
    title: "Indian Passport Fee Table: Normal vs. Tatkaal & 36p vs. 60p",
    excerpt:
      "Updated statutory fee schedule covering adult 10-year booklets, minors under 18, Lost/Damaged re-issue charges, and PCC fees.",
    category: "FEES & SLOTS",
    readTime: "4 min read",
    dateLabel: "2026 Guide",
    href: "/passport-fees-india",
  },
  {
    title: "Pan-India Passport Document Checklist & Non-ECR (ECNR) Rules",
    excerpt:
      "Verify DOB proofs, rental address documentation, 10th pass ECNR exemption certificates, and mismatch remedies before booking a slot.",
    category: "CHECKLIST",
    readTime: "5 min read",
    dateLabel: "2026 Guide",
    href: "/passport-document-checklist",
  },
];

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Articles", path: "/articles" },
]);

export default function ArticlesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <EditorialHubClient
        mode="articles"
        title="Passport & Legalization Reference Articles"
        subtitle="Authoritative reference articles explaining MEA Passport Seva rules, Tatkaal eligibility combinations, Annexure drafting, and police verification clearances across India."
        posts={ARTICLES_LIST}
        faqHref="/faqs/articles"
      />
    </>
  );
}

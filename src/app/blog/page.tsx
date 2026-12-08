import React from "react";
import { Metadata } from "next";
import EditorialHubClient, { type EditorialPostItem } from "@/components/EditorialHubClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/blog`;

export const metadata: Metadata = {
  title: "Passport & Documentation Blog | Updates, RPO Advisories & Travel Tips",
  description:
    "Read practical updates from The Passports Experts on Indian passport renewals, urgent Tatkaal slots, PCC for work visas, lost booklet FIRs, and RPO scheduling.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Blog | The Passports Experts",
    description:
      "Insights, RPO slot timings, and practical documentation walkthroughs for Indian citizens.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const BLOG_POSTS: EditorialPostItem[] = [
  {
    title: "How to Prepare an Error-Free Tatkaal Application Across 37 RPOs",
    excerpt:
      "Why minor name or parent-name discrepancies trigger instant counter rejections at PSKs and how pre-verifying your 3 documents prevents wasted fees.",
    category: "TATKAAL DESK",
    readTime: "5 min read",
    dateLabel: "Editorial",
    href: "/tatkaal-passport-assistance",
  },
  {
    title: "Renewing an Expired Indian Passport While Living in a Rented Home",
    excerpt:
      "Practical address-proof combinations for working professionals and students residing outside their home state under Apply Anywhere in India rules.",
    category: "RENEWAL TIPS",
    readTime: "5 min read",
    dateLabel: "Editorial",
    href: "/passport-renewal-india",
  },
  {
    title: "Lost or Water-Damaged Passport: FIR Filing & Annexure F Walkthrough",
    excerpt:
      "What counts as severe damage versus normal wear, how to file an accurate lost report, and expected RPO scrutiny before booklet replacement.",
    category: "LOST & DAMAGED",
    readTime: "6 min read",
    dateLabel: "Editorial",
    href: "/lost-damaged-passport-india",
  },
  {
    title: "First-Time Adult Passport: Common Aadhaar & 10th Marksheet Pitfalls",
    excerpt:
      "A pre-appointment walkthrough for college students and first-time applicants ensuring smooth Non-ECR status and fast dispatch.",
    category: "FRESH PASSPORT",
    readTime: "4 min read",
    dateLabel: "Editorial",
    href: "/fresh-passport-india",
  },
  {
    title: "Police Clearance Certificate (PCC) Readiness for PR & Overseas Jobs",
    excerpt:
      "When an active passport address differs from your present address, update steps before booking a PSK PCC appointment for Canada, UAE, UK, or Europe.",
    category: "IMMIGRATION & PCC",
    readTime: "5 min read",
    dateLabel: "Editorial",
    href: "/police-clearance-certificate-pcc",
  },
  {
    title: "Understanding MEA Apostille & State HRD / SDM Authentication Workflows",
    excerpt:
      "Clear breakdown of personal, educational, and commercial document legalization requirements for Hague Convention destination countries.",
    category: "APOSTILLES",
    readTime: "5 min read",
    dateLabel: "Editorial",
    href: "/apostille-services-india",
  },
];

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
]);

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <EditorialHubClient
        mode="blog"
        title="The Passports Experts Blog & Advisories"
        subtitle="Practical walkthroughs, RPO slot advisories, and field notes on Indian passport renewals, Tatkaal processing, Police Clearance Certificates, and apostille workflows."
        posts={BLOG_POSTS}
        faqHref="/faqs/blog"
      />
    </>
  );
}

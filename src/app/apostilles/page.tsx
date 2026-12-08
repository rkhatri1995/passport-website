import React from "react";
import { Metadata } from "next";
import ComingSoonServiceClient from "@/components/ComingSoonServiceClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/apostilles`;

export const metadata: Metadata = {
  title: "Apostilles — Coming Soon",
  description:
    "MEA Apostilles portal desk at The Passports Experts is coming soon. Explore our available passport services or view Apostille FAQs in the meantime.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Apostilles — Coming Soon | The Passports Experts",
    description: "MEA Apostilles service desk launching soon.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Apostilles", path: "/apostilles" },
]);

export default function ApostillesComingSoonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ComingSoonServiceClient
        serviceTitle="Apostilles"
        badgeText="LAUNCHING SOON"
        description="Our dedicated digital intake portal for MEA Hague Apostilles, HRD/Home Department state legalization, and Embassy Attestation is coming soon."
        faqHref="/faqs/apostilles"
        guideHref="/apostille-services-india"
        guideLabel="Read MEA Apostille Guide"
      />
    </>
  );
}

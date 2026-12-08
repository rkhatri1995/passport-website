import React from "react";
import { Metadata } from "next";
import ComingSoonServiceClient from "@/components/ComingSoonServiceClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/pcc`;

export const metadata: Metadata = {
  title: "PCC (Police Clearance Certificate) — Coming Soon",
  description:
    "Our dedicated PCC intake portal at The Passports Experts is coming soon. Check our Passport Services or Police Clearance FAQs in the meantime.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "PCC — Coming Soon | The Passports Experts",
    description: "Police Clearance Certificate (PCC) portal launching soon.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "PCC", path: "/pcc" },
]);

export default function PccComingSoonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ComingSoonServiceClient
        serviceTitle="PCC"
        badgeText="COMING SOON"
        description="Our dedicated standalone intake portal for Police Clearance Certificates (PCC) for work permits, PR, and global immigration is coming soon."
        faqHref="/faqs/pcc"
        guideHref="/police-clearance-certificate-pcc"
        guideLabel="View PCC Documentation Guide"
      />
    </>
  );
}

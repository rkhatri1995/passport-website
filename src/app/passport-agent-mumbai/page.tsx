import React from "react";
import { Metadata } from "next";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getMetroCityJsonLd, getFaqJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Agent & Consultant for Mumbai | 100% Digital Assistance",
  description: "100% Online passport consultancy for Mumbai applicants. Remote document vetting, Tatkaal priority booking for PSK Lower Parel, Andheri, and Malad.",
};

const MUMBAI_FAQS = [
  {
    q: "Do I need to visit your office in person to get passport assistance in Mumbai?",
    a: "No. Our services for Mumbai are 100% online. You simply upload your documents securely via WhatsApp or our online intake form. Our senior compliance team audits every character, formats your forms, and reserves your verified appointment slot at your preferred Mumbai PSK."
  },
  {
    q: "Which Passport Seva Kendras (PSKs) operate under RPO Mumbai?",
    a: "RPO Mumbai (BKC Bandra) operates major Passport Seva Kendras at Lower Parel (Trade World), Andheri East, and Malad. In addition, POPSKs operate across Navi Mumbai, Thane, and Kalyan."
  },
  {
    q: "How does Mumbai Police Special Branch verification work for passport holders?",
    a: "In Mumbai, police verification is coordinated through the Mumbai Police Special Branch (SB-II, CID). Following your PSK counter submission, your local police station will call you to verify physical residence documents and address tenure."
  },
  {
    q: "Can Mumbai citizens living on rent apply with a leave-and-license agreement?",
    a: "Yes. In Maharashtra, a Registered Leave and License Agreement registered with the Department of Registration and Stamps (e-filing) is officially accepted as valid residential address proof when supported by utility bills."
  },
  {
    q: "Can seafarers (Merchant Navy) and offshore workers in Mumbai get expedited passport renewal?",
    a: "Yes. Merchant Navy personnel with Continuous Discharge Certificates (CDC) or urgent sea contracts qualify for priority Tatkaal processing. Our team drafts company sponsorship annexures for instant approval."
  }
];

const mumbaiServiceSchema = getMetroCityJsonLd({
  slug: "passport-agent-mumbai",
  cityName: "Mumbai",
  stateOrRegion: "Maharashtra",
  description: "100% Online passport consultancy for Mumbai applicants. Remote document vetting, Tatkaal priority booking for PSK Lower Parel, Andheri, and Malad."
});

const mumbaiFaqSchema = getFaqJsonLd(MUMBAI_FAQS);

export default function MumbaiPassportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mumbaiServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mumbaiFaqSchema) }}
      />
      <CityPageTemplate
      cityName="Mumbai"
      stateOrRegion="Maharashtra"
      isPhysicalHub={false}
      addressOrCoverage="100% Online Digital Documentation Services across Greater Mumbai, Navi Mumbai, Thane & Kalyan"
      pskList={[
        "PSK Lower Parel (Trade World)",
        "PSK Andheri East",
        "PSK Malad West",
        "RPO Mumbai (Bandra Kurla Complex)",
        "POPSK Thane & Navi Mumbai"
      ]}
      metaDescription="100% Online passport consultancy for Mumbai applicants."
      heroHeadline="Online Passport Agent & Consultant for Mumbai (100% Digital)"
      heroDescription="Get expert passport assistance in Mumbai without visiting an office. 100% online document audit, form filing, and Tatkaal appointment booking for PSK Lower Parel, Andheri, Malad, and Thane."
      faqs={MUMBAI_FAQS}
    />
    </>
  );
}

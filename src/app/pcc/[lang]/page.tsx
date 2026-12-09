import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import PccReaderClient from "@/components/PccReaderClient";
import { PCC_GUIDELINES_DATA, type PccLanguage } from "@/data/pccGuidelines";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "english" }, { lang: "hindi" }];
}

function isValidLang(value: string): value is PccLanguage {
  return value === "english" || value === "hindi";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) {
    return {};
  }

  const data = PCC_GUIDELINES_DATA[lang];
  const canonicalUrl = `${BASE_URL}/pcc/${lang}`;
  const langLabel = lang === "hindi" ? "Hindi" : "English";

  return {
    title: `${data.pageTitle} (${langLabel}) | The Passports Experts`,
    description:
      lang === "hindi"
        ? "पुलिस क्लीयरेंस प्रमाणपत्र (PCC) के लिए आधिकारिक MEA दिशानिर्देश, 17 ECR देशों की सूची, आवश्यक दस्तावेज़, और विदेश में रहने वाले भारतीयों के नियम हिन्दी में पढ़ें।"
        : "Read official MEA Police Clearance Certificate (PCC) eligibility, Tourist Visa exclusions, 17 ECR countries employment checklist, Non-ECR & Dependent rules, and Indian Missions abroad rules.",
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${BASE_URL}/pcc/english`,
        hi: `${BASE_URL}/pcc/hindi`,
      },
    },
    openGraph: {
      title: `${data.pageTitle} (${langLabel})`,
      description: data.whatIsBody,
      url: canonicalUrl,
      type: "article",
      siteName: "The Passports Experts",
      images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
    },
  };
}

export default async function PccReaderPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) {
    notFound();
  }

  const typedLang: PccLanguage = lang;
  const data = PCC_GUIDELINES_DATA[typedLang];
  const pageUrl = `${BASE_URL}/pcc/${typedLang}`;

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "PCC Guidelines", path: "/pcc" },
    {
      name: typedLang === "hindi" ? "हिन्दी (Hindi)" : "English",
      path: `/pcc/${typedLang}`,
    },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: data.pageTitle,
    description: data.whatIsBody,
    inLanguage: typedLang === "hindi" ? "hi-IN" : "en-IN",
    dateModified: "2026-04-03",
    author: {
      "@type": "Organization",
      name: "Ministry of External Affairs, Government of India",
    },
    publisher: {
      "@type": "Organization",
      name: "The Passports Experts",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
      },
    },
    mainEntityOfPage: pageUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <PccReaderClient data={data} lang={typedLang} />
    </>
  );
}

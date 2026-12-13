import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import ApostillesReaderClient from "@/components/ApostillesReaderClient";
import {
  APOSTILLE_GUIDELINES_DATA,
  type ApostilleLanguage,
} from "@/data/apostilleGuidelines";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "english" }, { lang: "hindi" }];
}

function isValidLang(value: string): value is ApostilleLanguage {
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

  const data = APOSTILLE_GUIDELINES_DATA[lang];
  const canonicalUrl = `${BASE_URL}/apostilles/${lang}`;
  const langLabel = lang === "hindi" ? "Hindi" : "English";

  return {
    title: `${data.pageTitle} (${langLabel}) | The Passports Experts`,
    description:
      lang === "hindi"
        ? "विदेश मंत्रालय (MEA) के आधिकारिक सत्यापन / एपोस्टील दिशानिर्देश, हेग कन्वेंशन, ई-सनद, आउटसोर्स सेवा प्रदाता, 16 विकेंद्रीकृत RPO, और शुल्क संरचना हिन्दी में पढ़ें।"
        : "Read official MEA Consular Services guidelines on Hague Apostille vs Normal Attestation, e-Sanad, RAC authentication, authorized outsource centres, 16 RPOs, and official fee structure.",
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${BASE_URL}/apostilles/english`,
        hi: `${BASE_URL}/apostilles/hindi`,
      },
    },
    openGraph: {
      title: `${data.pageTitle} (${langLabel})`,
      description: data.introBody,
      url: canonicalUrl,
      type: "article",
      siteName: "The Passports Experts",
      images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
    },
  };
}

export default async function ApostillesReaderPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) {
    notFound();
  }

  const typedLang: ApostilleLanguage = lang;
  const data = APOSTILLE_GUIDELINES_DATA[typedLang];
  const pageUrl = `${BASE_URL}/apostilles/${typedLang}`;

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Apostilles", path: "/apostilles" },
    {
      name: typedLang === "hindi" ? "हिन्दी (Hindi)" : "English",
      path: `/apostilles/${typedLang}`,
    },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: data.pageTitle,
    description: data.introBody,
    inLanguage: typedLang === "hindi" ? "hi-IN" : "en-IN",
    dateModified: "2026-11-28",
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
      <ApostillesReaderClient data={data} lang={typedLang} />
    </>
  );
}

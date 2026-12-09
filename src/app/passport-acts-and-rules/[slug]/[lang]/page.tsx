import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import ActRuleReaderClient from "@/components/ActRuleReaderClient";
import {
  PASSPORT_ACTS_AND_RULES,
  PASSPORT_ACTS_RULES_BY_SLUG,
  type ActRuleLanguage,
} from "@/data/passportActsAndRules";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

export const dynamicParams = false;

const LANGUAGES: ActRuleLanguage[] = ["english", "hindi"];

export function generateStaticParams() {
  return PASSPORT_ACTS_AND_RULES.flatMap((doc) =>
    LANGUAGES.map((lang) => ({
      slug: doc.slug,
      lang,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}): Promise<Metadata> {
  const { slug, lang } = await params;
  const doc = PASSPORT_ACTS_RULES_BY_SLUG[slug];
  if (!doc || (lang !== "english" && lang !== "hindi")) return {};

  const content = lang === "hindi" ? doc.hindi : doc.english;
  const canonicalUrl = `${BASE_URL}/passport-acts-and-rules/${slug}/${lang}`;

  return {
    title: `${doc.cardTitle} (${lang === "hindi" ? "Hindi" : "English"})`,
    description: content.overview,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${content.title} | The Passports Experts`,
      description: content.overview,
      url: canonicalUrl,
      type: "article",
      siteName: "The Passports Experts",
      images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
    },
  };
}

export default async function ActRuleLanguagePage({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}) {
  const { slug, lang } = await params;
  const doc = PASSPORT_ACTS_RULES_BY_SLUG[slug];
  if (!doc || (lang !== "english" && lang !== "hindi")) {
    notFound();
  }

  const typedLang = lang as ActRuleLanguage;
  const content = typedLang === "hindi" ? doc.hindi : doc.english;

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Passport Acts & Rules", path: "/passport-acts-and-rules" },
    {
      name: `${doc.cardTitle} (${typedLang === "hindi" ? "Hindi" : "English"})`,
      path: `/passport-acts-and-rules/${slug}/${typedLang}`,
    },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: content.title,
    description: content.overview,
    inLanguage: typedLang === "hindi" ? "hi-IN" : "en-IN",
    publisher: {
      "@type": "Organization",
      name: "The Passports Experts",
      url: BASE_URL,
    },
    mainEntityOfPage: `${BASE_URL}/passport-acts-and-rules/${slug}/${typedLang}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ActRuleReaderClient doc={doc} lang={typedLang} />
    </>
  );
}

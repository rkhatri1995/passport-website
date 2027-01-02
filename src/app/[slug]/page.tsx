import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import StatePageTemplate from "@/components/StatePageTemplate";
import CityPageTemplate from "@/components/CityPageTemplate";
import PassportServicePageView from "@/components/PassportServicePageView";
import { getStateBlueprint, getActiveStateSlugs } from "@/data/states";
import { getCityBySlug, getDynamicCitySlugs } from "@/data/cities";
import {
  getNonCorePassportServiceSlugs,
  getPassportServiceBySlug,
} from "@/lib/passportServices";
import {
  getNonCoreApostilleServiceSlugs,
  getApostilleServiceBySlug,
} from "@/lib/apostilleServices";
import { getVisaServiceSlugs, getVisaServiceBySlug } from "@/lib/visaServices";
import {
  getVoterServiceSlugs,
  getVoterServiceBySlug,
} from "@/lib/voterServices";
import {
  getGazetteServiceSlugs,
  getGazetteServiceBySlug,
} from "@/lib/gazetteServices";
import { getMsmeServiceSlugs, getMsmeServiceBySlug } from "@/lib/msmeServices";
import { getLocServiceSlugs, getLocServiceBySlug } from "@/lib/locServices";
import { getPanServiceSlugs, getPanServiceBySlug } from "@/lib/panServices";
import { BUSINESS_CONFIG } from "@/lib/businessConfig";
import {
  BASE_URL,
  LOGO_URL,
  getStateServiceJsonLd,
  getMetroCityJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

const STATE_PREFIX = "passport-services-in-";
const CITY_PREFIX = "passport-agent-";

export const dynamicParams = false;

export function generateStaticParams() {
  const stateParams = getActiveStateSlugs().map((stateSlug) => ({
    slug: `${STATE_PREFIX}${stateSlug}`,
  }));

  const cityParams = getDynamicCitySlugs().map((citySlug) => ({
    slug: `${CITY_PREFIX}${citySlug}`,
  }));

  const passportServiceParams = getNonCorePassportServiceSlugs().map((s) => ({
    slug: s,
  }));

  const apostilleServiceParams = getNonCoreApostilleServiceSlugs().map((s) => ({
    slug: s,
  }));

  const visaServiceParams = getVisaServiceSlugs().map((s) => ({
    slug: s,
  }));

  const voterServiceParams = getVoterServiceSlugs().map((s) => ({
    slug: s,
  }));

  const gazetteServiceParams = getGazetteServiceSlugs().map((s) => ({
    slug: s,
  }));

  const msmeServiceParams = getMsmeServiceSlugs().map((s) => ({
    slug: s,
  }));

  const locServiceParams = getLocServiceSlugs().map((s) => ({
    slug: s,
  }));

  const panServiceParams = getPanServiceSlugs().map((s) => ({
    slug: s,
  }));

  return [
    ...stateParams,
    ...cityParams,
    ...passportServiceParams,
    ...panServiceParams,
    ...apostilleServiceParams,
    ...visaServiceParams,
    ...voterServiceParams,
    ...gazetteServiceParams,
    ...msmeServiceParams,
    ...locServiceParams,
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (slug.startsWith(STATE_PREFIX)) {
    const stateSlug = slug.slice(STATE_PREFIX.length);
    const state = getStateBlueprint(stateSlug);
    if (!state) return {};

    const canonicalUrl = `${BASE_URL}/${slug}`;
    return {
      title: state.seoTitle,
      description: state.seoDescription,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title: state.seoTitle,
        description: state.seoDescription,
        url: canonicalUrl,
        type: "website",
        siteName: "The Passports Experts",
        images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
      },
    };
  }

  if (slug.startsWith(CITY_PREFIX)) {
    const citySlug = slug.slice(CITY_PREFIX.length);
    const city = getCityBySlug(citySlug);
    if (!city || city.hasStaticRoute) return {};

    const canonicalUrl = `${BASE_URL}/${slug}`;
    return {
      title: city.metaTitle,
      description: city.metaDescription,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title: city.metaTitle,
        description: city.metaDescription,
        url: canonicalUrl,
        type: "website",
        siteName: "The Passports Experts",
        images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
      },
    };
  }

  const passportService = getPassportServiceBySlug(slug);
  if (passportService && !passportService.isExistingCoreRoute) {
    const canonicalUrl = `${BASE_URL}${passportService.slug}`;
    const title = passportService.seo?.metaTitle || passportService.name;
    const description =
      passportService.seo?.metaDescription || passportService.shortDescription;
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: "website",
        siteName: BUSINESS_CONFIG.brandName,
        images: [{ url: LOGO_URL, alt: BUSINESS_CONFIG.brandName }],
      },
    };
  }

  const apostilleService = getApostilleServiceBySlug(slug);
  if (apostilleService && !apostilleService.isExistingCoreRoute) {
    const canonicalUrl = `${BASE_URL}${apostilleService.slug}`;
    const title = apostilleService.seo?.metaTitle || apostilleService.name;
    const description =
      apostilleService.seo?.metaDescription ||
      apostilleService.shortDescription;
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: "website",
        siteName: BUSINESS_CONFIG.brandName,
        images: [{ url: LOGO_URL, alt: BUSINESS_CONFIG.brandName }],
      },
    };
  }

  const visaService = getVisaServiceBySlug(slug);
  if (visaService) {
    const canonicalUrl = `${BASE_URL}${visaService.slug}`;
    const title = visaService.seo?.metaTitle || visaService.name;
    const description =
      visaService.seo?.metaDescription || visaService.shortDescription;
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: "website",
        siteName: BUSINESS_CONFIG.brandName,
        images: [{ url: LOGO_URL, alt: BUSINESS_CONFIG.brandName }],
      },
    };
  }

  const voterService = getVoterServiceBySlug(slug);
  if (voterService) {
    const canonicalUrl = `${BASE_URL}${voterService.slug}`;
    const title = voterService.seo?.metaTitle || voterService.name;
    const description =
      voterService.seo?.metaDescription || voterService.shortDescription;
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: "website",
        siteName: BUSINESS_CONFIG.brandName,
        images: [{ url: LOGO_URL, alt: BUSINESS_CONFIG.brandName }],
      },
    };
  }

  const gazetteService = getGazetteServiceBySlug(slug);
  if (gazetteService) {
    const canonicalUrl = `${BASE_URL}${gazetteService.slug}`;
    const title = gazetteService.seo?.metaTitle || gazetteService.name;
    const description =
      gazetteService.seo?.metaDescription || gazetteService.shortDescription;
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: "website",
        siteName: BUSINESS_CONFIG.brandName,
        images: [{ url: LOGO_URL, alt: BUSINESS_CONFIG.brandName }],
      },
    };
  }

  const msmeService = getMsmeServiceBySlug(slug);
  if (msmeService) {
    const canonicalUrl = `${BASE_URL}${msmeService.slug}`;
    const title = msmeService.seo?.metaTitle || msmeService.name;
    const description =
      msmeService.seo?.metaDescription || msmeService.shortDescription;
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: "website",
        siteName: BUSINESS_CONFIG.brandName,
        images: [{ url: LOGO_URL, alt: BUSINESS_CONFIG.brandName }],
      },
    };
  }

  const locService = getLocServiceBySlug(slug);
  if (locService) {
    const canonicalUrl = `${BASE_URL}${locService.slug}`;
    const title = locService.seo?.metaTitle || locService.name;
    const description =
      locService.seo?.metaDescription || locService.shortDescription;
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: "website",
        siteName: BUSINESS_CONFIG.brandName,
        images: [{ url: LOGO_URL, alt: BUSINESS_CONFIG.brandName }],
      },
    };
  }

  const panService = getPanServiceBySlug(slug);
  if (panService) {
    const canonicalUrl = `${BASE_URL}${panService.slug}`;
    const title = panService.seo?.metaTitle || panService.name;
    const description =
      panService.seo?.metaDescription || panService.shortDescription;
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: "website",
        siteName: BUSINESS_CONFIG.brandName,
        images: [{ url: LOGO_URL, alt: BUSINESS_CONFIG.brandName }],
      },
    };
  }

  return {};
}

export default async function DynamicLocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug.startsWith(STATE_PREFIX)) {
    const stateSlug = slug.slice(STATE_PREFIX.length);
    const state = getStateBlueprint(stateSlug);
    if (!state) notFound();

    const serviceSchema = getStateServiceJsonLd({
      slug: state.slug,
      stateName: state.name,
      description: state.seoDescription,
      districts: state.districts.map((d) => d.name),
      services: state.services.map((s) => ({
        title: s.title,
        description: s.description,
      })),
    });
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: `Passport Services in ${state.name}`, path: `/${slug}` },
    ]);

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
        <StatePageTemplate state={state} />
      </>
    );
  }

  if (slug.startsWith(CITY_PREFIX)) {
    const citySlug = slug.slice(CITY_PREFIX.length);
    const city = getCityBySlug(citySlug);
    if (!city || city.hasStaticRoute) notFound();

    const cityServiceSchema = getMetroCityJsonLd({
      slug: `${CITY_PREFIX}${city.slug}`,
      cityName: city.name,
      stateOrRegion: city.stateName,
      description: city.metaDescription,
    });
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: city.stateName, path: `/passport-services-in-${city.stateSlug}` },
      { name: `Passport Agent in ${city.name}`, path: `/${slug}` },
    ]);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cityServiceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <CityPageTemplate
          cityName={city.name}
          stateOrRegion={city.stateName}
          isPhysicalHub={city.isPhysicalHub}
          addressOrCoverage={city.addressOrCoverage}
          pskList={city.pskList}
          metaDescription={city.metaDescription}
          heroHeadline={city.heroHeadline}
          heroDescription={city.heroDescription}
          faqSlug={slug}
        />
      </>
    );
  }

  const passportService = getPassportServiceBySlug(slug);
  if (passportService && !passportService.isExistingCoreRoute) {
    const pageUrl = `${BASE_URL}${passportService.slug}`;
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}/#service`,
      name: passportService.name,
      serviceType: `${passportService.subCategory} — Passport Documentation Consultancy`,
      description:
        passportService.seo?.metaDescription ||
        passportService.shortDescription,
      url: pageUrl,
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "LocalBusiness",
        name: BUSINESS_CONFIG.brandName,
        telephone: BUSINESS_CONFIG.phone,
        email: BUSINESS_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_CONFIG.streetAddress,
          addressLocality: BUSINESS_CONFIG.addressLocality,
          addressRegion: BUSINESS_CONFIG.addressRegion,
          postalCode: BUSINESS_CONFIG.postalCode,
          addressCountry: BUSINESS_CONFIG.addressCountry,
        },
        aggregateRating: BUSINESS_CONFIG.aggregateRatingSchema,
        openingHoursSpecification: BUSINESS_CONFIG.openingHoursSpecification,
      },
    };
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}/#faq`,
      mainEntity: (passportService.faqs ?? []).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: passportService.name, path: passportService.slug },
    ]);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <PassportServicePageView service={passportService} />
      </>
    );
  }

  const apostilleService = getApostilleServiceBySlug(slug);
  if (apostilleService && !apostilleService.isExistingCoreRoute) {
    const pageUrl = `${BASE_URL}${apostilleService.slug}`;
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}/#service`,
      name: apostilleService.name,
      serviceType: `${apostilleService.subCategory} — MEA Apostille & Attestation`,
      description:
        apostilleService.seo?.metaDescription ||
        apostilleService.shortDescription,
      url: pageUrl,
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "LocalBusiness",
        name: BUSINESS_CONFIG.brandName,
        telephone: BUSINESS_CONFIG.phone,
        email: BUSINESS_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_CONFIG.streetAddress,
          addressLocality: BUSINESS_CONFIG.addressLocality,
          addressRegion: BUSINESS_CONFIG.addressRegion,
          postalCode: BUSINESS_CONFIG.postalCode,
          addressCountry: BUSINESS_CONFIG.addressCountry,
        },
        aggregateRating: BUSINESS_CONFIG.aggregateRatingSchema,
        openingHoursSpecification: BUSINESS_CONFIG.openingHoursSpecification,
      },
    };
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}/#faq`,
      mainEntity: (apostilleService.faqs ?? []).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: apostilleService.name, path: apostilleService.slug },
    ]);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <PassportServicePageView service={apostilleService} domain="apostille" />
      </>
    );
  }

  const visaService = getVisaServiceBySlug(slug);
  if (visaService) {
    const pageUrl = `${BASE_URL}${visaService.slug}`;
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}/#service`,
      name: visaService.name,
      serviceType: `${visaService.subCategory} — Visa & Immigration Services`,
      description:
        visaService.seo?.metaDescription || visaService.shortDescription,
      url: pageUrl,
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "LocalBusiness",
        name: BUSINESS_CONFIG.brandName,
        telephone: BUSINESS_CONFIG.phone,
        email: BUSINESS_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_CONFIG.streetAddress,
          addressLocality: BUSINESS_CONFIG.addressLocality,
          addressRegion: BUSINESS_CONFIG.addressRegion,
          postalCode: BUSINESS_CONFIG.postalCode,
          addressCountry: BUSINESS_CONFIG.addressCountry,
        },
        aggregateRating: BUSINESS_CONFIG.aggregateRatingSchema,
        openingHoursSpecification: BUSINESS_CONFIG.openingHoursSpecification,
      },
    };
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}/#faq`,
      mainEntity: (visaService.faqs ?? []).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: visaService.name, path: visaService.slug },
    ]);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <PassportServicePageView service={visaService} domain="visa" />
      </>
    );
  }

  const voterService = getVoterServiceBySlug(slug);
  if (voterService) {
    const pageUrl = `${BASE_URL}${voterService.slug}`;
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}/#service`,
      name: voterService.name,
      serviceType: `${voterService.subCategory} — Voter ID Services`,
      description:
        voterService.seo?.metaDescription || voterService.shortDescription,
      url: pageUrl,
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "LocalBusiness",
        name: BUSINESS_CONFIG.brandName,
        telephone: BUSINESS_CONFIG.phone,
        email: BUSINESS_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_CONFIG.streetAddress,
          addressLocality: BUSINESS_CONFIG.addressLocality,
          addressRegion: BUSINESS_CONFIG.addressRegion,
          postalCode: BUSINESS_CONFIG.postalCode,
          addressCountry: BUSINESS_CONFIG.addressCountry,
        },
        aggregateRating: BUSINESS_CONFIG.aggregateRatingSchema,
        openingHoursSpecification: BUSINESS_CONFIG.openingHoursSpecification,
      },
    };
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}/#faq`,
      mainEntity: (voterService.faqs ?? []).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: voterService.name, path: voterService.slug },
    ]);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <PassportServicePageView service={voterService} domain="voter" />
      </>
    );
  }

  const gazetteService = getGazetteServiceBySlug(slug);
  if (gazetteService) {
    const pageUrl = `${BASE_URL}${gazetteService.slug}`;
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}/#service`,
      name: gazetteService.name,
      serviceType: `${gazetteService.subCategory} — Gazette of India Services`,
      description:
        gazetteService.seo?.metaDescription || gazetteService.shortDescription,
      url: pageUrl,
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "LocalBusiness",
        name: BUSINESS_CONFIG.brandName,
        telephone: BUSINESS_CONFIG.phone,
        email: BUSINESS_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_CONFIG.streetAddress,
          addressLocality: BUSINESS_CONFIG.addressLocality,
          addressRegion: BUSINESS_CONFIG.addressRegion,
          postalCode: BUSINESS_CONFIG.postalCode,
          addressCountry: BUSINESS_CONFIG.addressCountry,
        },
        aggregateRating: BUSINESS_CONFIG.aggregateRatingSchema,
        openingHoursSpecification: BUSINESS_CONFIG.openingHoursSpecification,
      },
    };
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}/#faq`,
      mainEntity: (gazetteService.faqs ?? []).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: gazetteService.name, path: gazetteService.slug },
    ]);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <PassportServicePageView service={gazetteService} domain="gazette" />
      </>
    );
  }

  const msmeService = getMsmeServiceBySlug(slug);
  if (msmeService) {
    const pageUrl = `${BASE_URL}${msmeService.slug}`;
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}/#service`,
      name: msmeService.name,
      serviceType: `${msmeService.subCategory} — Business & MSME (Udyam) Services`,
      description:
        msmeService.seo?.metaDescription || msmeService.shortDescription,
      url: pageUrl,
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "LocalBusiness",
        name: BUSINESS_CONFIG.brandName,
        telephone: BUSINESS_CONFIG.phone,
        email: BUSINESS_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_CONFIG.streetAddress,
          addressLocality: BUSINESS_CONFIG.addressLocality,
          addressRegion: BUSINESS_CONFIG.addressRegion,
          postalCode: BUSINESS_CONFIG.postalCode,
          addressCountry: BUSINESS_CONFIG.addressCountry,
        },
        aggregateRating: BUSINESS_CONFIG.aggregateRatingSchema,
        openingHoursSpecification: BUSINESS_CONFIG.openingHoursSpecification,
      },
    };
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}/#faq`,
      mainEntity: (msmeService.faqs ?? []).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: msmeService.name, path: msmeService.slug },
    ]);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <PassportServicePageView service={msmeService} domain="msme" />
      </>
    );
  }

  const locService = getLocServiceBySlug(slug);
  if (locService) {
    const pageUrl = `${BASE_URL}${locService.slug}`;
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}/#service`,
      name: locService.name,
      serviceType: `${locService.subCategory} — Legal Assistance — LOC`,
      description:
        locService.seo?.metaDescription || locService.shortDescription,
      url: pageUrl,
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "LocalBusiness",
        name: BUSINESS_CONFIG.brandName,
        telephone: BUSINESS_CONFIG.phone,
        email: BUSINESS_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_CONFIG.streetAddress,
          addressLocality: BUSINESS_CONFIG.addressLocality,
          addressRegion: BUSINESS_CONFIG.addressRegion,
          postalCode: BUSINESS_CONFIG.postalCode,
          addressCountry: BUSINESS_CONFIG.addressCountry,
        },
        aggregateRating: BUSINESS_CONFIG.aggregateRatingSchema,
        openingHoursSpecification: BUSINESS_CONFIG.openingHoursSpecification,
      },
    };
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}/#faq`,
      mainEntity: (locService.faqs ?? []).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: locService.name, path: locService.slug },
    ]);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <PassportServicePageView service={locService} domain="loc" />
      </>
    );
  }

  const panService = getPanServiceBySlug(slug);
  if (panService) {
    const pageUrl = `${BASE_URL}${panService.slug}`;
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}/#service`,
      name: panService.name,
      serviceType: `${panService.subCategory} — PAN Card Services`,
      description:
        panService.seo?.metaDescription || panService.shortDescription,
      url: pageUrl,
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      provider: {
        "@type": "LocalBusiness",
        name: BUSINESS_CONFIG.brandName,
        telephone: BUSINESS_CONFIG.phone,
        email: BUSINESS_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_CONFIG.streetAddress,
          addressLocality: BUSINESS_CONFIG.addressLocality,
          addressRegion: BUSINESS_CONFIG.addressRegion,
          postalCode: BUSINESS_CONFIG.postalCode,
          addressCountry: BUSINESS_CONFIG.addressCountry,
        },
        aggregateRating: BUSINESS_CONFIG.aggregateRatingSchema,
        openingHoursSpecification: BUSINESS_CONFIG.openingHoursSpecification,
      },
    };
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}/#faq`,
      mainEntity: (panService.faqs ?? []).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: panService.name, path: panService.slug },
    ]);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <PassportServicePageView service={panService} domain="pan" />
      </>
    );
  }

  notFound();
}

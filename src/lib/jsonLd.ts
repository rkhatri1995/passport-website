/**
 * JSON-LD Structured Data Generators for The Passport Experts
 * Compliant with schema.org specifications for SEO and Google Rich Results
 */

export const BASE_URL = "https://thepassportsexperts.com";
export const LOGO_URL = `${BASE_URL}/logo.png`;
export const SUPPORT_PHONE = "+91-70829-42901";

/**
 * 1. Global / Homepage Schema (ProfessionalService / Organization)
 */
export function getHomepageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${BASE_URL}/#organization`,
    name: "The Passport Experts",
    url: BASE_URL,
    logo: LOGO_URL,
    image: LOGO_URL,
    description:
      "Private passport consultancy and documentation assistance for new applications, renewals, Tatkaal appointments, and lost passports.",
    telephone: SUPPORT_PHONE,
    priceRange: "$$",
    areaServed: [
      "Delhi",
      "Sonipat",
      "Gurugram",
      "Noida",
      "Mumbai",
      "Bangalore",
      "Hyderabad",
      "Pune",
      "Chennai",
      "Kolkata"
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "SCO 2, Model Town, Old DC Road, Beside Post Office & POPSK",
      addressLocality: "Sonipat",
      addressRegion: "Haryana",
      postalCode: "131001",
      addressCountry: "IN"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "28.9868965",
      longitude: "77.0260556"
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        opens: "09:00",
        closes: "19:00"
      }
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "250",
      bestRating: "5",
      worstRating: "1"
    }
  };
}

/**
 * 2. Hub City Schema (LocalBusiness / ProfessionalService) for Delhi & Sonipat
 */
export interface HubCitySchemaParams {
  slug: string;
  cityName: string;
  stateOrRegion: string;
  description: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  latitude: string;
  longitude: string;
  localities: string[];
}

export function getHubCityJsonLd(params: HubCitySchemaParams) {
  const pageUrl = `${BASE_URL}/${params.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${pageUrl}/#localbusiness`,
    name: `The Passport Experts - ${params.cityName}`,
    url: pageUrl,
    logo: LOGO_URL,
    image: LOGO_URL,
    description: params.description,
    telephone: SUPPORT_PHONE,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: params.streetAddress,
      addressLocality: params.addressLocality,
      addressRegion: params.addressRegion,
      postalCode: params.postalCode,
      addressCountry: "IN"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: params.latitude,
      longitude: params.longitude
    },
    areaServed: params.localities.map((loc) => ({
      "@type": "AdministrativeArea",
      name: loc
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        opens: "09:00",
        closes: "19:00"
      }
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "250",
      bestRating: "5",
      worstRating: "1"
    }
  };
}

/**
 * 3. Metro City Schema (Service) for Online / Remote Consultation Cities
 */
export interface MetroCitySchemaParams {
  slug: string;
  cityName: string;
  stateOrRegion: string;
  description: string;
}

export function getMetroCityJsonLd(params: MetroCitySchemaParams) {
  const pageUrl = `${BASE_URL}/${params.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}/#service`,
    name: `Online Passport Agent & Documentation Assistance in ${params.cityName}`,
    serviceType: "Passport & Statutory Document Facilitation",
    url: pageUrl,
    description: params.description,
    provider: {
      "@type": "ProfessionalService",
      name: "The Passport Experts",
      url: BASE_URL,
      logo: LOGO_URL,
      telephone: SUPPORT_PHONE
    },
    areaServed: {
      "@type": "City",
      name: params.cityName,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: params.stateOrRegion
      }
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Passport Services in ${params.cityName}`,
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Tatkaal Fast-Track Passport Consultation",
            description:
              "Expedited priority Tatkaal appointment booking and document compliance audit."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Fresh Passport Application Assistance",
            description:
              "First-time passport application filing and counter appointment booking."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Passport Renewal & Re-issue Assistance",
            description:
              "Preserving travel continuity for expired passports, validity extension, or exhausted pages."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Lost or Damaged Passport Clearance",
            description:
              "Annexure F drafting and lost document counter clearance assistance."
          }
        }
      ]
    }
  };
}

/**
 * FAQPage Schema
 */
export function getFaqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a
      }
    }))
  };
}

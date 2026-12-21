/**
 * JSON-LD Structured Data Generators for The Passports Experts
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
    name: "The Passports Experts",
    url: BASE_URL,
    logo: LOGO_URL,
    image: LOGO_URL,
    description:
      "Pan-India private passport consultancy providing online form filing, document pre-verification, and PSK/POPSK appointment guidance for Fresh, Renewal, Tatkaal, Minor, and Lost passports.",
    telephone: SUPPORT_PHONE,
    email: "rahulcs690@gmail.com",
    founder: { "@type": "Person", name: "Rohit Khatri" },
    foundingDate: "2011",
    sameAs: [
      "https://www.instagram.com/passportsexperts/",
      "https://www.facebook.com/THEPASSPORTSEXPERTS",
      "https://www.youtube.com/@thepassportsexpert",
      "https://www.threads.com/@thepassportsexperts",
      "https://in.pinterest.com/passportsexperts/",
      "https://www.quora.com/profile/Rohit-Khatri-389",
      "https://www.indiamart.com/company/249755104",
      "https://www.justdial.com/Sonepat/The-Passports-Experts-Tharu/9999PX130-X130-260811024131-E1M2_BZDET",
      "https://maps.app.goo.gl/2HPLLq5uEwEEz75s9",
    ],
    priceRange: "₹499-₹999 consultancy, government fees separate",
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: BASE_URL,
      servicePhone: SUPPORT_PHONE,
      availableLanguage: ["English", "Hindi"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shop No 2, near Post Office Passport Seva Kendra (POPSK), opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town",
      addressLocality: "Sonipat",
      addressRegion: "Haryana",
      postalCode: "131001",
      addressCountry: "IN",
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
          "Saturday",
          "Sunday"
        ],
        opens: "06:00",
        closes: "22:00"
      }
    ]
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
    name: `The Passports Experts - ${params.cityName}`,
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
          "Saturday",
          "Sunday"
        ],
        opens: "06:00",
        closes: "22:00"
      }
    ]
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
      name: "The Passports Experts",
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
 * 4. State Level Schema (Service) for State Blueprint Pages
 */
export interface StateServiceSchemaParams {
  slug: string;
  stateName: string;
  description: string;
  districts: string[];
  services: { title: string; description: string }[];
}

export function getStateServiceJsonLd(params: StateServiceSchemaParams) {
  const pageUrl = `${BASE_URL}/passport-services-in-${params.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}/#service`,
    name: `Passport Agent & Consultancy Services in ${params.stateName}`,
    serviceType: "Passport & Statutory Document Facilitation",
    url: pageUrl,
    description: params.description,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${BASE_URL}/#organization`,
      name: "The Passports Experts",
      url: BASE_URL,
      logo: LOGO_URL,
      telephone: SUPPORT_PHONE,
    },
    areaServed: [
      {
        "@type": "State",
        name: params.stateName,
        containedInPlace: {
          "@type": "Country",
          name: "India",
        },
      },
      ...params.districts.map((d) => ({
        "@type": "AdministrativeArea",
        name: d,
      })),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Passport Services in ${params.stateName}`,
      itemListElement: params.services.map((srv) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: srv.title,
          description: srv.description,
        },
      })),
    },
  };
}

/**
 * 5. Generic Service Schema (for Dedicated Guides & Services like Apostille / Annexure J)
 */
export interface GenericServiceSchemaParams {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  areaServed?: string;
}

export function getGenericServiceJsonLd(params: GenericServiceSchemaParams) {
  const cleanPath = params.path.startsWith("/") ? params.path : `/${params.path}`;
  const pageUrl = `${BASE_URL}${cleanPath}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}/#service`,
    name: params.name,
    serviceType: params.serviceType,
    url: pageUrl,
    description: params.description,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${BASE_URL}/#organization`,
      name: "The Passports Experts",
      url: BASE_URL,
      logo: LOGO_URL,
      telephone: SUPPORT_PHONE,
    },
    areaServed: {
      "@type": "Country",
      name: params.areaServed || "India",
    },
  };
}

/**
 * 6. BreadcrumbList Schema
 */
export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => {
      const cleanPath = item.path === "/" ? "" : item.path.startsWith("/") ? item.path : `/${item.path}`;
      return {
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        item: `${BASE_URL}${cleanPath}`,
      };
    }),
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

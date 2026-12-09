import { ALL_INDIA_STATES, getStateBlueprint } from "./states";
import { getCityBySlug, getDynamicCitySlugs } from "./cities";
import { SERVICE_PILLARS } from "./servicePillars";
import {
  ANNEXURE_J_DATA,
  APOSTILLE_DATA,
  POLICE_VERIFICATION_DATA,
  CHECKLIST_FAQS,
  ANNEXURES_HUB_FAQS,
  FEES_GUIDE_FAQS,
} from "./knowledgeHub";
import { TATKAAL_GUIDE_FAQS } from "./tatkaalGuide";
import { PASSPORT_ACTS_RULES_FAQS } from "./passportActsAndRules";
import { HOMEPAGE_FAQ_SCHEMA_ITEMS } from "./homepageFaqs";
import { STATIC_CITY_FAQS, STATIC_CITY_FAQS_BY_SLUG } from "./staticCityFaqs";

export interface FaqEntryConfig {
  slug: string;
  title: string;
  subtitle: string;
  badgeText: string;
  backHref: string;
  backLabel: string;
  faqs: { q: string; a: string }[];
}

const STATIC_TOPIC_FAQS: Record<string, FaqEntryConfig> = {
  services: {
    slug: "services",
    title: "Our Services — Frequently Asked Questions",
    subtitle:
      "Clear answers on Fresh Passports, Renewals, Tatkaal pre-audits, Lost/Damaged re-issues, and Official Document Services.",
    badgeText: "SERVICES FAQS",
    backHref: "/services",
    backLabel: "Back to Our Services",
    faqs: HOMEPAGE_FAQ_SCHEMA_ITEMS.slice(0, 8),
  },
  apostilles: {
    slug: "apostilles",
    title: "Apostilles — Frequently Asked Questions",
    subtitle:
      "Answers covering Hague Convention MEA Apostilles, state HRD/Home Department authentication, and personal or educational certificates.",
    badgeText: "APOSTILLES FAQS",
    backHref: "/apostilles",
    backLabel: "Back to Apostilles",
    faqs: APOSTILLE_DATA.faqs,
  },
  pcc: {
    slug: "pcc",
    title: "Police Clearance Certificate (PCC) — FAQs",
    subtitle:
      "Frequently asked questions about MEA PCC applications, work permits, Permanent Residency (PR), and police verification requirements.",
    badgeText: "PCC FAQS",
    backHref: "/pcc",
    backLabel: "Back to PCC",
    faqs: SERVICE_PILLARS["police-clearance-certificate-pcc"].faqs,
  },
  articles: {
    slug: "articles",
    title: "Passport Reference Articles — FAQs",
    subtitle:
      "Quick answers referenced across our MEA Passport Seva documentation guides, Tatkaal rules, and Annexure declarations.",
    badgeText: "ARTICLES FAQS",
    backHref: "/articles",
    backLabel: "Back to Articles",
    faqs: [...CHECKLIST_FAQS, ...ANNEXURES_HUB_FAQS],
  },
  blog: {
    slug: "blog",
    title: "The Passports Experts Blog — FAQs",
    subtitle:
      "Common reader questions regarding RPO slot schedules, rental address renewals, and urgent Tatkaal processing.",
    badgeText: "BLOG FAQS",
    backHref: "/blog",
    backLabel: "Back to Blog",
    faqs: [...FEES_GUIDE_FAQS, ...POLICE_VERIFICATION_DATA.faqs],
  },
  "passport-annexure-j": {
    slug: "passport-annexure-j",
    title: "Annexure J (Spouse Joint Declaration) FAQs",
    subtitle:
      "Answers to common questions about joint photographs, stamp paper, and surname updates under Annexure J.",
    badgeText: "ANNEXURE J FAQS",
    backHref: "/passport-annexure-j",
    backLabel: "Back to Annexure J Guide",
    faqs: ANNEXURE_J_DATA.faqs,
  },
  "passport-annexures": {
    slug: "passport-annexures",
    title: "Indian Passport Annexures (C–J) FAQs",
    subtitle:
      "Answers about Annexure D & C for minors, Annexure F for lost passports, and Government NOC Annexures G & H.",
    badgeText: "ANNEXURES FAQS",
    backHref: "/passport-annexures",
    backLabel: "Back to Annexures Hub",
    faqs: ANNEXURES_HUB_FAQS,
  },
  "apostille-services-india": {
    slug: "apostille-services-india",
    title: "MEA Apostille & Attestation FAQs",
    subtitle:
      "Frequently asked questions regarding personal, educational, and commercial document apostille processing in India.",
    badgeText: "MEA APOSTILLE FAQS",
    backHref: "/apostille-services-india",
    backLabel: "Back to Apostille Services Guide",
    faqs: APOSTILLE_DATA.faqs,
  },
  "passport-document-checklist": {
    slug: "passport-document-checklist",
    title: "Passport Document Checklist FAQs",
    subtitle:
      "Answers covering Aadhaar rules, rental address proof, ECNR qualification certificates, and Tatkaal 3-of-13 proofs.",
    badgeText: "CHECKLIST FAQS",
    backHref: "/passport-document-checklist",
    backLabel: "Back to Document Checklist",
    faqs: CHECKLIST_FAQS,
  },
  "passport-fees-india": {
    slug: "passport-fees-india",
    title: "Indian Passport Fees Structure FAQs",
    subtitle:
      "Questions on statutory Normal vs. Tatkaal fees, 36-page vs. 60-page booklets, minor validity fees, and refund policies.",
    badgeText: "PASSPORT FEES FAQS",
    backHref: "/passport-fees-india",
    backLabel: "Back to Passport Fees Guide",
    faqs: FEES_GUIDE_FAQS,
  },
  "passport-police-verification-guide": {
    slug: "passport-police-verification-guide",
    title: "Police Verification & Hold Resolution FAQs",
    subtitle:
      "Clear answers on Pre-PV vs. Post-PV checks, neighbor witness statements, rental address tenure, and RPO holds.",
    badgeText: "POLICE VERIFICATION FAQS",
    backHref: "/passport-police-verification-guide",
    backLabel: "Back to Police Verification Guide",
    faqs: POLICE_VERIFICATION_DATA.faqs,
  },
  "tatkaal-3-out-of-13-documents-rule": {
    slug: "tatkaal-3-out-of-13-documents-rule",
    title: "Tatkaal 3-of-13 Documents Rule FAQs",
    subtitle:
      "Frequently asked questions covering approved MEA document combinations and discrepancy rules for Tatkaal.",
    badgeText: "TATKAAL RULE FAQS",
    backHref: "/tatkaal-3-out-of-13-documents-rule",
    backLabel: "Back to Tatkaal 3-of-13 Guide",
    faqs: TATKAAL_GUIDE_FAQS,
  },
  "passport-acts-and-rules": {
    slug: "passport-acts-and-rules",
    title: "Passport Acts & Rules — Frequently Asked Questions",
    subtitle:
      "Clear answers on the Passports Act 1967, Passports Rules 1980, G.S.R. 570(E), DOB proof rules, and 2026 fee revisions.",
    badgeText: "PASSPORT ACTS & RULES FAQS",
    backHref: "/passport-acts-and-rules",
    backLabel: "Back to Passport Acts & Rules",
    faqs: PASSPORT_ACTS_RULES_FAQS,
  },
};

export function getFaqEntryBySlug(slug: string): FaqEntryConfig | undefined {
  if (STATIC_TOPIC_FAQS[slug]) return STATIC_TOPIC_FAQS[slug];

  if (SERVICE_PILLARS[slug]) {
    const pillar = SERVICE_PILLARS[slug];
    return {
      slug,
      title: `${pillar.breadcrumbLabel} — Frequently Asked Questions`,
      subtitle: pillar.subtitle,
      badgeText: "SERVICE FAQS",
      backHref: `/${pillar.slug}`,
      backLabel: `Back to ${pillar.breadcrumbLabel}`,
      faqs: pillar.faqs,
    };
  }

  if (slug.startsWith("passport-services-in-")) {
    const stateSlug = slug.slice("passport-services-in-".length);
    const state = getStateBlueprint(stateSlug);
    if (!state) return undefined;
    return {
      slug,
      title: `${state.name} Passport & RPO FAQs`,
      subtitle: `Local PSK, POPSK, RPO jurisdiction, Police Verification, and Tatkaal questions for applicants across ${state.name}.`,
      badgeText: `${state.name.toUpperCase()} FAQS`,
      backHref: `/${slug}`,
      backLabel: `Back to ${state.name} Passport Hub`,
      faqs: state.faqs,
    };
  }

  if (STATIC_CITY_FAQS_BY_SLUG[slug]) {
    const cityCfg = STATIC_CITY_FAQS_BY_SLUG[slug];
    return {
      slug,
      title: `${cityCfg.cityName} Passport Assistance FAQs`,
      subtitle: `Frequently asked questions for passport applicants across ${cityCfg.cityName} (${cityCfg.stateOrRegion}).`,
      badgeText: `${cityCfg.cityName.toUpperCase()} FAQS`,
      backHref: cityCfg.backHref,
      backLabel: `Back to ${cityCfg.cityName} Passport Page`,
      faqs: cityCfg.faqs,
    };
  }

  if (slug.startsWith("passport-agent-")) {
    const citySlug = slug.slice("passport-agent-".length);
    const city = getCityBySlug(citySlug);
    if (!city || city.hasStaticRoute) return undefined;
    return {
      slug,
      title: `${city.name} Passport Assistance FAQs`,
      subtitle: `Local PSK/POPSK booking, document check, and Police Verification FAQs for ${city.name}, ${city.stateName}.`,
      badgeText: `${city.name.toUpperCase()} FAQS`,
      backHref: `/${slug}`,
      backLabel: `Back to ${city.name} Passport Page`,
      faqs: city.faqs,
    };
  }

  return undefined;
}

export function getAllFaqSlugs(): string[] {
  const topicSlugs = Object.keys(STATIC_TOPIC_FAQS);
  const serviceSlugs = Object.keys(SERVICE_PILLARS);
  const stateSlugs = ALL_INDIA_STATES.filter((s) => s.active).map(
    (s) => `passport-services-in-${s.slug}`
  );
  const staticCitySlugs = STATIC_CITY_FAQS.map((c) => c.slug);
  const dynamicCitySlugs = getDynamicCitySlugs().map((c) => `passport-agent-${c}`);

  return [
    ...topicSlugs,
    ...serviceSlugs,
    ...stateSlugs,
    ...staticCitySlugs,
    ...dynamicCitySlugs,
  ];
}

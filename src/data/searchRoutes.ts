import { ALL_INDIA_STATES } from "@/data/states";
import { METRO_CITIES } from "@/data/cities";

export interface SearchRouteItem {
  label: string;
  desc: string;
  href: string;
  keywords: string;
}

export const SEARCHABLE_SERVICES: SearchRouteItem[] = [
  {
    label: "All Services Directory",
    desc: "Fresh, Renewal, Tatkaal, PCC, Apostille & Civil Documents",
    href: "/services",
    keywords: "all services directory passport",
  },
  {
    label: "Fresh Passport Assistance",
    desc: "First-time adult, student & minor application guidance",
    href: "/fresh-passport-india",
    keywords: "fresh new passport student minor birth",
  },
  {
    label: "Passport Renewal & Re-issue",
    desc: "Expired, full pages, or address/personal updates",
    href: "/passport-renewal-india",
    keywords: "renewal reissue expire damaged name address",
  },
  {
    label: "Tatkaal Passport Assistance",
    desc: "Priority 3-of-13 eligibility audit & urgent slot support",
    href: "/tatkaal-passport-assistance",
    keywords: "tatkaal urgent fast track slot",
  },
  {
    label: "Tatkaal 3-of-13 Document Rule",
    desc: "Official MEA 13-document eligibility guide",
    href: "/tatkaal-3-out-of-13-documents-rule",
    keywords: "tatkaal 3 of 13 rule eligibility documents",
  },
  {
    label: "Lost / Damaged Passport",
    desc: "Police FIR/DDR checklist & Annexure F re-issue",
    href: "/lost-damaged-passport-india",
    keywords: "lost stolen damaged fir ddr annexure f",
  },
  {
    label: "Police Clearance Certificate (PCC)",
    desc: "Work permit, overseas PR & employment PCC",
    href: "/police-clearance-certificate-pcc",
    keywords: "pcc police clearance certificate abroad visa",
  },
  {
    label: "MEA Apostille Services",
    desc: "Personal, educational & commercial legalization",
    href: "/apostille-services-india",
    keywords: "apostille mea hague attestation degree marriage",
  },
  {
    label: "Marriage Certificate (Sonipat)",
    desc: "Marriage registration & passport spouse addition",
    href: "/sonipat/marriage-certificate",
    keywords: "marriage certificate sonipat spouse registration",
  },
  {
    label: "Newborn Baby Baal Aadhaar (Sonipat)",
    desc: "Under-5 child enrolment & birth certificate guide",
    href: "/sonipat/newborn-baby-aadhaar-card",
    keywords: "newborn baby baal aadhaar child sonipat",
  },
  {
    label: "Official Annexures (C to J)",
    desc: "Minor, Lost, Govt NOC & Annexure J templates",
    href: "/passport-annexures",
    keywords: "annexure c d e f g h j declaration",
  },
  {
    label: "Annexure J Spouse Declaration",
    desc: "Joint declaration in lieu of marriage certificate",
    href: "/passport-annexure-j",
    keywords: "annexure j spouse wife husband marriage",
  },
  {
    label: "Passport Document Checklist",
    desc: "Identity, DOB, address & ECNR proofs",
    href: "/passport-document-checklist",
    keywords: "checklist documents proof dob address ecnr",
  },
  {
    label: "Consultancy Charges & Fee Breakdown",
    desc: "Normal ₹499 / Tatkaal ₹999 vs official govt fees",
    href: "/charges",
    keywords: "charges fee price consultancy normal tatkaal 499 999 pay after work",
  },
  {
    label: "Passport Fees India",
    desc: "Normal vs Tatkaal 36p & 60p govt fee calculator",
    href: "/passport-fees-india",
    keywords: "fees govt statutory price calculator 36 60",
  },
  {
    label: "Police Verification Guide",
    desc: "Pre-PV vs Post-PV & file status clearance",
    href: "/passport-police-verification-guide",
    keywords: "police verification pre post pv arn status",
  },
  {
    label: "Sonipat POPSK Walk-In Desk",
    desc: "SCO 2, Model Town, Old DC Road, Sonipat",
    href: "/passport-agent-sonipat",
    keywords: "sonipat popsk model town walk in desk",
  },
  {
    label: "Book a 10-Min Consultation Call",
    desc: "First call free — live Google Meet & Calendar booking",
    href: "/book-call",
    keywords: "book call consult appointment video meet",
  },
  {
    label: "Passport FAQs",
    desc: "Categorized answers across Tatkaal, docs & appointments",
    href: "/faqs",
    keywords: "faqs questions help answers",
  },
];

/** Returns all searchable service, metro city, and state routes. */
export function getAllSearchRoutes(): SearchRouteItem[] {
  const cityItems: SearchRouteItem[] = METRO_CITIES.map((c) => ({
    label: `Passport Agent in ${c.name}`,
    desc: c.desc,
    href: c.href,
    keywords: `city metro ${c.name.toLowerCase()} ${c.desc.toLowerCase()}`,
  }));
  const stateItems: SearchRouteItem[] = ALL_INDIA_STATES.filter(
    (s) => s.active || s.fallbackHref
  ).map((s) => ({
    label: `Passport Services in ${s.name}`,
    desc: s.rpoHint,
    href: s.active ? `/passport-services-in-${s.slug}` : s.fallbackHref || "/services",
    keywords: `state ${s.name.toLowerCase()} ${s.rpoHint.toLowerCase()}`,
  }));
  return [...SEARCHABLE_SERVICES, ...cityItems, ...stateItems];
}

/** Filters search routes by query, falling back to top curated services when empty. */
export function filterSearchRoutes(
  query: string,
  allItems: SearchRouteItem[] = SEARCHABLE_SERVICES,
  limit = 8
): SearchRouteItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return SEARCHABLE_SERVICES.slice(0, Math.min(limit, 7));
  return allItems
    .filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    )
    .slice(0, limit);
}

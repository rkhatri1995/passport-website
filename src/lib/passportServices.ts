import passportServicesRaw from "@/data/passportServices.json";

export const OFFICIAL_FEE_CHART_URL =
  "https://www.passportindia.gov.in/psp/onlineHtml/feeDocument";

export interface PassportServiceFaq {
  intent?: string;
  question: string;
  answer: string;
}

export interface PassportServiceSeo {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  hindiKeywords?: string;
  internalLinkSlugs?: string[];
  schemaType?: string;
}

export interface PassportServiceEntry {
  sno: number;
  name: string;
  slug: string;
  excelSlug?: string;
  isExistingCoreRoute: boolean;
  relatedGuideUrl: string | null;
  subCategory: string;
  priority: string;
  shortDescription: string;
  govtFeeShort: string;
  govtFeeFull: string;
  govtFeeLink?: string;
  govtFeeLinkLabel?: string;
  hideGovtFee?: boolean;
  serviceCharge: string;
  timeRequired: string;
  eligibility: string;
  documentsRequired: string;
  notAccepted: string;
  whatToCarry: string;
  annexureInfo: string;
  importantNote: string;
  scope: string;
  lastVerified: string;
  seo: PassportServiceSeo;
  faqs: PassportServiceFaq[];
}

export const PASSPORT_SERVICES =
  passportServicesRaw as PassportServiceEntry[];

export const NON_CORE_PASSPORT_SERVICES = PASSPORT_SERVICES.filter(
  (s) => !s.isExistingCoreRoute
);

export const PASSPORT_SUBCATEGORIES = [
  "Fresh & Tatkaal",
  "Renewal & Reissue",
  "Minor & Child",
  "Lost & Damaged",
  "Corrections & Changes",
  "Annexures & Declarations",
  "Special Cases & NRI",
  "PCC & Support",
] as const;

const SERVICE_BY_SLUG = new Map<string, PassportServiceEntry>(
  PASSPORT_SERVICES.map((s) => [s.slug.replace(/^\/+/, ""), s])
);

export function getPassportServiceBySlug(
  slug: string
): PassportServiceEntry | undefined {
  return SERVICE_BY_SLUG.get(slug.replace(/^\/+/, ""));
}

export function getNonCorePassportServiceSlugs(): string[] {
  return NON_CORE_PASSPORT_SERVICES.map((s) => s.slug.replace(/^\/+/, ""));
}

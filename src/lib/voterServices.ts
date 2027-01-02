import voterServicesRaw from "@/data/voterServices.json";
import type { PassportServiceEntry } from "@/lib/passportServices";

export const OFFICIAL_ECI_PORTAL_URL = "https://voters.eci.gov.in";

export type VoterServiceEntry = PassportServiceEntry;

export const VOTER_SERVICES = voterServicesRaw as VoterServiceEntry[];

export const VOTER_SUBCATEGORIES = [
  "New & NRI Registration",
  "Corrections & Shifting",
  "e-EPIC & Replacement",
  "Search, Link & Status",
] as const;

const VOTER_BY_SLUG = new Map<string, VoterServiceEntry>(
  VOTER_SERVICES.map((s) => [s.slug.replace(/^\/+/, ""), s])
);

export function getVoterServiceBySlug(
  slug: string
): VoterServiceEntry | undefined {
  return VOTER_BY_SLUG.get(slug.replace(/^\/+/, ""));
}

export function getVoterServiceSlugs(): string[] {
  return VOTER_SERVICES.map((s) => s.slug.replace(/^\/+/, ""));
}

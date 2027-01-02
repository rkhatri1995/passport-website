import msmeServicesRaw from "@/data/msmeServices.json";
import type { PassportServiceEntry } from "@/lib/passportServices";

export const OFFICIAL_UDYAM_PORTAL_URL = "https://udyamregistration.gov.in";

export type MsmeServiceEntry = PassportServiceEntry;

export const MSME_SERVICES = msmeServicesRaw as MsmeServiceEntry[];

export const MSME_SUBCATEGORIES = [
  "Registration & UAP",
  "Updates, Reprint & Recovery",
  "Verification & Samadhaan",
] as const;

const MSME_BY_SLUG = new Map<string, MsmeServiceEntry>(
  MSME_SERVICES.map((s) => [s.slug.replace(/^\/+/, ""), s])
);

export function getMsmeServiceBySlug(
  slug: string
): MsmeServiceEntry | undefined {
  return MSME_BY_SLUG.get(slug.replace(/^\/+/, ""));
}

export function getMsmeServiceSlugs(): string[] {
  return MSME_SERVICES.map((s) => s.slug.replace(/^\/+/, ""));
}

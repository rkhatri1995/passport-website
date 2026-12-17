import React from "react";
import { Metadata } from "next";
import SonipatTemplate from "./sonipat";
import { DEFAULT_SONIPAT_FAQS } from "./sonipat_places/placesData";

export const metadata: Metadata = {
  title: "Trusted Passport Agent in Sonipat | Beside POPSK Model Town",
  description:
    "Trusted Passport Agent in Sonipat beside Model Town POPSK. Fast Tatkaal, Fresh, Renewal & Minor passport assistance across all Sonipat sectors, Kundli, Murthal & Gohana.",
  alternates: { canonical: "/passport-agent-sonipat" },
};

export default function SonipatDirectoryHubPage() {
  return <SonipatTemplate faqs={DEFAULT_SONIPAT_FAQS} />;
}

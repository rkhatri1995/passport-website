import React from "react";
import { buildServicePillarMetadata, ServicePillarPageView } from "@/lib/servicePillarPage";

const SLUG = "fresh-passport-india";
export const metadata = buildServicePillarMetadata(SLUG);

export default function FreshPassportIndiaPage() {
  return <ServicePillarPageView slug={SLUG} />;
}

import React from "react";
import { buildServicePillarMetadata, ServicePillarPageView } from "@/lib/servicePillarPage";

const SLUG = "passport-renewal-india";
export const metadata = buildServicePillarMetadata(SLUG);

export default function PassportRenewalIndiaPage() {
  return <ServicePillarPageView slug={SLUG} />;
}

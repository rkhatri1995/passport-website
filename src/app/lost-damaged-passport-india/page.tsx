import React from "react";
import { buildServicePillarMetadata, ServicePillarPageView } from "@/lib/servicePillarPage";

const SLUG = "lost-damaged-passport-india";
export const metadata = buildServicePillarMetadata(SLUG);

export default function LostDamagedPassportIndiaPage() {
  return <ServicePillarPageView slug={SLUG} />;
}

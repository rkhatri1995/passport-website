import React from "react";
import { buildServicePillarMetadata, ServicePillarPageView } from "@/lib/servicePillarPage";

const SLUG = "tatkaal-passport-assistance";
export const metadata = buildServicePillarMetadata(SLUG);

export default function TatkaalPassportAssistancePage() {
  return <ServicePillarPageView slug={SLUG} />;
}

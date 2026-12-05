import React from "react";
import { buildServicePillarMetadata, ServicePillarPageView } from "@/lib/servicePillarPage";

const SLUG = "police-clearance-certificate-pcc";
export const metadata = buildServicePillarMetadata(SLUG);

export default function PoliceClearanceCertificatePccPage() {
  return <ServicePillarPageView slug={SLUG} />;
}

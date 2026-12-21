import React from "react";
import { Metadata } from "next";
import { BASE_URL } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of service of The Passports Experts, a private pan-India passport and document consultancy based in Sonipat, Haryana.",
  alternates: { canonical: `${BASE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12 space-y-6">
      <h1 className="text-3xl font-black">Terms of Service</h1>
      <p>
        The Passports Experts, Shop No 2, near POPSK, Jeewan Nagar, Model
        Town, Sonipat, Haryana 131001, is a private consultancy providing
        guidance and documentation assistance for passport and related
        document services across India.
      </p>
      <h2 className="text-xl font-bold">Nature of service</h2>
      <p>
        We provide form-filling assistance, document pre-checking,
        appointment guidance and case guidance. We are not a government
        agency and are not affiliated with the Ministry of External Affairs,
        any Regional Passport Office, or the Government of India. Issuance
        of a passport is solely the decision of the passport authority.
      </p>
      <h2 className="text-xl font-bold">Fees</h2>
      <p>
        Our consultancy fees are separate from government fees. Government
        fees are paid by the applicant on the official portal,
        passportindia.gov.in, or as directed by the authority.
      </p>
      <h2 className="text-xl font-bold">Client responsibility</h2>
      <p>
        Clients must provide true and complete information and documents.
        We are not responsible for delays or refusal caused by incorrect
        documents, police verification reports, or decisions of the
        passport authority.
      </p>
      <h2 className="text-xl font-bold">Contact</h2>
      <p>
        Call or WhatsApp: <a href="tel:+917082942901">7082942901</a>
        <br />
        Opening hours: Monday to Sunday, 6 AM – 10 PM
      </p>
    </main>
  );
}

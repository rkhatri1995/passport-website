import React from "react";
import { Metadata } from "next";
import { BASE_URL } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "About Us — Pan-India Passport Consultancy",
  description:
    "The Passports Experts is a private passport and document consultancy based in Sonipat, Haryana, helping clients across India with fresh, Tatkaal, renewal, lost, damaged and correction passport applications.",
  alternates: { canonical: `${BASE_URL}/about` },
};

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12 space-y-6">
      <h1 className="text-3xl font-black">About The Passports Experts</h1>
      <p>
        The Passports Experts is a private passport and document-services
        consultancy. We help clients across India with new passport
        applications, Tatkaal, reissue and renewal, lost or damaged passport
        cases, name and address corrections, ECNR, police verification
        guidance and related document services.
      </p>
      <p>
        Our office is at Shop No 2, near Post Office Passport Seva Kendra
        (POPSK), opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar,
        Model Town, Sonipat, Haryana 131001. Most services are handled
        online, so clients from any state in India can take guidance from
        home.
      </p>
      <p>
        We are a private consultancy and are not affiliated with the
        Ministry of External Affairs, any Regional Passport Office, or the
        Government of India. Government fees are paid separately on the
        official portal, passportindia.gov.in.
      </p>
      <p>
        Call or WhatsApp: <a href="tel:+917082942901">7082942901</a>
        <br />
        Opening hours: Monday to Sunday, 6 AM – 10 PM
      </p>
    </main>
  );
}

import React from "react";
import { Metadata } from "next";
import { BASE_URL } from "@/lib/jsonLd";
import { FOUNDER_PHOTO } from "@/lib/founderPhoto";

export const metadata: Metadata = {
  title: "About Us — Passport Agent in India Since 2011",
  description:
    "Meet Rohit Khatri of The Passports Experts: passport and document consultancy work since 2011, full-fledged since 2016, helping thousands of clients across India with fresh, Tatkaal, renewal, lost, damaged and correction passport cases.",
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    title: "About The Passports Experts — Passport Agent in India Since 2011",
    description:
      "Private pan-India passport and document consultancy based in Sonipat, Haryana. Experience since 2011, full-fledged since 2016.",
    url: `${BASE_URL}/about`,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12 space-y-6">
      <h1 className="text-3xl font-black">About The Passports Experts</h1>
      <figure className="max-w-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={FOUNDER_PHOTO}
          alt="Rohit Khatri, Founder of The Passports Experts — passport agent in India since 2011"
          width={800}
          height={1000}
          className="rounded-2xl w-full h-auto"
          loading="eager"
        />
        <figcaption className="mt-2 text-sm font-semibold">
          Rohit Khatri, Founder — The Passports Experts (MSME Registered)
        </figcaption>
      </figure>
      <p>
        The Passports Experts is an MSME Registered private passport and
        document-services consultancy run by Rohit Khatri. Rohit started this work in 2011,
        while he was still in the 9th standard, learning the passport process
        case by case — forms, documents, appointments and police
        verification. Since 2016 he has been doing this work full-fledged,
        and over the years he has guided thousands of clients from across
        India.
      </p>
      <p>
        We help clients across India with new passport applications, Tatkaal,
        reissue and renewal, lost or damaged passport cases, name and address
        corrections, ECNR, police verification guidance, PCC and related
        document services such as PAN, Aadhaar and voter card updates.
      </p>
      <p>
        Most of our work is handled online, so clients from any state in
        India can take guidance from home. Since 2022 we have maintained
        proper digital records of our client work, which helps us follow up
        on cases, appointments and document requirements in an organised way.
      </p>
      <p>
        Our office is at Shop No 2, near Post Office Passport Seva Kendra
        (POPSK), opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar,
        Model Town, Sonipat, Haryana 131001.
      </p>
      <p>
        We are a private consultancy and are not affiliated with the Ministry
        of External Affairs, any Regional Passport Office, or the Government
        of India. Government fees are paid separately on the official portal,
        passportindia.gov.in. Issuance of a passport is solely the decision
        of the passport authority.
      </p>
      <h2 className="text-xl font-bold">One official identity — no branches elsewhere</h2>
      <p>
        The Passports Experts (note the S in Passports) is one business run by
        Rohit Khatri from Sonipat, Haryana, serving clients pan-India online.
        We have no branch in Bombay/Mumbai, Gujarat, the UK or anywhere else,
        and similarly named businesses in those places are not connected with
        us. Our only official website is thepassportsexperts.com, our only
        official number is 7082942901, and our official social handles are
        Instagram @passportsexperts, Facebook @THEPASSPORTSEXPERTS, YouTube
        @thepassportsexpert and Threads @thepassportsexperts.
      </p>
      <p>
        Call or WhatsApp: <a href="tel:+917082942901">7082942901</a>
        <br />
        Opening hours: Monday to Sunday, 6 AM – 10 PM
      </p>
    </main>
  );
}

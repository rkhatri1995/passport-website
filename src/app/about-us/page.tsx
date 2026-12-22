import React from "react";
import { Metadata } from "next";
import { BASE_URL } from "@/lib/jsonLd";
import { FOUNDER_PHOTO } from "@/lib/founderPhoto";
import { SiteHeader, SiteFooter, SOCIAL_LINKS } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "About Us. Passport Agent in India Since 2011",
  description:
    "Meet Rohit Khatri of The Passports Experts: passport and document consultancy work since 2011, full-fledged since 2016, helping thousands of clients across India with fresh, Tatkaal, renewal, lost, damaged and correction passport cases.",
  alternates: { canonical: `${BASE_URL}/about-us` },
  openGraph: {
    title: "About Us. The Passports Experts, Passport Agent in India Since 2011",
    description:
      "Private pan-India passport and document consultancy based in Sonipat, Haryana. Experience since 2011, full-fledged since 2016.",
    url: `${BASE_URL}/about-us`,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="tpe-readable"><SiteHeader /><main className="max-w-6xl mx-auto px-4 sm:px-8 py-12 space-y-6">
      <h1 className="text-4xl font-black text-blue-950">About Us</h1><p className="text-lg font-semibold text-slate-700">The Passports Experts. Passport and document consultancy since 2011, serving clients pan India.</p><div className="flex flex-wrap gap-2"><span className="tpe-badge bg-blue-950 text-white">Since 2011</span><span className="tpe-badge bg-amber-400 text-blue-950">MSME Certified</span><span className="tpe-badge bg-emerald-100 text-emerald-900">Normal Work ₹499</span><span className="tpe-badge bg-amber-100 text-amber-900">Tatkaal Work ₹999</span><span className="tpe-badge bg-blue-100 text-blue-950">Google 4.8, 496 reviews</span></div>
      <figure className="max-w-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={FOUNDER_PHOTO}
          alt="Rohit Khatri, Founder of The Passports Experts. passport agent in India since 2011"
          width={800}
          height={1000}
          className="rounded-2xl w-full h-auto"
          loading="eager"
        />
        <figcaption className="mt-2 text-sm font-semibold">
          Rohit Khatri, Founder and Owner, The Passports Experts (MSME Certified)
        </figcaption>
      </figure>
      <p>
        The Passports Experts is an MSME Certified private passport and
        document-services consultancy run by Rohit Khatri. Rohit started this work in 2011,
        while he was still in the 9th standard, learning the passport process
        case by case: forms, documents, appointments and police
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
        Our office is at Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001.
      </p>
      <p>
        We are a private consultancy and are not affiliated with the Ministry
        of External Affairs, any Regional Passport Office, or the Government
        of India. Government fees are paid separately on the official portal,
        passportindia.gov.in. Issuance of a passport is solely the decision
        of the passport authority.
      </p>
      <h2 className="text-xl font-bold">One official identity. No branches elsewhere</h2>
      <p>
        The Passports Experts (note the S in Passports) is one business run by
        Rohit Khatri from Sonipat, Haryana, serving clients pan-India online.
        We have no branch in Bombay/Mumbai, Gujarat, the UK or anywhere else,
        and similarly named businesses in those places are not connected with
        us. Our only official website is thepassportsexperts.com, our only
        official number is 7082942901, and our official social handles are listed below, including LinkedIn.
      </p>
      <p>
        Call or WhatsApp: <a href="tel:+917082942901">7082942901</a>
        <br />
        Opening hours: Monday to Sunday, 6 AM to 10 PM
      </p>
    <div className="flex flex-wrap gap-2">{SOCIAL_LINKS.map((x)=>(<a key={x.href} href={x.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-950">{x.label}</a>))}</div>
    </main><SiteFooter /></div>
  );
}

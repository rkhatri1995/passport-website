import React from "react";
import { Metadata } from "next";
import { BASE_URL } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Terms of Service & Payment Terms",
  description:
    "Terms of service of The Passports Experts, a private pan-India passport and document consultancy based in Sonipat, Haryana.",
  alternates: { canonical: `${BASE_URL}/terms` },
  openGraph: {
    title: "Terms of Service & Payment Terms — The Passports Experts",
    description:
      "Payment and service terms: government and consultancy fees are non-refundable, government decisions are outside our control, private consultancy guidance only, no guarantee.",
    url: `${BASE_URL}/terms`,
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12 space-y-6"><div aria-hidden className="page-accent page-accent--terms" />
      <h1 className="text-3xl font-black">Terms of Service</h1>
      <p>
        The Passports Experts, Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001, is a private consultancy providing
        guidance and documentation assistance for passport and related
        document services across India. Last updated: 21 December 2026.
      </p>
      <h2 className="text-xl font-bold">Nature of service</h2>
      <p>
        We provide form-filling assistance, document pre-checking,
        appointment guidance and case guidance. We are not a government
        agency and are not affiliated with the Ministry of External Affairs,
        any Regional Passport Office, or the Government of India. Issuance
        of a passport is solely the decision of the passport authority.
      </p>
      <h2 className="text-xl font-bold">Fees and payment terms</h2>
      <p>
        Our consultancy fees are separate from government fees. Government
        fees are paid by the applicant on the official portal,
        passportindia.gov.in, or as directed by the authority.
      </p>
      <p>
        Government fees are non-refundable. Our consultancy fee is also
        non-refundable once work on your case has started, as it covers
        guidance, form filling, document checking and appointment support
        already provided.
      </p>
      <h2 className="text-xl font-bold">Government decisions and appointments</h2>
      <p>
        We work strictly as per the rules, regulations and SOPs of the
        Government of India and the passport authority. If the government
        cancels your appointment, rejects or cancels any document, or
        refuses issuance for any reason, we are not responsible for that
        decision. Rescheduling an appointment, where permitted, is
        chargeable as per the applicable government and consultancy
        charges.
      </p>
      <h2 className="text-xl font-bold">Delivery of documents</h2>
      <p>
        Delivery of passport, PAN card, Aadhaar card, voter card or any
        other government document is done by the issuing authority and
        India Post / the appointed courier. If a document is not
        delivered, returned, or lost in transit, it is outside our
        control and we cannot be held responsible. Re-ordering or
        re-dispatch assistance, where available, is chargeable.
      </p>
      <h2 className="text-xl font-bold">No guarantee or warranty</h2>
      <p>
        We are a private consultancy. We can only guide and assist you
        with the process; we do not guarantee or warrant approval,
        appointment availability, processing time, police verification
        outcome, or delivery of any government document.
      </p>
      <h2 className="text-xl font-bold">Client responsibility</h2>
      <p>
        Clients must provide true and complete information and documents.
        We are not responsible for delays or refusal caused by incorrect
        documents, police verification reports, or decisions of the
        passport authority.
      </p>
      <h2 className="text-xl font-bold">Intellectual property and use of website content</h2>
      <p>
        The original text, guides, photographs, videos, logo, design and
        presentation of charges and services on this website are the
        intellectual property of The Passports Experts. You may view this
        website and share links to its pages for personal, non-commercial
        purposes. Copying, republishing, scraping or using our original
        content for commercial purposes without our prior written
        permission is not permitted.
      </p>
      <p>
        Government rules, fees, forms and official information referred to
        on this website belong to the respective government authorities.
        Our protection applies to our original writing, photographs,
        design and arrangement of material, not to government facts or
        official documents. For permission to reuse any material, please
        contact us on WhatsApp at 7082942901.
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

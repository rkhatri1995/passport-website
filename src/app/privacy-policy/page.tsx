import React from "react";
import { Metadata } from "next";
import { BASE_URL } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Privacy Policy — How We Handle Your Documents and Data",
  description:
    "Privacy policy of The Passports Experts: what personal information and documents we collect for passport consultancy, how we use and protect them, when they are shared with government portals, retention, and your rights.",
  alternates: { canonical: `${BASE_URL}/privacy-policy` },
  openGraph: {
    title: "Privacy Policy — The Passports Experts",
    description:
      "What information we collect, how we use it, and how you can ask us to correct or delete it.",
    url: `${BASE_URL}/privacy-policy`,
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12 space-y-6">
      <h1 className="text-3xl font-black">Privacy Policy</h1>
      <p>
        The Passports Experts, Shop No 2, near Post Office Passport Seva
        Kendra (POPSK), opposite Mid Town Indian Oil Petrol Pump, Jeewan
        Nagar, Model Town, Sonipat, Haryana 131001, respects your privacy.
        This page explains what information we collect, why we collect it,
        and how you can control it. Last updated: 21 December 2026.
      </p>
      <h2 className="text-xl font-bold">Information we collect</h2>
      <p>
        When you contact us, book a consultation or ask us to assist with an
        application, we may collect your name, mobile number, email address,
        address details and the documents you choose to share with us for
        checking — such as Aadhaar, PAN, birth certificate, voter card or
        previous passport details. We collect only what is needed for the
        service you ask for.
      </p>
      <h2 className="text-xl font-bold">How we use it</h2>
      <p>
        We use your information only to provide guidance, check your
        documents, fill forms on your instruction, book appointments, and
        update you about your application by call, WhatsApp or email. We do
        not sell your personal information, and we do not use your documents
        for marketing.
      </p>
      <h2 className="text-xl font-bold">Sharing with government portals</h2>
      <p>
        Your details are entered on official government portals, such as
        passportindia.gov.in, only as part of your own application and with
        your knowledge. We do not share your documents with any other third
        party, except where required by law or by a competent authority.
      </p>
      <h2 className="text-xl font-bold">How long we keep it</h2>
      <p>
        We keep basic client records (name, mobile number and service
        details) so we can follow up on your case and help you again in the
        future. Copies of identity documents are kept only as long as needed
        for your application and related follow-up. You may ask us to delete
        your information at any time, and we will do so unless we are
        required to keep it by law.
      </p>
      <h2 className="text-xl font-bold">Your rights</h2>
      <p>
        You may ask us what information we hold about you, ask us to correct
        it, or ask us to delete it, at any time by calling or messaging us
        on WhatsApp at 7082942901.
      </p>
      <h2 className="text-xl font-bold">Contact</h2>
      <p>
        Call or WhatsApp: <a href="tel:+917082942901">7082942901</a>
        <br />
        Opening hours: Monday to Sunday, 6 AM – 10 PM
      </p>
      <p>
        The Passports Experts is a private consultancy and is not affiliated
        with the Ministry of External Affairs or the Government of India.
      </p>
    </main>
  );
}

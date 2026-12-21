import React from "react";
import { Metadata } from "next";
import { BASE_URL } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy of The Passports Experts: what information we collect for passport and document consultancy, how we use it, and how to contact us.",
  alternates: { canonical: `${BASE_URL}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12 space-y-6">
      <h1 className="text-3xl font-black">Privacy Policy</h1>
      <p>
        The Passports Experts, Shop No 2, near POPSK, Jeewan Nagar, Model
        Town, Sonipat, Haryana 131001, respects your privacy. This page
        explains what information we collect and how we use it.
      </p>
      <h2 className="text-xl font-bold">Information we collect</h2>
      <p>
        When you contact us or book a consultation, we may collect your name,
        mobile number, email address and the documents you share with us for
        checking, such as Aadhaar, PAN, birth certificate or previous
        passport details, only for the service you ask for.
      </p>
      <h2 className="text-xl font-bold">How we use it</h2>
      <p>
        We use your information only to provide guidance, check documents,
        fill forms on your instruction, book appointments and update you
        about your application. We do not sell your personal information to
        third parties.
      </p>
      <h2 className="text-xl font-bold">Sharing</h2>
      <p>
        Your details are entered on official government portals only as part
        of your own application and with your knowledge. We do not share
        your documents with anyone else except where required by law.
      </p>
      <h2 className="text-xl font-bold">Your rights</h2>
      <p>
        You may ask us to correct or delete your information at any time by
        calling or messaging us on WhatsApp at 7082942901.
      </p>
      <p>
        The Passports Experts is a private consultancy and is not affiliated
        with the Ministry of External Affairs or the Government of India.
      </p>
    </main>
  );
}

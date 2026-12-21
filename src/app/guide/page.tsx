import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { BASE_URL } from "@/lib/jsonLd";
import { GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Passport Guide India — Fees, Documents, Tatkaal, Police Verification",
  description:
    "Genuine passport information guides: fees, documents, Tatkaal rules, police verification, PSK vs POPSK, corrections, PCC and more, with official sources.",
  alternates: { canonical: `${BASE_URL}/guide` },
};

export default function GuideIndexPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-8 py-12 space-y-6">
      <h1 className="text-3xl font-black">Passport Guide — India</h1>
      <p>
        Practical information on Indian passport fees, documents, Tatkaal,
        police verification, corrections and related services. Information
        checked on 21 December 2026 against official sources. The Passports
        Experts is a private consultancy, not a government website.
      </p>
      <ul className="space-y-3">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guide/${g.slug}`} className="font-semibold underline">
              {g.title}
            </Link>
            <p className="text-sm">{g.description}</p>
          </li>
        ))}
      </ul>
      <p>
        Need help with your application? Call or WhatsApp{" "}
        <a href="https://wa.me/917082942901">7082942901</a>.
      </p>
    </main>
  );
}

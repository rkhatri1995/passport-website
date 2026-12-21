import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { BASE_URL } from "@/lib/jsonLd";
import { GUIDES } from "@/data/guides";
import TrustCorner from "@/components/TrustCorner";

export const metadata: Metadata = {
  title: "Passport Guide India — Fees, Documents, Tatkaal, Police Verification",
  description:
    "Genuine passport information guides: fees, documents, Tatkaal rules, police verification, PSK vs POPSK, corrections, PCC and more, with official sources. Normal passport work ₹499, Tatkaal ₹999, government fee separate.",
  alternates: { canonical: `${BASE_URL}/guide` },
};

export default function GuideIndexPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-8"><div aria-hidden className="page-accent page-accent--guide rounded-full" />
      <header className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-5 py-8 text-white shadow-xl sm:px-8">
        <div className="flex flex-wrap items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="The Passports Experts logo"
            width={64}
            height={64}
            className="h-16 w-16 rounded-2xl bg-white object-contain p-1"
          />
          <div>
            <h1 className="text-3xl font-black leading-tight sm:text-4xl">
              Passport Guide — India
            </h1>
            <p className="text-sm font-semibold text-blue-200">
              THE PASSPORTS EXPERTS · MSME Registered · Since 2011
            </p>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-blue-100">
          Passport fees, documents, Tatkaal rules, police verification,
          corrections and related services — with official sources, checked on 21 December 2026. This is a private consultancy, not a government website.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-full bg-white/15 px-3 py-1.5">
            {GUIDES.length} guides
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">
            Normal Work ₹499
          </span>
          <span className="rounded-full bg-amber-400 px-3 py-1.5 text-blue-950">
            Tatkaal Work ₹999
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">
            Government fee separate
          </span>
        </div>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        {GUIDES.map((g) => (
          <Link
            key={g.slug}
            href={`/guide/${g.slug}`}
            className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm transition hover:border-blue-300 hover:shadow"
          >
            <span className="font-bold text-blue-950">{g.title}</span>
            <span className="mt-1 block text-sm text-gray-600">
              {g.description}
            </span>
          </Link>
        ))}
      </div>

      <TrustCorner />
    </main>
  );
}

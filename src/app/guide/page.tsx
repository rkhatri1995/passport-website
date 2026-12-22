import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { BASE_URL } from "@/lib/jsonLd";
import { GUIDES } from "@/data/guides";
import { SiteHeader, SiteFooter, GoogleReviewsBox } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Passport Guide India. Fees, Documents, Tatkaal, Police Verification",
  description:
    "Genuine passport information guides: fees, documents, Tatkaal rules, police verification, PSK vs POPSK, corrections, PCC and more, with official sources. Normal passport work ₹499, Tatkaal ₹999, government fee separate.",
  alternates: { canonical: `${BASE_URL}/guide` },
};

export default function GuideIndexPage() {
  return (
    <div className="tpe-readable"><SiteHeader /><main className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-8"><div aria-hidden className="page-accent page-accent--guide rounded-full" />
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
            <p className="text-sm font-black uppercase tracking-widest text-amber-300">The Passports Experts Guidance</p>
            <h1 className="text-3xl font-black leading-tight sm:text-4xl">
              Passport Guide India
            </h1>
            <p className="text-sm font-semibold text-blue-200">
              THE PASSPORTS EXPERTS. MSME Certified. Since 2011
            </p>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-blue-100">
          Passport fees, documents, Tatkaal rules, police verification,
          corrections and related services, with official sources.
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
          <span className="rounded-full bg-white px-3 py-1.5 text-blue-950">Information checked on 21 December 2026</span>
          <span className="rounded-full bg-white px-3 py-1.5 text-blue-950">Private consultancy, not a government website</span>
        </div>
      </header>

      <section className="rounded-3xl border-2 border-amber-300 bg-amber-50 p-5 sm:p-7">
        <h2 className="text-2xl font-black text-blue-950">Most Important First</h2>
        <p className="mt-2 text-slate-700">Start with these guides. They answer the questions customers ask most: government fees, documents to carry, Tatkaal rules and police verification.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {GUIDES.filter((g) => ["passport-government-fees-table","documents-to-carry-psk-popsk-checklist","passport-form-filling-instructions","passport-with-aadhaar-pan-card-only"].includes(g.slug)).map((g) => (
            <Link key={g.slug} href={`/guide/${g.slug}`} className="rounded-2xl bg-white p-4 shadow-sm hover:shadow">
              <span className="font-bold text-blue-950">{g.title}</span>
              <span className="mt-1 block text-sm text-slate-700">{g.description}</span>
            </Link>
          ))}
        </div>
      </section>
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

      <GoogleReviewsBox />
    </main><SiteFooter /></div>
  );
}

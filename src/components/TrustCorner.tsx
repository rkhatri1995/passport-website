import React from "react";
import Link from "next/link";
import { FOUNDER_PHOTO } from "@/lib/founderPhoto";

const SOCIALS = [
  { label: "Instagram @passportsexperts", href: "https://www.instagram.com/passportsexperts/" },
  { label: "Facebook @THEPASSPORTSEXPERTS", href: "https://www.facebook.com/THEPASSPORTSEXPERTS" },
  { label: "YouTube @thepassportsexpert", href: "https://www.youtube.com/@thepassportsexpert" },
  { label: "Threads @thepassportsexperts", href: "https://www.threads.net/@thepassportsexperts" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/the-passports-experts-private-consultancy-720069240" },
];

/** Dedicated trust corner: logo, owner photo, standard charges, address, socials, CTA. */
export default function TrustCorner() {
  return (
    <section
      aria-label="The Passports Experts owner, charges and contact"
      className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl shadow-blue-100"
    >
      <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 px-5 py-5 sm:px-8">
        <div className="flex flex-wrap items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="The Passports Experts logo"
            width={64}
            height={64}
            className="h-16 w-16 rounded-2xl bg-white object-contain p-1"
          />
          <div className="min-w-0 text-white">
            <p className="text-xl font-black leading-tight sm:text-2xl">
              THE PASSPORTS EXPERTS
            </p>
            <p className="text-sm text-blue-100">
              MSME Certified · Pan-India Passport Services · Since 2011
            </p>
            <p className="text-sm font-semibold text-amber-200">
              <a
                href="https://maps.app.goo.gl/2HPLLq5uEwEEz75s9"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-amber-300/60 underline-offset-2 hover:text-amber-100"
              >
                ★ 4.8 Google rating · 496 reviews. Read on Google
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 px-5 py-6 sm:px-8 md:grid-cols-[220px_1fr]">
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={FOUNDER_PHOTO}
            alt="Rohit Khatri, Founder and owner of The Passports Experts, passport agent in India"
            width={440}
            height={550}
            className="w-full rounded-2xl object-cover shadow-md"
            loading="lazy"
          />
          <figcaption className="mt-2 text-center text-sm font-bold text-blue-950">
            Rohit Khatri
            <span className="block text-xs font-semibold text-gray-500">
              Founder &amp; Owner
            </span>
          </figcaption>
        </figure>

        <div className="space-y-5">
          <div>
            <h2 className="text-lg font-black text-blue-950">
              Our Standard Charges. Transparent from Day One
            </h2>
            <p className="text-sm text-gray-600">
              There are no hidden charges. The government fee is separate and is paid directly to the government.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
                Normal Category
              </p>
              <p className="mt-1 text-3xl font-black text-blue-950">
                ₹499
                <span className="text-sm font-semibold text-gray-500"> / case</span>
              </p>
              <p className="mt-2 text-sm text-gray-700">
                Fresh, renewal, lost, damaged, minor and address change passport work in the normal category. Annexure C/D form filling is ₹99 separate. Spouse, father or mother name correction is ₹1,999 separate.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
                Tatkaal Category
              </p>
              <p className="mt-1 text-3xl font-black text-blue-950">
                ₹999
                <span className="text-sm font-semibold text-gray-500"> / case</span>
              </p>
              <p className="mt-2 text-sm text-gray-700">
                Any passport work in the Tatkaal category, with form filling, document pre-check and appointment guidance.
              </p>
            </div>
          </div>

          <ul className="grid gap-2 text-sm text-gray-700 sm:grid-cols-2">
            <li>✅ Form filling + document pre-check</li>
            <li>✅ PSK / POPSK appointment guidance</li>
            <li>✅ Police verification guidance</li>
            <li>✅ Pan-India guidance on WhatsApp from home</li>
          </ul>

          <div className="rounded-2xl bg-gray-50 p-4 text-sm text-gray-700">
            <p className="font-bold text-blue-950">📍 Office Address</p>
            <p>
              Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001
            </p>
            <p className="mt-1">🕕 Open daily: 6 AM – 10 PM</p>
            <p className="mt-2">
              <a
                href="https://maps.app.goo.gl/2HPLLq5uEwEEz75s9"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-800 underline"
              >
                📍 View Office on Google Maps / Get Directions
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-900 hover:bg-blue-50"
              >
                {s.label}
              </a>
            ))}
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-gray-700">
            <p className="font-bold text-blue-950">Clear Terms. No False Guarantee</p>
            <p className="mt-1">
              The Passports Experts is a <strong>private consultancy</strong> (MSME Certified, since 2011) and is not affiliated with the Ministry of External Affairs, any Regional Passport Office or the Government of India. We provide form filling, document pre-check and guidance; no one can guarantee passport approval. The final decision always rests with the passport authority. The government fee is non-refundable and is paid directly to the government.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/917082942901?text=Hello%2C%20I%20need%20information%20about%20a%20passport"
              className="rounded-full bg-green-600 px-6 py-3 font-black text-white shadow hover:bg-green-700"
            >
              WhatsApp: 7082942901
            </a>
            <a
              href="tel:+917082942901"
              className="rounded-full bg-blue-950 px-6 py-3 font-black text-white shadow hover:bg-blue-900"
            >
              Call Now
            </a>
            <Link
              href="/guide/passport-government-fees-table"
              className="rounded-full border-2 border-blue-950 px-6 py-3 font-black text-blue-950 hover:bg-blue-50"
            >
              View Government Fees
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

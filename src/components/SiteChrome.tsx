
import React from "react";
import Link from "next/link";

export const SOCIAL_LINKS = [
  { label: "Instagram @passportsexperts", href: "https://www.instagram.com/passportsexperts/" },
  { label: "Facebook @THEPASSPORTSEXPERTS", href: "https://www.facebook.com/THEPASSPORTSEXPERTS" },
  { label: "YouTube @thepassportsexpert", href: "https://www.youtube.com/@thepassportsexpert" },
  { label: "Threads @thepassportsexperts", href: "https://www.threads.net/@thepassportsexperts" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/the-passports-experts-private-consultancy-720069240" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-blue-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="The Passports Experts logo" width={44} height={44} className="h-11 w-11 rounded-xl bg-white object-contain p-0.5" />
          <span className="text-base font-black tracking-wide text-blue-950 sm:text-lg">THE PASSPORTS EXPERTS</span>
        </Link>
        <nav className="ml-auto flex flex-wrap items-center gap-3 text-sm font-bold text-blue-950">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/price" className="hover:underline">Price</Link>
          <Link href="/guide" className="hover:underline">Guide</Link>
          <Link href="/services" className="hover:underline">Services</Link>
          <Link href="/about-us" className="hover:underline">About Us</Link>
          <Link href="/book-call" className="rounded-full bg-amber-400 px-4 py-2 font-black text-blue-950 hover:bg-amber-300">Book FREE First Call</Link>
          <a href="tel:+917082942901" className="rounded-full bg-blue-950 px-4 py-2 font-black text-white hover:bg-blue-800">Call 7082942901</a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-12 bg-blue-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-black">THE PASSPORTS EXPERTS</p>
          <p className="mt-2 text-sm text-blue-100">MSME Certified private passport and document consultancy. Serving clients pan India since 2011.</p>
          <p className="mt-3 text-sm text-blue-100">Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001</p>
          <p className="mt-2 text-sm text-blue-100">Open daily: 6 AM to 10 PM. Call: <a className="font-bold text-white underline" href="tel:+917082942901">7082942901</a></p>
        </div>
        <div>
          <p className="font-black">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm font-semibold text-blue-100">
            <li><Link href="/" className="hover:underline">Back to Home</Link></li>
            <li><Link href="/price" className="hover:underline">Price</Link></li>
            <li><Link href="/guide" className="hover:underline">Passport Guide India</Link></li>
            <li><Link href="/about-us" className="hover:underline">About Us</Link></li>
            <li><Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:underline">Terms and Conditions</Link></li>
            <li><Link href="/book-call" className="hover:underline">Book FREE First Call</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-black">Follow Us</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SOCIAL_LINKS.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-blue-300 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-900">{s.label}</a>
            ))}
          </div>
          <p className="mt-4 text-sm text-blue-100">Google rating 4.8 from 496 reviews. <a className="font-bold text-white underline" href="https://maps.app.goo.gl/2HPLLq5uEwEEz75s9" target="_blank" rel="noopener noreferrer">Read Latest Reviews on Google</a></p>
        </div>
      </div>
      <div className="border-t border-blue-800 px-4 py-4 text-center text-xs text-blue-200">
        Copyright 2011 to 2026 The Passports Experts. All rights reserved. Private consultancy only, not affiliated with MEA, RPO or Government of India.
      </div>
    </footer>
  );
}

export function GoogleReviewsBox() {
  return (
    <section className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-2xl font-black text-blue-950">Google Reviews</h2>
      <p className="mt-2 text-slate-700">Our Google rating is <strong>4.8 from 496 reviews</strong>. Read the latest reviews on Google, or write your own honest review in your own words.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href="https://maps.app.goo.gl/2HPLLq5uEwEEz75s9" target="_blank" rel="noopener noreferrer" className="rounded-full bg-blue-950 px-6 py-3 font-black text-white hover:bg-blue-800">Read Latest Reviews on Google</a>
        <a href="https://maps.app.goo.gl/2HPLLq5uEwEEz75s9" target="_blank" rel="noopener noreferrer" className="rounded-full bg-amber-400 px-6 py-3 font-black text-blue-950 hover:bg-amber-300">Write a Review</a>
        <Link href="/book-call" className="rounded-full border-2 border-blue-950 px-6 py-3 font-black text-blue-950 hover:bg-blue-50">Book FREE First Call</Link>
      </div>
    </section>
  );
}

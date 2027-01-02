import Link from "next/link";
import ReviewVoiceHelper, { GOOGLE_WRITE_REVIEW_URL } from "./ReviewVoiceHelper";

/**
 * Trust section built only on verifiable facts: the real Google rating
 * (4.8 stars, 506+ reviews), MSME registration, work since 2011 and the
 * published charges. No invented customer quotes or names.
 */
const TRUST_POINTS = [
  {
    title: "Documents First, Form Afterwards",
    text: "We check your documents before filling the form, so that no document is found missing at the PSK/POPSK and your appointment is not wasted.",
  },
  {
    title: "Transparent Charges from Day One",
    text: "Normal category ₹499, Tatkaal ₹999 — the government fee is separate and is paid directly to the Government of India. There are no hidden charges.",
  },
  {
    title: "Pay After Work",
    text: "Pay our consultancy fee only after your government form has been filled and your government payment is complete. Work first, payment afterwards.",
  },
  {
    title: "Practical Experience Since 2011",
    text: "Passport and documentation work since 2011, full-fledged since 2016. Lost, damaged, correction and minor cases — we guide you correctly even in difficult cases.",
  },
  {
    title: "Pan-India Guidance from Home",
    text: "Wherever you are in India, form-filling and document guidance is available on WhatsApp and call. Our office is in Sonipat, Haryana.",
  },
  {
    title: "No False Guarantee",
    text: "We are a private consultancy and are not affiliated with the government. Passport approval is the responsibility of the passport authority — we prepare your file correctly and completely.",
  },
];

export default function TrustReviewsSection() {
  return (
    <section
      aria-label="Customer trust and Google reviews"
      className="overflow-hidden rounded-3xl bg-[#0A1628] px-5 py-10 text-white shadow-xl sm:px-8"
    >
      <div className="text-center">
        <p className="text-sm font-black uppercase tracking-widest text-amber-400">
          Trust · Reviews · Transparency
        </p>
        <h2 className="mt-2 text-3xl font-black sm:text-4xl">
          <a
            href={GOOGLE_WRITE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Leave a Google Review"
            aria-label="Write a Google Review for The Passports Experts"
            className="cursor-pointer hover:opacity-85 transition-opacity"
          >
            4.8★ (506+ Reviews)
          </a>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-blue-100">
          This rating is not written by us — these are genuine customer reviews on Google. Please read them and decide for yourself.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://maps.app.goo.gl/2HPLLq5uEwEEz75s9"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-amber-400 px-6 py-3 text-sm font-black text-blue-950 shadow hover:bg-amber-300"
          >
            Read Latest Reviews on Google →
          </a>
          <a
            href={GOOGLE_WRITE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-6 py-3 text-sm font-black text-blue-950 shadow hover:bg-blue-50"
          >
            ✍️ Write a Review
          </a>
        </div>
        <ReviewVoiceHelper />
        <p className="mt-4 text-sm font-semibold text-blue-200">
          MSME Registered · Since 2011 · The Passports Experts, Sonipat ·
          Pan-India Service
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TRUST_POINTS.map((point) => (
          <article
            key={point.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-5"
          >
            <p aria-hidden="true" className="text-lg text-amber-400">
              ★★★★★
            </p>
            <h3 className="mt-2 text-lg font-black">{point.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-blue-100">
              {point.text}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href="https://wa.me/917082942901?text=Hello%2C%20I%20need%20information%20about%20a%20passport"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-green-600 px-6 py-3 text-sm font-black text-white shadow hover:bg-green-700"
        >
          💬 WhatsApp: 7082942901
        </a>
        <Link
          href="/book-call"
          className="rounded-full bg-white px-6 py-3 text-sm font-black text-blue-950 shadow hover:bg-blue-50"
        >
          First Call FREE — Book Now
        </Link>
      </div>
    </section>
  );
}

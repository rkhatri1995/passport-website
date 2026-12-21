import Link from "next/link";

/**
 * Trust section built only on verifiable facts: the real Google rating
 * (4.8 stars, 496 reviews), MSME registration, work since 2011 and the
 * published charges. No invented customer quotes or names.
 */
const TRUST_POINTS = [
  {
    title: "Documents pehle, form baad mein",
    text: "Form bharne se pehle hum aapke documents check karte hain, taaki PSK/POPSK par jaakar koi kagaz kam na pade aur appointment waste na ho.",
  },
  {
    title: "Charges pehle din se saaf",
    text: "Normal category ₹499, Tatkaal ₹999 — aur sarkari fee alag, jo seedha Government of India ko jati hai. Koi hidden charge nahi.",
  },
  {
    title: "Pay After Work",
    text: "Hamari consultancy fee tab dijiye jab aapka government form bhar jaye aur sarkari payment ho jaye. Pehle kaam, phir payment.",
  },
  {
    title: "Ground experience, since 2011",
    text: "2011 se passport aur documentation ka kaam, 2016 se full-fledged. Lost, damaged, correction, minor — mushkil cases mein bhi sahi raasta batate hain.",
  },
  {
    title: "Pan-India, ghar baithe guidance",
    text: "Aap Bharat mein kahin bhi hon, form filling aur document guidance WhatsApp aur call par mil jati hai. Office Sonipat, Haryana mein hai.",
  },
  {
    title: "Koi jhooti guarantee nahi",
    text: "Hum private consultancy hain, government se affiliated nahi. Passport approve karna passport authority ka kaam hai — hum aapki file sahi aur saaf taiyaar karte hain.",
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
          Bharosa · Reviews · Sach
        </p>
        <h2 className="mt-2 text-3xl font-black sm:text-4xl">
          ★ 4.8 Rating · 496 Google Reviews
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-blue-100">
          Ye rating humne khud nahi likhi — ye Google par hamare asli
          customers ke reviews hain. Khud padhkar faisla kijiye.
        </p>
        <a
          href="https://maps.app.goo.gl/2HPLLq5uEwEEz75s9"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block rounded-full bg-amber-400 px-6 py-3 text-sm font-black text-blue-950 shadow hover:bg-amber-300"
        >
          Google par reviews padho →
        </a>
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
          href="https://wa.me/917082942901?text=Namaste%2C%20mujhe%20passport%20ke%20baare%20mein%20jaankari%20chahiye"
          className="rounded-full bg-green-600 px-6 py-3 text-sm font-black text-white shadow hover:bg-green-700"
        >
          💬 WhatsApp: 7082942901
        </a>
        <Link
          href="/book-call"
          className="rounded-full bg-white px-6 py-3 text-sm font-black text-blue-950 shadow hover:bg-blue-50"
        >
          First Call FREE — Book Karo
        </Link>
      </div>
    </section>
  );
}

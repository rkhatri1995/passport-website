import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BASE_URL } from "@/lib/jsonLd";
import { GUIDES, getGuide } from "@/data/guides";
import { SiteHeader, SiteFooter, GoogleReviewsBox } from "@/components/SiteChrome";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    authors: [{ name: "Rohit Khatri", url: `${BASE_URL}/about-us` }],
    alternates: { canonical: `${BASE_URL}/guide/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: `${BASE_URL}/guide/${guide.slug}`,
      type: "article",
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    author: { "@type": "Person", name: "Rohit Khatri" },
    publisher: { "@type": "Organization", name: "The Passports Experts" },
    dateModified: "2026-12-21",
    mainEntityOfPage: `${BASE_URL}/guide/${guide.slug}`,
  };

  const related = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 6);

  return (
    <div className="tpe-readable"><SiteHeader /><main className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqSchema, articleSchema]) }}
      />

      <header className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-5 py-8 text-white shadow-xl sm:px-8">
        <p className="text-sm font-semibold text-blue-200">
          <Link href="/guide" className="underline decoration-amber-300 decoration-2">
            Passport Guide
          </Link>{" "}
          · The Passports Experts · MSME Certified
        </p>
        <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 max-w-3xl text-blue-100">{guide.intro}</p>
        <p className="mt-3 text-sm text-blue-100">
          By <strong>Rohit Khatri</strong>, Founder, The Passports Experts ·
          Information checked and updated on 21 December 2026
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-full bg-white/15 px-3 py-1.5">
            Normal Work ₹499
          </span>
          <span className="rounded-full bg-amber-400 px-3 py-1.5 text-blue-950">
            Tatkaal Work ₹999
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">
            Government fee separate
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">
            ★ 4.8 · 496 Google reviews
          </span>
        </div>
      </header>

      <div className="grid gap-4">
        {guide.sections.map((s, i) => (
          <section
            key={s.h}
            className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7"
          >
            <h2 className="flex items-start gap-3 text-xl font-black text-blue-950">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-950 text-sm font-black text-amber-300">
                {i + 1}
              </span>
              {s.h}
            </h2>
            <p className="mt-3 leading-relaxed text-gray-700">{s.b}</p>
          </section>
        ))}
      </div>

      <GoogleReviewsBox />

      <section className="rounded-3xl border border-blue-100 bg-blue-50 p-5 sm:p-7">
        <h2 className="text-2xl font-black text-blue-950">
          Frequently Asked Questions (FAQ)
        </h2>
        <div className="mt-4 grid gap-3">
          {guide.faqs.map((f) => (
            <div key={f.q} className="rounded-2xl bg-white p-4 shadow-sm">
              <h3 className="font-bold text-blue-950">{f.q}</h3>
              <p className="mt-1 text-gray-700">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm text-gray-700 sm:p-7">
        <h2 className="text-lg font-black text-blue-950">
          Source and Disclaimer
        </h2>
        <p className="mt-2">
          Information checked on 21 December 2026. Official source:{" "}
          <a
            href={guide.source}
            rel="noopener noreferrer"
            className="font-semibold text-blue-800 underline"
          >
            Official source: Passport Seva Portal
          </a>
          . Rules and fees may change; please confirm on the official portal before applying or making payment.
        </p>
        <p className="mt-2">
          The Passports Experts is a private passport consultancy, MSME Certified, but not affiliated with the Ministry of External Affairs, any Regional Passport Office or the Government of India. We provide guidance; we do not guarantee approval. The final decision always rests with the passport authority.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-black text-blue-950">Related Guides</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/guide/${r.slug}`}
              className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm transition hover:border-blue-300 hover:shadow"
            >
              <span className="font-bold text-blue-950">{r.title}</span>
              <span className="mt-1 block text-sm text-gray-600">
                {r.description}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main><SiteFooter /></div>
  );
}

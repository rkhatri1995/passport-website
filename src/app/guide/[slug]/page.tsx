import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BASE_URL } from "@/lib/jsonLd";
import { GUIDES, getGuide } from "@/data/guides";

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

  const related = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 5);

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-8 py-12 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <p className="text-sm">
        <Link href="/guide" className="underline">
          Passport Guide
        </Link>
      </p>
      <h1 className="text-3xl font-black">{guide.title}</h1>
      <p>{guide.intro}</p>
      {guide.sections.map((s) => (
        <section key={s.h} className="space-y-2">
          <h2 className="text-xl font-bold">{s.h}</h2>
          <p>{s.b}</p>
        </section>
      ))}
      <section className="space-y-3">
        <h2 className="text-xl font-bold">Frequently Asked Questions</h2>
        {guide.faqs.map((f) => (
          <div key={f.q}>
            <h3 className="font-semibold">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>
      <section className="space-y-2 text-sm">
        <h2 className="text-lg font-bold">Source and Disclaimer</h2>
        <p>
          Information checked on 21 December 2026. Official source:{" "}
          <a href={guide.source} rel="noopener noreferrer" className="underline">
            {guide.source}
          </a>
          . Rules and fees can change; please confirm on the official portal
          before applying or paying.
        </p>
        <p>
          The Passports Experts is a private passport consultancy and is not
          affiliated with the Ministry of External Affairs, any Regional
          Passport Office, or the Government of India. We provide guidance
          only and do not guarantee approval.
        </p>
        <p>
          Need help? Call or WhatsApp{" "}
          <a href="https://wa.me/917082942901" className="underline">
            7082942901
          </a>
          .
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold">Related Guides</h2>
        <ul className="list-disc pl-5">
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/guide/${r.slug}`} className="underline">
                {r.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

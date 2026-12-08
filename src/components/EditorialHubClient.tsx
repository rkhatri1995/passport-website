"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Tag } from "lucide-react";
import ResourcePageShell from "./ResourcePageShell";
import CheckOutFaqsLink from "./CheckOutFaqsLink";

export interface EditorialPostItem {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  dateLabel: string;
  href: string;
}

interface EditorialHubClientProps {
  mode: "articles" | "blog";
  title: string;
  subtitle: string;
  posts: EditorialPostItem[];
  faqHref: string;
}

export default function EditorialHubClient({
  mode,
  title,
  subtitle,
  posts,
  faqHref,
}: EditorialHubClientProps) {
  return (
    <ResourcePageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: mode === "articles" ? "Articles" : "Blog" },
      ]}
      title={title}
      subtitle={subtitle}
      whatsappText={`Hello The Passports Experts, I have a question regarding one of your passport ${mode}.`}
      wizardService="Fresh Passport"
      primaryCtaLabel="Ask a Documentation Expert"
    >
      {() => (
        <>
          <section className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post) => (
                <article
                  key={post.href + post.title}
                  className="rounded-3xl bg-white border border-[#CBD5E1] hover:border-black p-6 flex flex-col justify-between gap-5 shadow-xs hover:shadow-md transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono font-bold text-neutral-600">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF7F2] border border-neutral-300 text-black">
                        <Tag className="w-3 h-3" aria-hidden="true" />
                        <span>{post.category}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        <span>{post.dateLabel}</span>
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold text-[#0F172A] leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-200 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-neutral-500">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{post.readTime}</span>
                    </span>
                    <Link
                      href={post.href}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <CheckOutFaqsLink
            href={faqHref}
            contextLabel={mode === "articles" ? "Passport Articles" : "the Blog"}
          />
        </>
      )}
    </ResourcePageShell>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, BellRing, BookOpen, X } from "lucide-react";
import { HEALTH_ARTICLES, HealthArticle } from "@/app/data/hospital-data";

interface HealthNewsSectionProps {
  onOpenBooking: (presetSpecialty?: string) => void;
}

export function HealthNewsSection({ onOpenBooking }: HealthNewsSectionProps) {
  const [category, setCategory] = useState<string>("All");
  const [activeArticle, setActiveArticle] = useState<HealthArticle | null>(
    null
  );

  const visibleArticles =
    category === "All"
      ? HEALTH_ARTICLES
      : HEALTH_ARTICLES.filter((a) => a.category === category);

  const featured = visibleArticles[0] ?? HEALTH_ARTICLES[0];
  const secondary = visibleArticles.slice(1);

  return (
    <section
      id="health-library"
      className="relative z-10 py-20 sm:py-28 border-b border-[var(--line)]"
      style={{ background: "var(--band-lavender)" }}
    >
      <div className="mx-auto max-w-[1180px] px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="eyebrow rv">HEALTH LIBRARY &amp; NEWS</p>
            <h2 className="font-disp rv d1 mt-2 text-[clamp(32px,4.4vw,50px)] font-normal leading-[1.08] text-[var(--ink)]">
              Latest breakthroughs{" "}
              <em className="font-serif-em">&amp; health alerts.</em>
            </h2>
          </div>

          <div className="rv d2 flex flex-wrap gap-2">
            {["All", "Breakthroughs", "Health Alerts", "Wellness"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-[13px] transition-all cursor-pointer ${
                  category === cat
                    ? "bg-[var(--plum)] text-white"
                    : "glass-card text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Story + Secondary Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <article
            onClick={() => setActiveArticle(featured)}
            className="rv lg:col-span-7 group rounded-[32px] border border-[var(--line)] bg-[var(--surface-solid)] overflow-hidden shadow-sm transition-transform duration-300 hover:-translate-y-1 cursor-pointer flex flex-col"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--plum)]">
              <Image
                src={featured.image ?? "/images/news-research.jpg"}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-medium text-[#231A1F] backdrop-blur-md">
                {featured.category}
              </span>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[var(--ink-faint)]">
                  {featured.date} · {featured.readTime} · {featured.author}
                </p>
                <h3 className="font-disp mt-2 text-[24px] sm:text-[28px] font-normal leading-[1.18] text-[var(--ink)]">
                  {featured.title}
                </h3>
                <p className="mt-3 text-[15px] text-[var(--ink-muted)] leading-relaxed">
                  {featured.summary}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--accent)]">
                <BookOpen className="w-4 h-4" />
                Read clinical brief
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </article>

          <div className="lg:col-span-5 flex flex-col gap-5">
            {(secondary.length > 0 ? secondary : HEALTH_ARTICLES.slice(1)).map(
              (article, idx) => (
                <article
                  key={article.id}
                  onClick={() => setActiveArticle(article)}
                  className={`rv d${idx + 1} group flex-1 rounded-[28px] border border-[var(--line)] bg-[var(--surface-solid)] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ${
                          article.category === "Health Alerts"
                            ? "bg-rose-500/10 text-[var(--accent)]"
                            : "bg-black/[0.04] text-[var(--ink-muted)]"
                        }`}
                      >
                        {article.category === "Health Alerts" && (
                          <BellRing className="w-3 h-3" />
                        )}
                        {article.category}
                      </span>
                      <span className="text-xs text-[var(--ink-faint)]">
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-disp mt-4 text-[20px] font-normal leading-[1.24] text-[var(--ink)]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] text-[var(--ink-muted)] leading-relaxed">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-3.5 text-xs text-[var(--ink-faint)]">
                    <span>{article.author}</span>
                    <span className="font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                      Read →
                    </span>
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-[660px] overflow-y-auto rounded-[32px] border border-[var(--line-strong)] bg-[var(--surface-solid)] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow">{activeArticle.category}</span>
                <h3 className="font-disp mt-1.5 text-2xl sm:text-3xl leading-[1.15] text-[var(--ink)]">
                  {activeArticle.title}
                </h3>
                <p className="mt-2 text-xs text-[var(--ink-faint)]">
                  {activeArticle.date} · {activeArticle.author} ·{" "}
                  {activeArticle.readTime}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActiveArticle(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-[15.5px] text-[var(--ink-muted)] leading-relaxed">
              {activeArticle.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
              <span className="text-xs text-[var(--ink-faint)]">
                Clinically reviewed by Aurelia Medical Editorial Board
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveArticle(null);
                  onOpenBooking("Cardiology");
                }}
                className="btn-grad rounded-full px-5 py-2.5 text-[13.5px] cursor-pointer"
              >
                Book Related Screening
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

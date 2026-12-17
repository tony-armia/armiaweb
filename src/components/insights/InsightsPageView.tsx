"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  ExternalLink,
  Search,
  X,
} from "lucide-react";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { EASE_CUSTOM, VIEWPORT_ONCE } from "@/lib/motion";
import {
  BLOG_ARTICLES,
  INSIGHTS_HERO,
  type BlogArticle,
} from "@/data/blog";

export function InsightsPageView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const unique = new Set<string>();
    BLOG_ARTICLES.forEach((a) => {
      a.categories.forEach((c) => unique.add(c));
    });
    return ["All", ...Array.from(unique)];
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = (article: BlogArticle) => {
    if (!normalizedQuery) return true;
    const text = [
      article.title,
      article.description,
      article.category,
      ...article.categories,
      article.author,
    ]
      .join(" ")
      .toLowerCase();
    return text.includes(normalizedQuery);
  };

  const filteredArticles = BLOG_ARTICLES.filter(
    (a) =>
      (selectedCategory === "All" ||
        a.categories.some(
          (c) => c.toLowerCase() === selectedCategory.toLowerCase()
        )) &&
      matchesSearch(a)
  );

  const featured = filteredArticles[0];
  const rest = filteredArticles.slice(1);

  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. INSIGHTS EDITORIAL HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="insights-hero"
        data-theme="section"
        className="relative z-10 w-full pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-12 border-b border-white/[0.08]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-[12%] w-[480px] h-[340px] rounded-full bg-brand-accent/[0.06] blur-[140px]"
        />

        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0 relative z-10">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            {/* Breadcrumb Row */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_CUSTOM }}
              className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8"
            >
              <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs sm:text-sm tracking-[0.14em] text-white/70 uppercase font-medium">
                <Link href="/" className="hover:text-brand-accent transition-colors">
                  HOME
                </Link>
                <span className="text-white/30">/</span>
                <span className="text-brand-accent font-semibold">INSIGHTS</span>
              </div>

              <Link
                href="/"
                className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-xs sm:text-sm tracking-[0.14em] uppercase text-white/80 hover:text-brand-accent transition-colors group font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>BACK TO HOME</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_CUSTOM }}
              className="mb-3"
            >
              <SectionEyebrow number="01" label={INSIGHTS_HERO.eyebrow} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_CUSTOM }}
                className="lg:col-span-6"
              >
                <h1 className="font-sans text-[clamp(2.1rem,4.4vw,4.2rem)] font-light tracking-[-0.035em] leading-[1.03] text-white">
                  {INSIGHTS_HERO.headlineTop}{" "}
                  <span className="block font-normal text-brand-accent">
                    {INSIGHTS_HERO.headlineAccent}
                  </span>
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: EASE_CUSTOM }}
                className="lg:col-span-6 pt-1 space-y-5"
              >
                <p className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.75] max-w-xl">
                  {INSIGHTS_HERO.summary}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://www.armia.com/blog/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-[42px] px-5 rounded-full border border-white/[0.15] hover:border-brand-accent/60 font-mono text-xs tracking-[0.12em] uppercase text-white hover:text-brand-accent transition-colors"
                  >
                    <span>ARMIA BLOG ARCHIVE</span>
                    <ExternalLink className="w-3.5 h-3.5 text-brand-accent" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. FILTER BAR + FEATURED STORY + ARTICLES GRID
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="insights-directory"
        data-theme="section"
        className="relative z-10 w-full py-10 sm:py-14 md:py-16 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            {/* Search & Category Tabs */}
            <div className="space-y-5 mb-8 sm:mb-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <SectionEyebrow
                    number="02"
                    label="PUBLISHED ARTICLES"
                    className="!mb-0"
                  />
                  <span className="font-mono text-xs tracking-[0.12em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1]">
                    &bull; {String(filteredArticles.length).padStart(2, "0")}{" "}
                    {filteredArticles.length === 1 ? "ARTICLE" : "ARTICLES"}
                  </span>
                </div>

                {/* Live Search */}
                <div className="relative w-full lg:w-[320px]">
                  <label htmlFor="insights-search" className="sr-only">
                    Search insights articles
                  </label>
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-accent"
                  />
                  <input
                    id="insights-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search topic or keyword..."
                    className="w-full h-[42px] pl-10 pr-9 rounded-full bg-[#0d0d0d] border border-white/[0.12] focus:border-brand-accent font-sans text-sm text-[#111111] dark:text-white placeholder:text-[#5a5a5a] dark:placeholder:text-white/35 focus:outline-none transition-colors [&::-webkit-search-cancel-button]:hidden"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[#5a5a5a] dark:text-white/60 hover:text-brand-accent cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Filter insights by category"
                className="flex flex-wrap items-center gap-2"
              >
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={`inline-flex items-center px-3.5 py-2 rounded-full font-mono text-xs tracking-[0.08em] uppercase transition-all duration-200 cursor-pointer border ${
                        active
                          ? "bg-brand-accent border-brand-accent text-white shadow-[0_0_16px_rgba(255,90,0,0.3)]"
                          : "bg-white/[0.03] border-white/[0.1] text-white/75 hover:border-brand-accent/45 hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredArticles.length > 0 ? (
              <div className="space-y-8 sm:space-y-10">
                {/* Featured Lead Article */}
                {featured && (
                  <motion.article
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.45, ease: EASE_CUSTOM }}
                  >
                    <Link
                      href={featured.href}
                      className="group rounded-2xl sm:rounded-3xl border border-white/[0.09] hover:border-brand-accent/45 bg-[#0d0d0d] overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all duration-300"
                    >
                      <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-[#121318] overflow-hidden">
                        <Image
                          src={featured.image}
                          alt={featured.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          priority
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono text-[11px] tracking-[0.12em] uppercase text-brand-accent font-semibold">
                          FEATURED STORY
                        </span>
                      </div>

                      <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.12em] uppercase">
                            <span className="text-brand-accent font-semibold">
                              {featured.category}
                            </span>
                            <span className="text-white/30">&bull;</span>
                            <span className="text-white/60">{featured.date}</span>
                            <span className="text-white/30">&bull;</span>
                            <span className="inline-flex items-center gap-1 text-white/60">
                              <Clock className="w-3.5 h-3.5 text-brand-accent" />
                              {featured.readTime}
                            </span>
                          </div>

                          <h2 className="font-sans text-2xl sm:text-3xl font-light text-white group-hover:text-brand-accent transition-colors leading-tight tracking-tight">
                            {featured.title}
                          </h2>

                          <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7] line-clamp-3">
                            {featured.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                          <span className="font-mono text-xs uppercase tracking-[0.12em] text-brand-accent font-semibold inline-flex items-center gap-2">
                            <span>READ ARTICLE</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                          <span className="font-mono text-xs text-white/40">
                            /01
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                )}

                {/* Remaining Articles Grid */}
                {rest.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                    {rest.map((article, idx) => (
                      <motion.article
                        key={article.slug}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_ONCE}
                        transition={{
                          duration: 0.45,
                          delay: (idx % 3) * 0.05,
                          ease: EASE_CUSTOM,
                        }}
                      >
                        <Link
                          href={article.href}
                          className="group h-full rounded-2xl border border-white/[0.09] hover:border-brand-accent/45 bg-[#0d0d0d] overflow-hidden flex flex-col justify-between transition-all duration-300"
                        >
                          <div>
                            <div className="relative w-full aspect-[16/10] bg-[#121318] overflow-hidden">
                              <Image
                                src={article.image}
                                alt={article.title}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                              />
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono text-[10px] tracking-[0.12em] uppercase text-white/90">
                                /{String(idx + 2).padStart(2, "0")}
                              </span>
                            </div>

                            <div className="p-5 sm:p-6 space-y-2.5">
                              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase">
                                <span className="text-brand-accent font-semibold">
                                  {article.category}
                                </span>
                                <span className="text-white/30">&bull;</span>
                                <span className="text-white/55">{article.date}</span>
                              </div>

                              <h3 className="font-sans text-lg sm:text-xl font-normal text-white group-hover:text-brand-accent transition-colors leading-snug line-clamp-2">
                                {article.title}
                              </h3>

                              <p className="font-sans text-sm sm:text-[15px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-relaxed line-clamp-3">
                                {article.description}
                              </p>
                            </div>
                          </div>

                          <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-white/[0.07] flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em]">
                            <span className="text-white/50">{article.readTime}</span>
                            <span className="text-brand-accent font-semibold inline-flex items-center gap-1.5">
                              <span>READ</span>
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </div>
                        </Link>
                      </motion.article>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/[0.09] bg-[#0d0d0d] p-8 sm:p-12 text-center space-y-4">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold">
                  NO MATCHING ARTICLES
                </div>
                <h3 className="font-sans text-xl sm:text-2xl font-light text-white">
                  No insights matched your current filter.
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="h-[42px] px-6 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors cursor-pointer"
                >
                  RESET FILTERS
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

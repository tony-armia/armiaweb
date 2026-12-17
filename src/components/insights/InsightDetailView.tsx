"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  ExternalLink,
  User2,
} from "lucide-react";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { EASE_CUSTOM } from "@/lib/motion";
import { type BlogArticle } from "@/data/blog";

interface InsightDetailViewProps {
  article: BlogArticle;
  prevArticle: BlogArticle;
  nextArticle: BlogArticle;
}

export function InsightDetailView({
  article,
  prevArticle,
  nextArticle,
}: InsightDetailViewProps) {
  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. ARTICLE HEADER & COVER STAGE
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="insight-hero"
        data-theme="section"
        className="relative z-10 w-full pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-12 border-b border-white/[0.08]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-[12%] w-[460px] h-[320px] rounded-full bg-brand-accent/[0.06] blur-[140px]"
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
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs sm:text-sm tracking-[0.14em] text-white/70 uppercase font-medium">
                <Link href="/" className="hover:text-brand-accent transition-colors">
                  HOME
                </Link>
                <span className="text-white/30">/</span>
                <Link
                  href="/insights"
                  className="hover:text-brand-accent transition-colors"
                >
                  INSIGHTS
                </Link>
                <span className="text-white/30">/</span>
                <span className="text-brand-accent font-semibold">
                  {article.category}
                </span>
              </div>

              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-xs sm:text-sm tracking-[0.14em] uppercase text-white/80 hover:text-brand-accent transition-colors group font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>ALL INSIGHTS</span>
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <SectionEyebrow
                  number={article.id.replace("blog-", "")}
                  label={article.category}
                  className="!mb-2"
                />

                <h1 className="font-sans text-[clamp(2rem,3.8vw,3.35rem)] font-light tracking-[-0.03em] leading-[1.08] text-white">
                  {article.title}
                </h1>

                <p className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7] max-w-2xl">
                  {article.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs sm:text-sm text-white/65 uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-accent" />
                    <span>{article.date}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-brand-accent" />
                    <span>{article.readTime}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <User2 className="w-3.5 h-3.5 text-brand-accent" />
                    <span>{article.author}</span>
                  </span>
                </div>
              </div>

              {/* Full Uncropped Cover Image */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE_CUSTOM }}
                className="lg:col-span-5 flex justify-center lg:justify-end"
              >
                <div className="relative w-fit max-w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0e1015] shadow-2xl">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={1200}
                    height={900}
                    priority
                    unoptimized
                    className="block w-auto h-auto max-w-full max-h-[420px] sm:max-h-[480px] object-contain"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. ARTICLE BODY & SIDEBAR
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="insight-body"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Article Editorial Content */}
              <article className="lg:col-span-8 space-y-6 select-text">
                {article.blocks.map((block, idx) => {
                  if (block.type === "heading") {
                    return (
                      <h2
                        key={idx}
                        className="font-sans text-xl sm:text-2xl font-medium text-white tracking-tight pt-4 border-t border-white/[0.06]"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === "list") {
                    return (
                      <ul key={idx} className="space-y-2.5 pl-1">
                        {block.items.map((item, i) => (
                          <li
                            key={i}
                            className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#b8b8b6] leading-[1.75] flex items-start gap-3"
                          >
                            <span className="text-brand-accent font-mono font-bold mt-0.5">
                              +
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p
                      key={idx}
                      className="font-sans text-base sm:text-[17.5px] text-[#5a5a5a] dark:text-[#b8b8b6] leading-[1.8]"
                    >
                      {block.text}
                    </p>
                  );
                })}
              </article>

              {/* Right Sticky Metadata & Actions */}
              <aside className="lg:col-span-4 rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#0d0d0d] p-6 sm:p-7 space-y-6 lg:sticky lg:top-28">
                <div>
                  <div className="font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold mb-3">
                    TOPICS COVERED
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {article.categories.map((c) => (
                      <span
                        key={c}
                        className="font-mono text-xs px-3 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] text-white/85"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.08] space-y-3">
                  <div className="font-mono text-xs tracking-[0.14em] uppercase text-white/50">
                    HAVE A SIMILAR BUILD IN MIND?
                  </div>
                  <p className="font-sans text-sm text-[#5a5a5a] dark:text-[#a2a2a1] leading-relaxed">
                    Talk directly with our Chicago and Kochi solution architects about your roadmap.
                  </p>
                  <a
                    href="#contact"
                    className="w-full inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors"
                  >
                    <span>START A PROJECT</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  {article.externalUrl && (
                    <a
                      href={article.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 h-[42px] px-5 rounded-full border border-white/[0.15] hover:border-brand-accent/60 text-white hover:text-brand-accent font-mono text-xs tracking-[0.1em] uppercase transition-colors"
                    >
                      <span>VIEW ON ARMIA BLOG</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          3. PREVIOUS / NEXT ARTICLE NAVIGATION
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="insight-nav"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <Link
                href={prevArticle.href}
                className="group rounded-2xl border border-white/[0.09] hover:border-brand-accent/45 bg-[#0d0d0d] p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="min-w-0">
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-white/45 flex items-center gap-1.5 mb-1.5">
                    <ArrowLeft className="w-3.5 h-3.5 text-brand-accent transition-transform group-hover:-translate-x-1" />
                    <span>PREVIOUS ARTICLE</span>
                  </div>
                  <div className="font-sans text-lg font-medium text-white group-hover:text-brand-accent transition-colors line-clamp-1">
                    {prevArticle.title}
                  </div>
                </div>
              </Link>

              <Link
                href={nextArticle.href}
                className="group rounded-2xl border border-white/[0.09] hover:border-brand-accent/45 bg-[#0d0d0d] p-5 sm:p-6 flex items-center justify-end gap-4 transition-colors text-right"
              >
                <div className="min-w-0">
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-white/45 flex items-center justify-end gap-1.5 mb-1.5">
                    <span>NEXT ARTICLE</span>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-accent transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="font-sans text-lg font-medium text-white group-hover:text-brand-accent transition-colors line-clamp-1">
                    {nextArticle.title}
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

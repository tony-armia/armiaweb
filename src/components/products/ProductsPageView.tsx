"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Bot, Cpu, Sparkles } from "lucide-react";
import { EASE_CUSTOM } from "@/lib/motion";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  AI_ACCELERATORS,
  PRODUCT_CATEGORIES,
  PRODUCTS_BY_CATEGORY,
} from "@/data/products";

export function ProductsPageView() {
  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. COMPACT EDITORIAL HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="products-hero"
        data-theme="section"
        className="relative z-10 w-full pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-14 border-b border-white/[0.08]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-[10%] w-[460px] h-[360px] rounded-full bg-brand-accent/[0.05] blur-[140px]"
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
                <span className="text-brand-accent font-semibold">PRODUCTS &amp; SOLUTIONS</span>
              </div>

              <Link
                href="/"
                className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-xs sm:text-sm tracking-[0.14em] uppercase text-white/80 hover:text-brand-accent transition-colors group font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>BACK TO OVERVIEW</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_CUSTOM }}
              className="mb-3"
            >
              <SectionEyebrow number="01" label="SOLUTIONS • PROPRIETARY PLATFORMS" />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_CUSTOM }}
                className="lg:col-span-8"
              >
                <h1 className="font-sans text-[clamp(2rem,4.6vw,4.5rem)] font-light tracking-[-0.035em] leading-[1.02] text-white">
                  Quality Options for a{" "}
                  <span className="block sm:inline font-normal text-brand-accent">
                    Complete Business Solution.
                  </span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: EASE_CUSTOM }}
                className="lg:col-span-4 font-sans text-sm sm:text-base md:text-[17px] text-white/75 leading-[1.7] pb-1"
              >
                Pre-engineered marketplaces, logistics ERPs, fintech cores, cloud platforms, and live AI agents built for rapid deployment and full source customization.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. SOLUTIONS DIRECTORY GRID (MIRRORING PRODUCTS.PHP + SUB-PAGE NAV)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="solutions-grid"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            {/* Compact Live AI Accelerators Strip */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-12">
              {AI_ACCELERATORS.map((ai, idx) => {
                const Icon = idx === 0 ? Bot : Cpu;
                return (
                  <a
                    key={ai.id}
                    href={ai.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border border-white/[0.08] hover:border-brand-accent/50 bg-[#0d0d0d] hover:bg-[#111111] transition-all duration-300"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-orange-500/10 dark:bg-white/[0.04] border border-orange-500/25 dark:border-white/10 group-hover:border-brand-accent/50 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-5 h-5 text-brand-accent dark:text-white group-hover:text-brand-accent transition-colors" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-accent font-semibold">
                            <Sparkles className="w-3 h-3" />
                            <span>{ai.badge}</span>
                          </span>
                        </div>
                        <h2 className="font-sans text-lg sm:text-xl font-medium text-white group-hover:text-brand-accent transition-colors truncate">
                          {ai.name}
                        </h2>
                        <p className="font-sans text-xs sm:text-sm text-white/65 line-clamp-1 mt-0.5">
                          {ai.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 px-3.5 py-2 rounded-full bg-brand-accent text-white font-mono text-[11px] uppercase tracking-[0.1em] font-semibold">
                      <span className="hidden sm:inline">{ai.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </a>
                );
              })}
            </div>

            {/* 9 Core Solution Categories (3x3 Grid -> links to /products/[category]) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {PRODUCT_CATEGORIES.map((cat, idx) => {
                const count = PRODUCTS_BY_CATEGORY.filter(
                  (item) => item.category === cat.slug
                ).length;

                return (
                  <motion.div
                    key={cat.slug}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_CUSTOM }}
                  >
                    <Link
                      href={`/products/${cat.slug}`}
                      className="group h-full rounded-2xl border border-white/[0.08] hover:border-brand-accent/50 bg-[#0d0d0d] hover:bg-[#111111] p-5 transition-all duration-300 flex flex-col justify-between shadow-none dark:shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
                    >
                      <div>
                        {/* Visual Thumbnail */}
                        <div
                          data-theme="dark"
                          className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#090909] border border-white/10 mb-5"
                        >
                          <Image
                            src={cat.image}
                            alt={cat.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                            <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono text-[11px] tracking-[0.12em] uppercase text-white">
                              /{cat.num}
                            </span>
                            <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono text-[11px] tracking-[0.1em] uppercase text-brand-accent font-semibold">
                              {count} {count === 1 ? "PRODUCT" : "PRODUCTS"}
                            </span>
                          </div>
                        </div>

                        <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-brand-accent font-semibold mb-1.5">
                          {cat.badge}
                        </div>

                        <h3 className="font-sans text-lg sm:text-xl font-medium text-white group-hover:text-brand-accent transition-colors mb-2 tracking-tight">
                          {cat.title}
                        </h3>

                        <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-relaxed mb-5">
                          {cat.description}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-white/[0.07] flex items-center justify-between font-mono text-xs sm:text-sm uppercase tracking-[0.12em] text-brand-accent font-semibold">
                        <span>VIEW SOLUTIONS</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          3. COMPACT TECHNICAL CONSULTATION STRIP
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="products-cta"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[#0d0d0d] border border-black/[0.08] dark:border-white/[0.12] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold mb-2">
                  CUSTOM DEPLOYMENT &amp; LICENSING
                </div>
                <h2 className="font-sans text-2xl sm:text-3xl font-light text-white tracking-tight mb-2">
                  Tell us about your project.
                </h2>
                <p className="font-sans text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
                  Take 30 seconds to fill out our form below so our principal architects can recommend the right platform, source license, or custom build.
                </p>
              </div>

              <a
                href="#contact"
                className="group inline-flex items-center justify-between gap-4 bg-brand-accent hover:bg-[#ff4500] text-white h-[48px] sm:h-[52px] px-6 sm:px-7 rounded-full font-mono text-xs sm:text-sm tracking-[0.12em] uppercase font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,90,0,0.35)] shrink-0 w-full lg:w-auto"
              >
                <span>FREE TECHNICAL CONSULTATION</span>
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-white text-brand-accent transition-transform duration-300 group-hover:translate-x-0.5 shrink-0">
                  <span className="text-brand-accent text-sm font-bold leading-none select-none">
                    ›
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

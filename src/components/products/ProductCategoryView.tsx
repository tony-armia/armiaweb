"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { EASE_CUSTOM } from "@/lib/motion";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  PRODUCT_CATEGORIES,
  ProductCategory,
  ProductItem,
} from "@/data/products";

interface ProductCategoryViewProps {
  category: ProductCategory;
  products: ProductItem[];
}

export function ProductCategoryView({
  category,
  products,
}: ProductCategoryViewProps) {
  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. CATEGORY HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="category-hero"
        data-theme="section"
        className="relative z-10 w-full pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-14 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            {/* Breadcrumbs */}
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
                <Link href="/products" className="hover:text-brand-accent transition-colors">
                  PRODUCTS
                </Link>
                <span className="text-white/30">/</span>
                <span className="text-brand-accent font-semibold">
                  {category.shortTitle.toUpperCase()}
                </span>
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-xs sm:text-sm tracking-[0.14em] uppercase text-white/80 hover:text-brand-accent transition-colors group font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>ALL PRODUCT SUITES</span>
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <SectionEyebrow
                  number={category.num}
                  label={`${category.badge} • ${products.length} ${products.length === 1 ? "PLATFORM" : "PLATFORMS"}`}
                  className="!mb-4"
                />
                <h1 className="font-sans text-[clamp(2rem,4.6vw,4.4rem)] font-light tracking-[-0.035em] leading-[1.03] text-white mb-4">
                  {category.title}
                </h1>
                <p className="font-mono text-xs sm:text-sm uppercase tracking-wider text-brand-accent mb-4">
                  {category.tagline}
                </p>
                <p className="font-sans text-base sm:text-lg text-white/80 leading-[1.7] max-w-2xl">
                  {category.description}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div
                  data-theme="dark"
                  className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 bg-[#090909] shadow-xl"
                >
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-xs text-white">
                    <span>SUITE /{category.num}</span>
                    <span className="text-brand-accent font-semibold">SOURCE READY</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. PRODUCTS IN THIS CATEGORY
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="category-products"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {products.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_CUSTOM }}
                  className="group rounded-2xl sm:rounded-3xl border border-white/[0.08] hover:border-brand-accent/50 bg-[#0d0d0d] hover:bg-[#111111] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/25 text-brand-accent font-mono text-xs uppercase tracking-[0.12em] font-semibold">
                        {product.brand}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/60">
                        <Layers className="w-3.5 h-3.5 text-brand-accent" />
                        <span>{product.deploymentModel}</span>
                      </span>
                    </div>

                    <h2 className="font-sans text-2xl sm:text-3xl font-normal text-white group-hover:text-brand-accent transition-colors tracking-tight mb-2">
                      {product.name}
                    </h2>

                    <p className="font-mono text-xs sm:text-sm uppercase tracking-wider text-brand-accent mb-3.5">
                      {product.tagline}
                    </p>

                    <p className="font-sans text-base text-white/75 leading-[1.7] mb-6">
                      {product.description}
                    </p>

                    <div className="space-y-2.5 pt-4 border-t border-white/[0.08] mb-6">
                      {product.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-white/85">
                          <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0 mt-1" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {product.techStack.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[11px] text-white/75"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-[0.12em] text-brand-accent hover:text-[#ff4500] font-semibold shrink-0 transition-colors"
                    >
                      <span>REQUEST DEMO</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Category Navigation Strip */}
            <div className="mt-12 sm:mt-16 pt-8 border-t border-white/[0.08]">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-white/50 mb-4">
                BROWSE OTHER SOLUTION SUITES
              </div>
              <div className="flex flex-wrap gap-2">
                {PRODUCT_CATEGORIES.map((c) => {
                  const isCurrent = c.slug === category.slug;
                  return (
                    <Link
                      key={c.slug}
                      href={`/products/${c.slug}`}
                      className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-[0.1em] transition-colors border ${
                        isCurrent
                          ? "bg-brand-accent border-brand-accent text-white font-semibold"
                          : "bg-white/[0.04] border-white/10 text-white/70 hover:text-white hover:border-brand-accent/40"
                      }`}
                    >
                      {c.shortTitle}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

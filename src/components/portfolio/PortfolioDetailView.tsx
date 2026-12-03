"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Star,
  ExternalLink,
  Smartphone,
  Layers,
  CheckCircle2,
  Maximize2,
  X,
} from "lucide-react";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useSmoothScroll } from "@/components/parallax/SmoothScrollProvider";
import { EASE_CUSTOM, VIEWPORT_ONCE } from "@/lib/motion";
import { type PortfolioItem } from "@/data/portfolio";

interface PortfolioDetailViewProps {
  item: PortfolioItem;
  prevItem: PortfolioItem;
  nextItem: PortfolioItem;
}

export function PortfolioDetailView({
  item,
  prevItem,
  nextItem,
}: PortfolioDetailViewProps) {
  const screens = item.galleryImages ?? [];
  const hasDistinctAndroid = Boolean(
    item.androidUrl && item.androidUrl !== item.liveUrl
  );
  const hasDistinctIos = Boolean(
    item.iosUrl &&
      item.iosUrl !== item.liveUrl &&
      item.iosUrl !== item.androidUrl
  );
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    if (!lightboxSrc) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSrc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [lightboxSrc, lenis]);

  const heroVisual = item.heroImage || item.image;
  const featureHeading = item.featureSectionTitle || "Key Features";

  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Architectural Background Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. PROJECT HERO STAGE
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="project-hero"
        data-theme="section"
        className="relative z-10 w-full pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-16 border-b border-white/[0.08]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-[12%] w-[480px] h-[340px] rounded-full bg-brand-accent/[0.06] blur-[140px]"
        />

        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0 relative z-10">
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
                <Link
                  href="/portfolio"
                  className="hover:text-brand-accent transition-colors"
                >
                  PORTFOLIO
                </Link>
                <span className="text-white/30">/</span>
                <span className="text-brand-accent font-semibold">
                  {item.title}
                </span>
              </div>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-xs sm:text-sm tracking-[0.14em] uppercase text-white/80 hover:text-brand-accent transition-colors group font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>ALL PORTFOLIO</span>
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Narrative Column */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_CUSTOM }}
                className="lg:col-span-6 space-y-5"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <SectionEyebrow
                    number={item.id}
                    label={item.category}
                    className="!mb-0"
                  />

                  {typeof item.rating === "number" && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/[0.12] bg-[#0d0d0d] font-mono text-xs">
                      <Star className="w-3.5 h-3.5 text-brand-accent fill-brand-accent" />
                      <span className="font-semibold text-white">
                        {item.rating.toFixed(1)}
                      </span>
                      {typeof item.reviewCount === "number" && (
                        <span className="text-white/55">
                          ({item.reviewCount}{" "}
                          {item.reviewCount === 1 ? "review" : "reviews"})
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <h1 className="font-sans text-[clamp(2.2rem,4.4vw,4.1rem)] font-light tracking-[-0.035em] leading-[1.03] text-white">
                    {item.title}
                  </h1>
                  <p className="font-sans text-lg sm:text-xl text-brand-accent font-normal mt-2.5 tracking-tight">
                    {item.shortDesc}
                  </p>
                </div>

                <p className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.75] max-w-xl">
                  {item.overview}
                </p>

                {/* Direct Project & App Links */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-[44px] px-5 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,90,0,0.3)]"
                    >
                      <span>VIEW LIVE PROJECT</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {hasDistinctAndroid && item.androidUrl && (
                    <a
                      href={item.androidUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-[44px] px-4 rounded-full border border-white/[0.15] hover:border-brand-accent/60 text-white hover:text-brand-accent font-mono text-xs tracking-[0.1em] uppercase transition-colors"
                    >
                      <Smartphone className="w-3.5 h-3.5 text-brand-accent" />
                      <span>ANDROID APP</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {hasDistinctIos && item.iosUrl && (
                    <a
                      href={item.iosUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-[44px] px-4 rounded-full border border-white/[0.15] hover:border-brand-accent/60 text-white hover:text-brand-accent font-mono text-xs tracking-[0.1em] uppercase transition-colors"
                    >
                      <Smartphone className="w-3.5 h-3.5 text-brand-accent" />
                      <span>IOS APP</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {item.prototypeUrl && (
                    <a
                      href={item.prototypeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-[44px] px-4 rounded-full border border-white/[0.15] hover:border-brand-accent/60 text-white hover:text-brand-accent font-mono text-xs tracking-[0.1em] uppercase transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5 text-brand-accent" />
                      <span>APP PROTOTYPE</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {item.caseStudyHref && (
                    <Link
                      href={item.caseStudyHref}
                      className="inline-flex items-center gap-2 h-[44px] px-5 rounded-full border border-brand-accent/50 text-brand-accent hover:bg-brand-accent hover:text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors"
                    >
                      <span>FULL CASE STUDY</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  {!item.liveUrl &&
                    !item.androidUrl &&
                    !item.iosUrl &&
                    !item.prototypeUrl && (
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 h-[44px] px-5 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors"
                      >
                        <span>REQUEST DEMO / WALKTHROUGH</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                </div>
              </motion.div>

              {/* Right Hardware Pedestal Hero Visual */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE_CUSTOM }}
                className="lg:col-span-6"
              >
                <div
                  className="relative w-full aspect-[4/3] rounded-2xl sm:rounded-3xl border border-white/[0.12] overflow-hidden p-5 sm:p-8 flex items-center justify-center shadow-[0_24px_60px_rgba(0,0,0,0.3)]"
                  style={{
                    background:
                      "linear-gradient(145deg, #ffffff 0%, #f3f5f9 65%, #eaeef5 100%)",
                  }}
                >
                  <Image
                    src={heroVisual}
                    alt={`${item.title} device showcase`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-contain p-4 sm:p-6"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. INTERACTIVE SCREEN GALLERY
      ══════════════════════════════════════════════════════════════════════ */}
      {screens.length > 0 && (
        <section
          id="project-screens"
          data-theme="section"
          className="relative z-10 w-full py-12 sm:py-16 md:py-20 border-b border-white/[0.08]"
        >
          <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
            <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
              <div className="mb-8">
                <SectionEyebrow
                  number="02"
                  label="INTERFACE & PRODUCT SCREENS"
                  className="!mb-3"
                />
                <h2 className="font-sans text-[clamp(1.75rem,3vw,2.75rem)] font-light tracking-[-0.03em] leading-[1.08] text-white">
                  Inside the{" "}
                  <span className="text-brand-accent font-normal">
                    {item.title} experience.
                  </span>
                </h2>
              </div>

              {item.galleryMode === "mobile" ? (
                /* Mobile Screens Strip (Crisp Framed Portrait Cards) */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {screens.map((src, idx) => (
                    <motion.button
                      key={src}
                      type="button"
                      onClick={() => setLightboxSrc(src)}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.06,
                        ease: EASE_CUSTOM,
                      }}
                      className="group relative rounded-2xl border border-white/[0.1] bg-[#0d0d0d] p-5 sm:p-6 flex flex-col items-center gap-4 hover:border-brand-accent/45 transition-colors cursor-pointer text-left"
                    >
                      <div className="w-full flex items-center justify-between">
                        <span className="font-mono text-xs tracking-[0.12em] uppercase text-brand-accent font-semibold">
                          MOBILE SCREEN 0{idx + 1}
                        </span>
                        <Maximize2 className="w-3.5 h-3.5 text-white/45 group-hover:text-brand-accent transition-colors" />
                      </div>
                      <div className="relative w-full max-w-[240px] aspect-[9/16] rounded-xl overflow-hidden border border-white/10 bg-[#121318]">
                        <Image
                          src={src}
                          alt={`${item.title} mobile screen ${idx + 1}`}
                          fill
                          sizes="240px"
                          className="object-contain bg-[#0b0c10]"
                        />
                      </div>
                    </motion.button>
                  ))}
                </div>
              ) : (
                /* Widescreen Interactive Screen Stage */
                <div className="space-y-5">
                  <div className="relative rounded-2xl sm:rounded-3xl border border-white/[0.12] bg-[#0d0d0d] overflow-hidden shadow-2xl">
                    {/* Browser Window Chrome Strip */}
                    <div
                      data-theme="dark"
                      className="flex items-center justify-between px-4 sm:px-5 py-3 bg-[#14151b] border-b border-white/10"
                      style={{ backgroundColor: "#14151b" }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/20 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/20 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-brand-accent/80 inline-block" />
                        <span className="font-mono text-[11px] text-white/55 ml-2 uppercase tracking-wider">
                          {item.title} &bull; View 0{activeScreenIdx + 1} of 0
                          {screens.length}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLightboxSrc(screens[activeScreenIdx])}
                        aria-label="Expand screenshot fullscreen"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/70 hover:text-brand-accent transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">EXPAND</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxSrc(screens[activeScreenIdx])}
                      aria-label={`Zoom ${item.title} screen ${activeScreenIdx + 1}`}
                      className="relative w-full aspect-[16/9] bg-[#111216] block cursor-pointer"
                    >
                      <Image
                        src={screens[activeScreenIdx]}
                        alt={`${item.title} interface screenshot ${
                          activeScreenIdx + 1
                        }`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 78vw"
                        className="object-cover object-top"
                      />
                    </button>
                  </div>

                  {/* Thumbnail Strip */}
                  {screens.length > 1 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                      {screens.map((src, idx) => {
                        const isActive = activeScreenIdx === idx;
                        return (
                          <button
                            key={src}
                            type="button"
                            onClick={() => setActiveScreenIdx(idx)}
                            className={`relative aspect-[16/9] rounded-xl overflow-hidden border transition-all cursor-pointer ${
                              isActive
                                ? "border-brand-accent ring-2 ring-brand-accent/35"
                                : "border-white/[0.1] opacity-65 hover:opacity-100"
                            }`}
                          >
                            <Image
                              src={src}
                              alt={`${item.title} thumbnail ${idx + 1}`}
                              fill
                              sizes="240px"
                              className="object-cover object-top"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ═════════════════════════════════════════════════════════════════════
          3. CLIENT OVERVIEW, PROJECT DESCRIPTION, FEATURES & TECH SPEC SHEET
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="project-architecture"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 md:py-20 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Editorial Narrative & Features */}
              <div className="lg:col-span-8 space-y-10 sm:space-y-12">
                {/* Project Description */}
                <div className="space-y-4">
                  <SectionEyebrow
                    number="03"
                    label="PROJECT DESCRIPTION & ARCHITECTURE"
                    className="!mb-2"
                  />
                  <h2 className="font-sans text-2xl sm:text-3xl font-light text-white tracking-tight">
                    How Armia engineered{" "}
                    <span className="text-brand-accent font-normal">
                      {item.title}.
                    </span>
                  </h2>
                  <p className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.8]">
                    {item.description}
                  </p>
                </div>

                {/* Key Features Matrix */}
                {item.features.length > 0 && (
                  <div className="pt-8 border-t border-white/[0.08] space-y-6">
                    <div>
                      <div className="font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold mb-2">
                        DELIVERED CAPABILITIES
                      </div>
                      <h3 className="font-sans text-xl sm:text-2xl font-light text-white tracking-tight">
                        {featureHeading}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      {item.features.map((feat, idx) => (
                        <div
                          key={feat}
                          className="rounded-xl border border-white/[0.09] bg-[#0d0d0d] p-4 sm:p-5 flex items-start gap-3.5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-brand-accent mt-0.5 shrink-0" />
                          <div className="space-y-1">
                            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/35 block">
                              FEATURE 0{idx + 1}
                            </span>
                            <span className="font-sans text-sm sm:text-[15px] text-white/90 leading-snug block">
                              {feat}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Sticky Technical Spec Sheet */}
              <aside className="lg:col-span-4 rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#0d0d0d] p-6 sm:p-7 space-y-6 lg:sticky lg:top-28">
                <div className="border-b border-white/[0.08] pb-4 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold">
                    PROJECT SPECIFICATIONS
                  </span>
                  <span className="font-mono text-xs text-white/35">
                    /{item.id}
                  </span>
                </div>

                {/* Verticals */}
                <div className="space-y-2.5">
                  <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1]">
                    INDUSTRY VERTICALS
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.verticals.map((v) => (
                      <span
                        key={v}
                        className="font-mono text-xs px-2.5 py-1 rounded-md border border-white/[0.1] bg-white/[0.03] text-white/85"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expertise */}
                <div className="space-y-2.5">
                  <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1]">
                    ARMIA EXPERTISE
                  </div>
                  <ul className="space-y-1.5">
                    {item.expertise.map((exp) => (
                      <li
                        key={exp}
                        className="font-sans text-sm text-white/85 flex items-center gap-2"
                      >
                        <span className="text-brand-accent font-mono">+</span>
                        <span>{exp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology Stack */}
                <div className="space-y-2.5">
                  <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1]">
                    TECHNOLOGY STACK
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2.5 py-1 rounded-md bg-brand-accent/10 border border-brand-accent/25 text-brand-accent font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  <a
                    href="#contact"
                    className="w-full inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors"
                  >
                    <span>BUILD SOMETHING SIMILAR</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          4. PREVIOUS / NEXT PROJECT NAVIGATION
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="project-nav"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <Link
                href={`/portfolio/${prevItem.slug}`}
                className="group rounded-2xl border border-white/[0.09] hover:border-brand-accent/45 bg-[#0d0d0d] p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="min-w-0">
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-white/45 flex items-center gap-1.5 mb-1.5">
                    <ArrowLeft className="w-3.5 h-3.5 text-brand-accent transition-transform group-hover:-translate-x-1" />
                    <span>PREVIOUS PROJECT</span>
                  </div>
                  <div className="font-sans text-lg sm:text-xl font-medium text-white group-hover:text-brand-accent transition-colors truncate">
                    {prevItem.title}
                  </div>
                  <div className="font-mono text-xs text-[#5a5a5a] dark:text-[#a2a2a1] truncate mt-0.5">
                    {prevItem.shortDesc}
                  </div>
                </div>
                <span className="font-mono text-xs text-white/30 shrink-0">
                  /{prevItem.id}
                </span>
              </Link>

              <Link
                href={`/portfolio/${nextItem.slug}`}
                className="group rounded-2xl border border-white/[0.09] hover:border-brand-accent/45 bg-[#0d0d0d] p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors text-right"
              >
                <span className="font-mono text-xs text-white/30 shrink-0">
                  /{nextItem.id}
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-white/45 flex items-center justify-end gap-1.5 mb-1.5">
                    <span>NEXT PROJECT</span>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-accent transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="font-sans text-lg sm:text-xl font-medium text-white group-hover:text-brand-accent transition-colors truncate">
                    {nextItem.title}
                  </div>
                  <div className="font-mono text-xs text-[#5a5a5a] dark:text-[#a2a2a1] truncate mt-0.5">
                    {nextItem.shortDesc}
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          FULLSCREEN SCREENSHOT LIGHTBOX
      ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxSrc(null)}
            data-lenis-prevent
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${item.title} screenshot preview`}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close screenshot preview"
              className="fixed top-5 right-5 z-50 w-10 h-10 rounded-full bg-white/10 hover:bg-brand-accent border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl max-h-[85vh] aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 bg-[#0b0c10]"
            >
              <Image
                src={lightboxSrc}
                alt={`${item.title} expanded screenshot`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

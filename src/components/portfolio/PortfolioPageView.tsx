"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Search,
  X,
  ChevronDown,
  Layers,
} from "lucide-react";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useSmoothScroll } from "@/components/parallax/SmoothScrollProvider";
import { EASE_CUSTOM, VIEWPORT_ONCE } from "@/lib/motion";
import {
  PORTFOLIO_HERO,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_TECH_FILTERS,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolio";

const INITIAL_VISIBLE_COUNT = 12;

export function PortfolioPageView() {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("All");
  const [selectedTech, setSelectedTech] = useState<string>("All Stacks");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);
  const { lenis } = useSmoothScroll();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearchAndTech = useCallback(
    (item: PortfolioItem) => {
      const techMatch =
        selectedTech === "All Stacks" ||
        item.tags.some(
          (t) =>
            t.toLowerCase() === selectedTech.toLowerCase() ||
            t.toLowerCase().includes(selectedTech.toLowerCase())
        );
      if (!techMatch) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        item.title,
        item.shortDesc,
        item.category,
        item.overview,
        ...item.verticals,
        ...item.expertise,
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    },
    [selectedTech, normalizedQuery]
  );

  const filteredItems = useMemo(() => {
    return PORTFOLIO_ITEMS.filter(
      (item) =>
        (selectedCategory === "All" || item.category === selectedCategory) &&
        matchesSearchAndTech(item)
    );
  }, [selectedCategory, matchesSearchAndTech]);

  const isFiltered =
    selectedCategory !== "All" ||
    selectedTech !== "All Stacks" ||
    normalizedQuery.length > 0;

  const visibleItems =
    isFiltered || showAll
      ? filteredItems
      : filteredItems.slice(0, INITIAL_VISIBLE_COUNT);

  const getCategoryCount = (cat: PortfolioCategory) =>
    PORTFOLIO_ITEMS.filter(
      (it) => (cat === "All" || it.category === cat) && matchesSearchAndTech(it)
    ).length;

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [activeProject, lenis]);

  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Architectural Background Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. PORTFOLIO HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="portfolio-hero"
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
                <span className="text-brand-accent font-semibold">PORTFOLIO</span>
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
              <SectionEyebrow number="01" label={PORTFOLIO_HERO.eyebrow} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_CUSTOM }}
                className="lg:col-span-6"
              >
                <h1 className="font-sans text-[clamp(2.1rem,4.4vw,4.2rem)] font-light tracking-[-0.035em] leading-[1.03] text-white">
                  {PORTFOLIO_HERO.headlineTop}{" "}
                  <span className="block font-normal text-brand-accent">
                    {PORTFOLIO_HERO.headlineAccent}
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
                  {PORTFOLIO_HERO.summary}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2.5 h-[44px] px-5 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,90,0,0.3)]"
                  >
                    <span>EXPLORE CASE STUDIES</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 h-[44px] px-5 rounded-full border border-white/[0.15] hover:border-brand-accent/60 text-white hover:text-brand-accent font-mono text-xs tracking-[0.12em] uppercase font-medium transition-colors"
                  >
                    <span>DISCUSS A PROJECT</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. PORTFOLIO SHOWCASE (FILTERS + SEARCH + 2-COLUMN PROJECT GALLERY)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="portfolio-showcase"
        data-theme="section"
        className="relative z-10 w-full py-10 sm:py-14 md:py-16 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            {/* Filter Controls Bar */}
            <div className="space-y-5 mb-8 sm:mb-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <SectionEyebrow
                    number="02"
                    label="PROJECT DIRECTORY"
                    className="!mb-0"
                  />
                  <span className="font-mono text-xs tracking-[0.12em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1]">
                    &bull; {String(filteredItems.length).padStart(2, "0")}{" "}
                    {filteredItems.length === 1 ? "PROJECT" : "PROJECTS"}
                  </span>
                </div>

                {/* Search + Stack Selector */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative w-full sm:w-[270px] md:w-[300px]">
                    <label htmlFor="portfolio-search" className="sr-only">
                      Search projects by name, vertical, or technology
                    </label>
                    <Search
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-accent"
                    />
                    <input
                      id="portfolio-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search project or domain..."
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

                  {/* Stack Filter Select */}
                  <div className="relative flex items-center">
                    <label htmlFor="portfolio-tech-filter" className="sr-only">
                      Filter by technology stack
                    </label>
                    <Layers
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 w-3.5 h-3.5 text-brand-accent"
                    />
                    <select
                      id="portfolio-tech-filter"
                      value={selectedTech}
                      onChange={(e) => setSelectedTech(e.target.value)}
                      className="appearance-none h-[42px] pl-9 pr-9 rounded-full bg-[#0d0d0d] border border-white/[0.12] focus:border-brand-accent font-mono text-xs tracking-[0.08em] uppercase text-[#111111] dark:text-white focus:outline-none cursor-pointer transition-colors"
                    >
                      {PORTFOLIO_TECH_FILTERS.map((tech) => (
                        <option
                          key={tech}
                          value={tech}
                          className="bg-[#121212] text-white"
                        >
                          {tech}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 w-3.5 h-3.5 text-[#5a5a5a] dark:text-white/60"
                    />
                  </div>
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter portfolio by category"
                className="flex flex-wrap items-center gap-2"
              >
                {PORTFOLIO_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  const count = getCategoryCount(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-xs tracking-[0.08em] uppercase transition-all duration-200 cursor-pointer border ${
                        active
                          ? "bg-brand-accent border-brand-accent text-white shadow-[0_0_16px_rgba(255,90,0,0.3)]"
                          : "bg-white/[0.03] border-white/[0.1] text-white/75 hover:border-brand-accent/45 hover:text-white"
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`text-[11px] font-semibold ${
                          active ? "text-white/90" : "text-brand-accent"
                        }`}
                      >
                        {String(count).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 1-Per-Row Horizontal Showcase Cards (65% Visual / 35% Editorial) */}
            {visibleItems.length > 0 ? (
              <>
                <div className="space-y-7 lg:space-y-9">
                  {visibleItems.map((item, idx) => (
                    <motion.article
                      key={item.slug}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.45,
                        delay: (idx % 4) * 0.04,
                        ease: EASE_CUSTOM,
                      }}
                      className="group rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#0d0d0d] overflow-hidden flex flex-col lg:flex-row lg:h-[440px] xl:h-[470px] transition-all duration-300 hover:border-brand-accent/45"
                    >
                      {/* Left Visual Mockup Stage (Locked 65%) */}
                      <Link
                        href={`/portfolio/${item.slug}`}
                        aria-label={`Open project view page for ${item.title}`}
                        className="relative w-full aspect-[4/3] lg:aspect-auto lg:w-[65%] lg:h-full shrink-0 bg-[#121318] overflow-hidden block text-left"
                      >
                        <Image
                          src={item.image}
                          alt={`${item.title} — ${item.shortDesc}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 52vw"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                        />

                        {/* Subtle Vignette + Smooth Seam Feathering */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15" />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-28 xl:w-40 portfolio-seam-right z-10"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none lg:hidden absolute inset-x-0 bottom-0 h-20 portfolio-seam-bottom z-10"
                        />

                        {/* Top Category Pill */}
                        <div className="absolute top-4 left-4 z-20 pointer-events-none">
                          <span className="font-mono text-[11px] tracking-[0.12em] uppercase px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-white/95 border border-white/15">
                            {item.category}
                          </span>
                        </div>
                      </Link>

                      {/* Right Editorial Details Panel (Locked 35%) */}
                      <div className="flex-1 min-w-0 p-6 sm:p-7 xl:p-8 flex flex-col justify-between gap-4">
                        <div className="space-y-3 min-w-0">
                          <div className="flex items-center justify-between gap-3 min-w-0">
                            <span className="font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold truncate">
                              {item.verticals.slice(0, 2).join(" • ")}
                            </span>
                            <span className="font-mono text-xs text-white/35 shrink-0">
                              /{item.id}
                            </span>
                          </div>

                          <div className="min-w-0">
                            <Link
                              href={`/portfolio/${item.slug}`}
                              className="block text-left group/title w-full"
                            >
                              <h3 className="font-sans text-xl xl:text-[26px] font-light tracking-[-0.02em] leading-[1.18] text-white group-hover/title:text-brand-accent transition-colors line-clamp-2">
                                {item.title}
                              </h3>
                            </Link>
                            <p className="font-mono text-xs sm:text-[13px] text-white/60 mt-1.5 tracking-wide truncate">
                              {item.shortDesc}
                            </p>
                          </div>

                          <p className="font-sans text-sm xl:text-[15px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.65] line-clamp-3 xl:line-clamp-4">
                            {item.overview}
                          </p>
                        </div>

                        <div className="space-y-4">
                          {/* Tech Stack Pills */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            {item.tags.slice(0, 4).map((tag) => (
                              <span
                                key={tag}
                                className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-white/[0.09] bg-white/[0.03] text-white/80"
                              >
                                {tag}
                              </span>
                            ))}
                            {item.tags.length > 4 && (
                              <span className="font-mono text-[11px] px-2 py-1 text-brand-accent font-semibold">
                                +{item.tags.length - 4}
                              </span>
                            )}
                          </div>

                          {/* Card Footer Actions */}
                          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                            <Link
                              href={`/portfolio/${item.slug}`}
                              className="inline-flex items-center gap-2 h-[40px] px-4 rounded-full bg-brand-accent/12 hover:bg-brand-accent border border-brand-accent/35 hover:border-brand-accent font-mono text-xs tracking-[0.12em] uppercase text-brand-accent hover:text-white font-semibold transition-all duration-200"
                            >
                              <span>VIEW PROJECT</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>

                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setActiveProject(item)}
                                className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.12em] uppercase text-white/65 hover:text-brand-accent transition-colors cursor-pointer"
                              >
                                <span>QUICK SPECS</span>
                              </button>

                              {item.caseStudyHref && (
                                <Link
                                  href={item.caseStudyHref}
                                  className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.12em] uppercase text-white/80 hover:text-brand-accent transition-colors"
                                >
                                  <span>CASE STUDY</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>

                {/* Show All / Collapse Toggle when unfiltered */}
                {!isFiltered && filteredItems.length > INITIAL_VISIBLE_COUNT && (
                  <div className="mt-10 sm:mt-12 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAll((v) => !v)}
                      className="inline-flex items-center gap-3 h-[48px] px-7 rounded-full border border-white/[0.15] hover:border-brand-accent/60 bg-[#0d0d0d] text-white hover:text-brand-accent font-mono text-xs sm:text-sm tracking-[0.12em] uppercase font-medium transition-colors cursor-pointer"
                    >
                      <span>
                        {showAll
                          ? "SHOW FEATURED 12"
                          : `LOAD ALL ${filteredItems.length} PROJECTS`}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-brand-accent transition-transform duration-300 ${
                          showAll ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-2xl border border-white/[0.09] bg-[#0d0d0d] p-8 sm:p-12 text-center space-y-4">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold">
                  NO MATCHING PROJECTS
                </div>
                <h3 className="font-sans text-xl sm:text-2xl font-light text-white">
                  No portfolio entries matched your current filter criteria.
                </h3>
                <p className="font-sans text-sm sm:text-base text-[#5a5a5a] dark:text-[#a2a2a1] max-w-lg mx-auto leading-relaxed">
                  Reset the search keyword, stack filter, or category tab to browse all 24 featured Armia builds.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedTech("All Stacks");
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

      {/* ═════════════════════════════════════════════════════════════════════
          3. PORTFOLIO CTA BAND
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="portfolio-cta"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[#0d0d0d] border border-white/[0.1] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold mb-2">
                  START YOUR NEXT BUILD
                </div>
                <h2 className="font-sans text-2xl sm:text-3xl font-light text-white tracking-tight mb-2">
                  Ready to engineer your next platform?
                </h2>
                <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] max-w-2xl leading-relaxed">
                  Share your product goals below for a free technical consultation with our Chicago and Kochi architecture leads.
                </p>
              </div>

              <a
                href="#contact"
                className="group inline-flex items-center justify-between gap-4 bg-brand-accent hover:bg-[#ff4500] text-white h-[48px] sm:h-[52px] px-6 sm:px-7 rounded-full font-mono text-xs sm:text-sm tracking-[0.12em] uppercase font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,90,0,0.35)] shrink-0 w-full lg:w-auto"
              >
                <span>START A PROJECT</span>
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

      {/* ═════════════════════════════════════════════════════════════════════
          PROJECT SPOTLIGHT MODAL
      ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            data-lenis-prevent
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
          >
            <motion.div
              data-theme="dark"
              data-lenis-prevent
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE_CUSTOM }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl sm:rounded-3xl bg-[#0e0e0e] border border-white/15 overflow-hidden text-white shadow-2xl max-h-[90vh] flex flex-col"
              style={{ backgroundColor: "#0e0e0e", color: "#ffffff" }}
            >
              {/* Fixed Modal Top Bar */}
              <div className="shrink-0 z-20 flex items-center justify-between gap-4 px-5 py-4 sm:px-7 bg-[#0e0e0e] border-b border-white/10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold">
                    /{activeProject.id} &bull; {activeProject.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-7 md:p-8 space-y-7"
              >
                {/* Visual + Title Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  <div className="lg:col-span-6 relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 bg-[#14151b]">
                    <Image
                      src={activeProject.image}
                      alt={activeProject.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <div>
                      <h3
                        id="portfolio-modal-title"
                        className="font-sans text-2xl sm:text-3xl font-normal text-white tracking-tight"
                      >
                        {activeProject.title}
                      </h3>
                      <p className="font-mono text-xs sm:text-sm text-brand-accent mt-1.5">
                        {activeProject.shortDesc}
                      </p>
                    </div>

                    <p className="font-sans text-sm sm:text-base text-white/80 leading-[1.7]">
                      {activeProject.overview}
                    </p>

                    <div className="space-y-2 pt-1">
                      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                        TECHNOLOGY STACK
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 text-white/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Architecture & Key Features */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5 border-t border-white/10">
                  <div className="lg:col-span-7 space-y-2.5">
                    <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold">
                      PLATFORM ARCHITECTURE
                    </div>
                    <p className="font-sans text-sm sm:text-[15px] text-white/75 leading-[1.75]">
                      {activeProject.description}
                    </p>
                  </div>

                  {activeProject.features.length > 0 && (
                    <div className="lg:col-span-5 space-y-2.5">
                      <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold">
                        KEY CAPABILITIES
                      </div>
                      <ul className="space-y-2">
                        {activeProject.features.map((feat) => (
                          <li
                            key={feat}
                            className="font-sans text-sm text-white/85 flex items-start gap-2"
                          >
                            <span className="text-brand-accent font-mono font-bold">
                              +
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Modal Action Footer */}
                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="font-mono text-xs text-white/55">
                    VERTICALS: {activeProject.verticals.join(", ")}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/portfolio/${activeProject.slug}`}
                      onClick={() => setActiveProject(null)}
                      className="inline-flex items-center gap-2 h-[42px] px-5 rounded-full border border-white/20 hover:border-brand-accent text-white hover:text-brand-accent font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors"
                    >
                      <span>FULL PROJECT PAGE</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    {activeProject.caseStudyHref && (
                      <Link
                        href={activeProject.caseStudyHref}
                        className="inline-flex items-center gap-2 h-[42px] px-5 rounded-full border border-brand-accent/60 text-brand-accent hover:bg-brand-accent hover:text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors"
                      >
                        <span>READ CASE STUDY</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    <a
                      href="#contact"
                      onClick={() => setActiveProject(null)}
                      className="inline-flex items-center gap-2 h-[42px] px-5 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors"
                    >
                      <span>BUILD SIMILAR PLATFORM</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

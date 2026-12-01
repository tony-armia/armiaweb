"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Brain,
  Code2,
  Compass,
  Database,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Workflow,
} from "lucide-react";
import { EASE_CUSTOM, VIEWPORT_ONCE } from "@/lib/motion";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { TechStackIcon } from "@/components/technology/TechStackIcon";
import {
  PROPRIETARY_ACCELERATORS,
  TECH_CATEGORIES,
  TECH_PRINCIPLES,
  TECHNOLOGY_HERO,
  TechCategoryId,
  TechPrinciple,
} from "@/data/technology";

const CATEGORY_ICONS: Record<TechCategoryId, React.ElementType> = {
  frontend: Globe,
  backend: Code2,
  mobile: Smartphone,
  databases: Database,
  "ai-iot": Brain,
  "cloud-devops": Server,
  "commerce-cms": ShoppingBag,
};

const PRINCIPLE_ICONS: Record<TechPrinciple["iconKey"], React.ElementType> = {
  fit: Compass,
  maintain: Layers,
  security: ShieldCheck,
  integration: Workflow,
};

export function TechnologyPageView() {
  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Architectural Background Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. TECHNOLOGY HERO & STACK OVERVIEW STRIP
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="technology-hero"
        data-theme="section"
        className="relative z-10 w-full pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-14 border-b border-white/[0.08]"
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
                <span className="text-brand-accent font-semibold">TECHNOLOGY</span>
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
              <SectionEyebrow number="01" label={TECHNOLOGY_HERO.eyebrow} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_CUSTOM }}
                className="lg:col-span-6"
              >
                <h1 className="font-sans text-[clamp(2.1rem,4.4vw,4.2rem)] font-light tracking-[-0.035em] leading-[1.03] text-white">
                  {TECHNOLOGY_HERO.headlineTop}{" "}
                  <span className="block font-normal text-brand-accent">
                    {TECHNOLOGY_HERO.headlineAccent}
                  </span>
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: EASE_CUSTOM }}
                className="lg:col-span-6 pt-1"
              >
                <p className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.75] max-w-xl">
                  {TECHNOLOGY_HERO.summary}
                </p>
              </motion.div>
            </div>

            {/* Highlighted 3-Column Capabilities Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE_CUSTOM }}
              className="mt-8 sm:mt-10 rounded-2xl border border-white/[0.1] bg-[#0d0d0d] overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
                {TECHNOLOGY_HERO.stats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className="px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-sans text-xl sm:text-2xl font-medium tracking-tight text-brand-accent leading-none">
                        {stat.value}
                      </div>
                      <div className="font-mono text-xs tracking-[0.12em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1] mt-2">
                        {stat.label}
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-white/25 tracking-widest shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. COMPLETE TECHNOLOGY STACK DIRECTORY (All 7 Domains Together)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="technology-directory"
        data-theme="section"
        className="relative z-10 w-full py-10 sm:py-12 md:py-14 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
                <SectionEyebrow number="02" label="SUPPORTED STACKS" className="!mb-0" />
                <span className="font-mono text-xs sm:text-sm tracking-[0.14em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1]">
                  07 CORE DOMAINS
                </span>
              </div>

              {/* Technology Domain Cards (All Visible Together — Reference Glowing Wave Style) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
                {TECH_CATEGORIES.map((cat, idx) => {
                  const Icon = CATEGORY_ICONS[cat.id];
                  const isLastOdd = idx === TECH_CATEGORIES.length - 1 && TECH_CATEGORIES.length % 2 === 1;
                  return (
                    <motion.div
                      key={cat.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_CUSTOM }}
                      data-theme="dark"
                      style={{
                        backgroundColor: "#090a0f",
                        borderColor: `${cat.accentHex}38`,
                      }}
                      className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group shadow-2xl ${isLastOdd ? "lg:col-span-2" : ""
                        }`}
                    >
                      {/* 40% Opacity Abstract Wave Background Image */}
                      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
                        <Image
                          src={cat.bgImage}
                          alt=""
                          fill
                          sizes={isLastOdd ? "(max-width: 1024px) 100vw, 78vw" : "(max-width: 1024px) 100vw, 39vw"}
                          className="object-cover object-right-bottom opacity-40 transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        {/* Soft Readability Scrim */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#090a0f]/92 via-[#090a0f]/60 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#090a0f]/55 via-transparent to-[#090a0f]/80" />
                      </div>

                      <div className="relative z-10">
                        {/* Header Row: Color-Matched Icon Badge + /01 Index */}
                        <div className="flex items-center justify-between mb-6">
                          <div
                            className="w-11 h-11 rounded-xl border flex items-center justify-center"
                            style={{
                              backgroundColor: `${cat.accentHex}18`,
                              borderColor: `${cat.accentHex}45`,
                              color: cat.accentHex,
                            }}
                          >
                            <Icon className="w-5 h-5" strokeWidth={1.75} />
                          </div>
                          <span
                            className="font-mono text-sm font-semibold tracking-wider"
                            style={{ color: cat.accentHex }}
                          >
                            /{cat.num}
                          </span>
                        </div>

                        <h3 className="font-sans text-xl sm:text-2xl font-medium text-white tracking-tight mb-1.5">
                          {cat.title}
                        </h3>
                        <p
                          className="font-sans text-sm sm:text-[15px] leading-relaxed mb-6 max-w-xl"
                          style={{ color: "rgba(255, 255, 255, 0.72)" }}
                        >
                          {cat.tagline}
                        </p>

                        {/* Supported Technologies Pills with Icons */}
                        <div className="flex flex-wrap gap-2.5">
                          {cat.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-2 font-sans text-xs sm:text-[13px] font-medium px-3 py-1.5 rounded-full border border-white/[0.12] bg-[#12141e]/85 text-white/95 backdrop-blur-md transition-colors duration-200 hover:border-white/30"
                            >
                              <TechStackIcon name={tech} />
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          3. PROPRIETARY ACCELERATORS (iScripts & Icarus)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="technology-accelerators"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-8 sm:mb-10">
              <div className="lg:col-span-7">
                <SectionEyebrow number="02" label="PROPRIETARY ACCELERATORS" className="!mb-3.5" />
                <h2 className="font-sans text-[clamp(1.85rem,3.4vw,3.2rem)] font-light tracking-[-0.03em] leading-[1.05] text-white">
                  Launch faster with{" "}
                  <span className="text-brand-accent font-normal">Armia frameworks.</span>
                </h2>
              </div>
              <p
                className="lg:col-span-5 lg:border-l lg:pl-7 pb-1 font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7]"
                style={{ borderColor: "var(--border)" }}
              >
                Beyond open-source stacks, our in-house product engines eliminate repetitive setup so teams move directly to custom features.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {PROPRIETARY_ACCELERATORS.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#0d0d0d] p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div>
                    <span className="inline-block font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold mb-3">
                      {item.badge}
                    </span>
                    <h3 className="font-sans text-2xl font-normal text-white tracking-tight mb-3">
                      {item.name}
                    </h3>
                    <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7]">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08]">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.1em] text-brand-accent hover:opacity-80 transition-opacity group"
                    >
                      <span>{item.cta}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          4. ARCHITECTURE PRINCIPLES & CTA STRIP
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="technology-principles"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%] space-y-10 sm:space-y-12">
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-8">
                <div className="lg:col-span-6">
                  <h2 className="font-sans text-[clamp(1.85rem,3.4vw,3.1rem)] font-light tracking-[-0.03em] leading-[1.06] text-white">
                    Practical architecture{" "}
                    <span className="text-brand-accent font-normal">over passing trends.</span>
                  </h2>
                </div>
                <p className="lg:col-span-6 font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7] max-w-xl">
                  Every language, database, and cloud tool we adopt is evaluated for reliability, hiring longevity, security, and total operating cost.
                </p>
              </div>

              <div className="rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#0d0d0d] overflow-hidden">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                  {TECH_PRINCIPLES.map((item, idx) => {
                    const Icon = PRINCIPLE_ICONS[item.iconKey];
                    return (
                      <div
                        key={item.title}
                        className={`p-6 sm:p-7 border-white/[0.08] ${idx < 3 ? "border-b lg:border-b-0 lg:border-r" : ""
                          } ${idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0 lg:border-r"} ${idx === 2 ? "sm:border-b-0" : ""
                          } ${idx === 3 ? "lg:border-r-0" : ""}`}
                      >
                        <Icon className="w-5 h-5 text-brand-accent mb-5" strokeWidth={1.75} />
                        <h3 className="font-sans text-lg sm:text-xl font-medium text-white mb-2.5 tracking-tight">
                          {item.title}
                        </h3>
                        <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Consultation Strip */}
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[#0d0d0d] border border-black/[0.08] dark:border-white/[0.12] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold mb-2">
                  ARCHITECTURE CONSULTATION
                </div>
                <h2 className="font-sans text-2xl sm:text-3xl font-light text-white tracking-tight mb-2">
                  Need help choosing the right stack for your product?
                </h2>
                <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] max-w-2xl leading-relaxed">
                  Share your technical goals below and our architects will recommend a scalable, maintainable foundation.
                </p>
              </div>

              <a
                href="#contact"
                className="group inline-flex items-center justify-between gap-4 bg-brand-accent hover:bg-[#ff4500] text-white h-[48px] sm:h-[52px] px-6 sm:px-7 rounded-full font-mono text-xs sm:text-sm tracking-[0.12em] uppercase font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,90,0,0.35)] shrink-0 w-full lg:w-auto"
              >
                <span>DISCUSS YOUR STACK</span>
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

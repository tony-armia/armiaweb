"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Flame,
  Globe,
  Lock,
  MapPin,
  Network,
  ShieldCheck,
  Sparkles,
  Wifi,
  Wind,
  Zap,
} from "lucide-react";
import { EASE_CUSTOM, VIEWPORT_ONCE } from "@/lib/motion";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  COMPANY_DIVISIONS,
  COMPANY_HERO,
  COMPANY_INFRASTRUCTURE,
  COMPANY_MANAGEMENT,
  COMPANY_NAV_TABS,
  COMPANY_PRINCIPLES,
  COMPANY_STORY,
  CompanyDivision,
  CompanyPrinciple,
  InfrastructureFeature,
} from "@/data/company";

const DIVISION_LOGOS: Record<
  string,
  {
    src: string;
    darkSrc: string;
    alt: string;
    width: number;
    height: number;
    sizeClass: string;
  }
> = {
  "armia-systems": {
    src: "/images/company/armia-logo.png",
    darkSrc: "/images/company/armia-logo-dark.png",
    alt: "Armia Systems Logo",
    width: 497,
    height: 171,
    sizeClass: "h-9 sm:h-10",
  },
  iscripts: {
    src: "/images/company/iscripts-logo.png",
    darkSrc: "/images/company/iscripts-logo-dark.png",
    alt: "iScripts Logo",
    width: 473,
    height: 151,
    sizeClass: "h-8 sm:h-9",
  },
  supportpro: {
    src: "/images/company/supportpro-logo.png",
    darkSrc: "/images/company/supportpro-logo-dark.png",
    alt: "SupportPRO Logo",
    width: 401,
    height: 221,
    sizeClass: "h-11 sm:h-12",
  },
};

const PRINCIPLE_ICONS: Record<CompanyPrinciple["iconKey"], React.ElementType> = {
  hybrid: Globe,
  quality: ShieldCheck,
  ownership: Lock,
  innovation: Sparkles,
};

const INFRA_ICONS: Record<InfrastructureFeature["iconKey"], React.ElementType> = {
  bms: Building2,
  bandwidth: Wifi,
  power: Zap,
  network: Network,
  climate: Wind,
  safety: Flame,
};

export function CompanyPageView() {
  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Architectural Background Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. COMPANY HERO, CREDENTIALS & 4-PILLAR SUB-NAVIGATION
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="company-hero"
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
                <span className="text-brand-accent font-semibold">COMPANY</span>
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
              <SectionEyebrow number="01" label={COMPANY_HERO.eyebrow} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_CUSTOM }}
                className="lg:col-span-6"
              >
                <h1 className="font-sans text-[clamp(2.1rem,4.4vw,4.2rem)] font-light tracking-[-0.035em] leading-[1.03] text-white">
                  {COMPANY_HERO.headlineTop}{" "}
                  <span className="block font-normal text-brand-accent">
                    {COMPANY_HERO.headlineAccent}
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
                  {COMPANY_HERO.summary}
                </p>
              </motion.div>
            </div>

            {/* Highlighted 3-Column Credibility Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE_CUSTOM }}
              className="live-border-card mt-8 sm:mt-10 rounded-2xl bg-[#0d0d0d] overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
                {COMPANY_HERO.stats.map((stat, idx) => (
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

            {/* 4-Pillar Quick Navigation Strip (Overview • Vision • Infrastructure • Management Team) */}
            <motion.nav
              aria-label="Company sections"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26, ease: EASE_CUSTOM }}
              className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3"
            >
              {COMPANY_NAV_TABS.map((tab) => (
                <a
                  key={tab.href}
                  href={tab.href}
                  className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-[#0d0d0d] hover:border-brand-accent/60 transition-[border-color,background-color] duration-200 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-semibold text-brand-accent shrink-0">
                      {tab.num}
                    </span>
                    <span className="font-mono text-xs sm:text-[13px] tracking-[0.08em] uppercase text-neutral-800 dark:text-white/85 group-hover:text-brand-accent transition-colors truncate">
                      {tab.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 dark:text-white/40 group-hover:text-brand-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </motion.nav>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. OVERVIEW & THREE CORE BUSINESS DIVISIONS (Armia • iScripts • SupportPRO)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="company-overview"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 md:py-20 border-b border-white/[0.08] scroll-mt-24"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-8 sm:mb-12">
              <div className="lg:col-span-7">
                <SectionEyebrow number="02" label="OVERVIEW • BUSINESS ECOSYSTEM" className="!mb-3.5" />
                <h2 className="font-sans text-[clamp(1.9rem,3.5vw,3.4rem)] font-light tracking-[-0.03em] leading-[1.04] text-white">
                  Three divisions,{" "}
                  <span className="text-brand-accent font-normal">one engineering DNA.</span>
                </h2>
              </div>
              <p className="lg:col-span-5 lg:border-l lg:pl-7 pb-1 font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7]" style={{ borderColor: "var(--border)" }}>
                Whether you need bespoke software, a turnkey SaaS product, or 24/7 server operations, Armia brings three specialized divisions together under one roof.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
              {COMPANY_DIVISIONS.map((div: CompanyDivision, idx: number) => {
                const logo = DIVISION_LOGOS[div.id];
                return (
                  <motion.div
                    key={div.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_CUSTOM }}
                    className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.09] hover:border-brand-accent/45 bg-[#0d0d0d] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group"
                  >
                    {/* Subtle Top Hover Accent Hairline */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-brand-accent/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-brand-accent/[0.07] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-white/[0.08]">
                        {logo && (
                          <div className="h-12 flex items-center justify-start">
                            <Image
                              src={logo.src}
                              alt={logo.alt}
                              width={logo.width}
                              height={logo.height}
                              unoptimized
                              className={`block dark:hidden w-auto object-contain object-left ${logo.sizeClass}`}
                            />
                            <Image
                              src={logo.darkSrc}
                              alt={logo.alt}
                              width={logo.width}
                              height={logo.height}
                              unoptimized
                              className={`hidden dark:block w-auto object-contain object-left ${logo.sizeClass}`}
                            />
                          </div>
                        )}
                        <span className="px-2.5 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/25 font-mono text-xs font-semibold text-brand-accent tracking-wider shrink-0">
                          /{div.num}
                        </span>
                      </div>

                      <h3 className="font-sans text-2xl font-normal text-white group-hover:text-brand-accent transition-colors duration-300 tracking-tight mb-1.5">
                        {div.name}
                      </h3>
                      <p className="font-mono text-xs sm:text-[13px] tracking-wide text-brand-accent mb-4">
                        {div.role}
                      </p>
                      <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7] mb-6">
                        {div.description}
                      </p>

                      <ul className="space-y-2.5 mb-7">
                        {div.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="font-sans text-sm sm:text-[15px] text-white/80 flex items-start gap-2.5"
                          >
                            <span className="text-brand-accent font-mono font-semibold mt-0.5">+</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 pt-5 border-t border-white/[0.08]">
                      <Link
                        href={div.href}
                        className="inline-flex items-center justify-between w-full font-mono text-xs sm:text-sm uppercase tracking-[0.12em] text-brand-accent font-semibold group/link"
                      >
                        <span className="group-hover/link:opacity-80 transition-opacity">
                          {div.ctaLabel}
                        </span>
                        <span className="w-7 h-7 rounded-full border border-brand-accent/35 bg-brand-accent/10 group-hover/link:bg-brand-accent group-hover/link:border-brand-accent group-hover/link:text-white flex items-center justify-center transition-all duration-300">
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          3. CORPORATE VISION, PHILOSOPHY & OPERATING PRINCIPLES
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="company-vision"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 md:py-20 border-b border-white/[0.08] scroll-mt-24"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-10 sm:mb-14">
              {/* Left Protected Dark Image Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, ease: EASE_CUSTOM }}
                data-theme="dark"
                className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#0d0d0d] min-h-[360px] sm:min-h-[420px] flex flex-col justify-end p-6 sm:p-8"
                style={{ backgroundColor: "#0d0d0d" }}
              >
                <Image
                  src="/images/company-studio.jpg"
                  alt="Armia Systems Senior Engineering & Architecture Studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15 pointer-events-none" />

                <div className="relative z-10 space-y-2">
                  <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold">
                    <span className="h-2 w-2 rounded-full bg-brand-accent inline-block" />
                    <span>LEADERSHIP &amp; CULTURE</span>
                  </div>
                  <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed max-w-md">
                    {COMPANY_STORY.leadershipNote}
                  </p>
                </div>
              </motion.div>

              {/* Right Narrative: Vision, Culture & Verified Credentials */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_CUSTOM }}
                className="lg:col-span-7 flex flex-col justify-between space-y-8"
              >
                <div className="space-y-6">
                  <div>
                    <SectionEyebrow number="03" label={COMPANY_STORY.eyebrow} className="!mb-3" />
                    <h2 className="font-sans text-2xl sm:text-3xl font-light text-white tracking-tight mb-3">
                      {COMPANY_STORY.visionTitle}
                    </h2>
                    <p className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.75]">
                      {COMPANY_STORY.visionCopy}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/[0.08]">
                    <h3 className="font-sans text-xl sm:text-2xl font-light text-white tracking-tight mb-2.5">
                      {COMPANY_STORY.philosophyTitle}
                    </h3>
                    <p className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.75]">
                      {COMPANY_STORY.philosophyCopy}
                    </p>
                  </div>
                </div>

                {/* Quality & Certifications Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  {COMPANY_STORY.credentials.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/[0.09] bg-[#0d0d0d] p-4 sm:p-5"
                    >
                      <div className="font-mono text-xs tracking-[0.12em] uppercase text-brand-accent font-semibold mb-1">
                        {item.label}
                      </div>
                      <div className="font-sans text-base font-medium text-white">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Operating Principles 4-Column Band */}
            <div className="rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#0d0d0d] overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {COMPANY_PRINCIPLES.map((item, idx) => {
                  const Icon = PRINCIPLE_ICONS[item.iconKey];
                  return (
                    <div
                      key={item.title}
                      className={`p-6 sm:p-7 border-white/[0.08] ${
                        idx < 3 ? "border-b lg:border-b-0 lg:border-r" : ""
                      } ${idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0 lg:border-r"} ${
                        idx === 2 ? "sm:border-b-0" : ""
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
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          4. INFRASTRUCTURE (Infopark Kochi Offshore Development Center)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="company-infrastructure"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 md:py-20 border-b border-white/[0.08] scroll-mt-24"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-8 sm:mb-10">
              <div className="lg:col-span-7">
                <SectionEyebrow number="04" label={COMPANY_INFRASTRUCTURE.eyebrow} className="!mb-3.5" />
                <h2 className="font-sans text-[clamp(1.9rem,3.5vw,3.4rem)] font-light tracking-[-0.03em] leading-[1.04] text-white">
                  {COMPANY_INFRASTRUCTURE.headlineTop}{" "}
                  <span className="text-brand-accent font-normal">
                    {COMPANY_INFRASTRUCTURE.headlineAccent}
                  </span>
                </h2>
              </div>
              <p
                className="lg:col-span-5 lg:border-l lg:pl-7 pb-1 font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7]"
                style={{ borderColor: "var(--border)" }}
              >
                {COMPANY_INFRASTRUCTURE.summary}
              </p>
            </div>

            {/* Facility Highlight Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 sm:mb-8">
              {COMPANY_INFRASTRUCTURE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/[0.09] bg-[#0d0d0d] px-5 py-4 sm:px-6 sm:py-5"
                >
                  <div className="font-sans text-2xl sm:text-3xl font-light text-brand-accent tracking-tight">
                    {stat.value}
                  </div>
                  <div className="font-mono text-xs tracking-[0.12em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1] mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* 6 Enterprise Facility Specs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {COMPANY_INFRASTRUCTURE.features.map((feat, idx) => {
                const Icon = INFRA_ICONS[feat.iconKey];
                return (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_CUSTOM }}
                    className="rounded-2xl border border-white/[0.09] bg-[#0d0d0d] p-5 sm:p-6 hover:border-brand-accent/40 transition-colors duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-accent/10 border border-brand-accent/25 flex items-center justify-center text-brand-accent mb-4">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-sans text-lg font-medium text-white mb-2 tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-relaxed">
                      {feat.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          5. MANAGEMENT TEAM (Armia Systems Leadership)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="company-management"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 md:py-20 border-b border-white/[0.08] scroll-mt-24"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-8 sm:mb-12">
              <div className="lg:col-span-7">
                <SectionEyebrow number="05" label="MANAGEMENT TEAM" className="!mb-3.5" />
                <h2 className="font-sans text-[clamp(1.9rem,3.5vw,3.4rem)] font-light tracking-[-0.03em] leading-[1.04] text-white">
                  Leadership built on{" "}
                  <span className="text-brand-accent font-normal">experience &amp; execution.</span>
                </h2>
              </div>
              <p
                className="lg:col-span-5 lg:border-l lg:pl-7 pb-1 font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7]"
                style={{ borderColor: "var(--border)" }}
              >
                Experienced onshore and offshore leaders guiding product strategy, partnerships, and engineering delivery since 2003.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {COMPANY_MANAGEMENT.map((leader, idx) => (
                <motion.div
                  key={leader.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_CUSTOM }}
                  className="rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#0d0d0d] p-6 sm:p-7 flex flex-col justify-between hover:border-brand-accent/40 transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl overflow-hidden border border-white/15 bg-neutral-900 shrink-0">
                        <Image
                          src={leader.image}
                          alt={leader.name}
                          fill
                          sizes="72px"
                          className="object-cover object-top"
                        />
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] font-mono text-[11px] tracking-[0.08em] uppercase text-neutral-700 dark:text-white/70 shrink-0">
                        <MapPin className="w-3 h-3 text-brand-accent" />
                        <span>{leader.location}</span>
                      </span>
                    </div>

                    <h3 className="font-sans text-xl sm:text-2xl font-normal text-white tracking-tight mb-1">
                      {leader.name}
                    </h3>
                    <p className="font-mono text-xs sm:text-sm tracking-wide text-brand-accent mb-4">
                      {leader.role}
                    </p>
                    <p className="font-sans text-sm sm:text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7]">
                      {leader.bio}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          6. COMPACT PARTNER CTA STRIP (Office addresses render in FooterSection)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="company-cta"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[#0d0d0d] border border-black/[0.08] dark:border-white/[0.12] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold mb-2">
                  PARTNER WITH ARMIA
                </div>
                <h2 className="font-sans text-2xl sm:text-3xl font-light text-white tracking-tight mb-2">
                  Ready to discuss your next software initiative?
                </h2>
                <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] max-w-2xl leading-relaxed">
                  Share your roadmap in the contact form below or explore our custom services and turnkey platforms.
                </p>
              </div>

              <a
                href="#contact"
                className="group inline-flex items-center justify-between gap-4 bg-brand-accent hover:bg-[#ff4500] text-white h-[48px] sm:h-[52px] px-6 sm:px-7 rounded-full font-mono text-xs sm:text-sm tracking-[0.12em] uppercase font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,90,0,0.35)] shrink-0 w-full lg:w-auto"
              >
                <span>START A CONVERSATION</span>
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

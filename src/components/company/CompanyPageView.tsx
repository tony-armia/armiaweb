"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Code2,
  Globe,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { EASE_CUSTOM, VIEWPORT_ONCE } from "@/lib/motion";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  COMPANY_DIVISIONS,
  COMPANY_HERO,
  COMPANY_PRINCIPLES,
  COMPANY_STORY,
  CompanyDivision,
  CompanyPrinciple,
} from "@/data/company";

const DIVISION_ICONS: Record<string, React.ElementType> = {
  "armia-systems": Code2,
  iscripts: Layers,
  supportpro: Server,
};

const PRINCIPLE_ICONS: Record<CompanyPrinciple["iconKey"], React.ElementType> = {
  hybrid: Globe,
  quality: ShieldCheck,
  ownership: Lock,
  innovation: Sparkles,
};

export function CompanyPageView() {
  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Architectural Background Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. COMPANY HERO & KEY CREDENTIALS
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
                <span>BACK TO OVERVIEW</span>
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
              className="mt-8 sm:mt-10 rounded-2xl border border-white/[0.1] bg-[#0d0d0d] overflow-hidden"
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
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. VISION, PHILOSOPHY & LEADERSHIP SPLIT
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="company-vision"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 md:py-20 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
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
                    <SectionEyebrow number="02" label={COMPANY_STORY.eyebrow} className="!mb-3" />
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
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          3. THREE CORE BUSINESS DIVISIONS (Armia • iScripts • SupportPRO)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="company-divisions"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 md:py-20 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-8 sm:mb-12">
              <div className="lg:col-span-7">
                <SectionEyebrow number="03" label="BUSINESS ECOSYSTEM" className="!mb-3.5" />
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
                const Icon = DIVISION_ICONS[div.id] ?? Building2;
                return (
                  <motion.div
                    key={div.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_CUSTOM }}
                    className="rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#0d0d0d] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 hover:border-brand-accent/40 group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-11 h-11 rounded-xl bg-brand-accent/10 border border-brand-accent/25 flex items-center justify-center text-brand-accent">
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </div>
                        <span className="font-mono text-sm font-semibold text-brand-accent tracking-wider">
                          /{div.num}
                        </span>
                      </div>

                      <h3 className="font-sans text-2xl font-normal text-white tracking-tight mb-1">
                        {div.name}
                      </h3>
                      <p className="font-mono text-xs sm:text-sm tracking-wide text-brand-accent mb-4">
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
                            <span className="text-brand-accent font-mono font-semibold">+</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 border-t border-white/[0.08]">
                      <Link
                        href={div.href}
                        className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.1em] text-brand-accent hover:opacity-80 transition-opacity group/link"
                      >
                        <span>{div.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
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
          4. OPERATING PRINCIPLES (4-COLUMN DIVIDED BAND)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="company-principles"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-8 sm:mb-10">
              <div className="lg:col-span-6">
                <h2 className="font-sans text-[clamp(1.85rem,3.4vw,3.1rem)] font-light tracking-[-0.03em] leading-[1.06] text-white">
                  Built for reliability{" "}
                  <span className="text-brand-accent font-normal">across timezones.</span>
                </h2>
              </div>
              <p className="lg:col-span-6 font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7] max-w-xl">
                Our hybrid structure keeps project communication close to your team while giving you direct capacity from senior engineers, QA analysts, and DevOps specialists.
              </p>
            </div>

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
          5. COMPACT PARTNER CTA STRIP (Office addresses render in FooterSection)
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

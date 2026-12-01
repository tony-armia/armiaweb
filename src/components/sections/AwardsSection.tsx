"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { fadeUp, VIEWPORT_ONCE, EASE_CUSTOM } from "@/lib/motion";

interface AwardItem {
  id: string;
  name: string;
  category: string;
  image: string;
  scale?: number;
}

const AWARDS_5X2: AwardItem[] = [
  {
    id: "clutch",
    name: "Clutch Global",
    category: "Industry Recognition",
    image: "/images/awards/logo.png",
    scale: 1.25,
  },
  {
    id: "goodfirms",
    name: "GoodFirms Leader",
    category: "Global Certification",
    image: "/images/awards/logo-2.png",
    scale: 1.2,
  },
  {
    id: "designrush",
    name: "DesignRush Elite",
    category: "Excellence in Design",
    image: "/images/awards/logo-5.png",
    scale: 1.5,
  },
  {
    id: "manifest",
    name: "The Manifest",
    category: "Top Rated by Analysts",
    image: "/images/awards/logo-4.png",
    scale: 1.5,
  },
  {
    id: "topdevs",
    name: "Top Developers",
    category: "Community Choice",
    image: "/images/awards/logo-1.png",
    scale: 1.15,
  },
  {
    id: "techbehemoths",
    name: "TechBehemoths",
    category: "Market Leadership",
    image: "/images/awards/logo-3.png",
    scale: 1.15,
  },
  {
    id: "upcity",
    name: "UpCity Excellence",
    category: "Trusted Partner",
    image: "/images/awards/logo-6.png",
    scale: 1.3,
  },
  {
    id: "topapp",
    name: "Top App Firms",
    category: "Mobile & Cloud Pods",
    image: "/images/awards/logo-7.png",
    scale: 1.3,
  },
  {
    id: "softwareworld",
    name: "Software World",
    category: "Product Innovation",
    image: "/images/awards/logo-8.png",
    scale: 1.25,
  },
  {
    id: "selectedfirm",
    name: "Selected Firm",
    category: "Trust & Compliance",
    image: "/images/awards/logo-9.png",
    scale: 1.15,
  },
];

function AwardBadgeCard({ award, index }: { award: AwardItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.4, delay: index * 0.03, ease: EASE_CUSTOM }}
      className="award-card group relative min-w-0 overflow-hidden rounded-xl sm:rounded-2xl border p-3.5 sm:p-4 lg:p-5 flex flex-col justify-between items-center text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1 min-h-[185px] sm:min-h-[205px]"
    >
      {/* ── Minimalist Clean Logo Display Area ── */}
      <div className="relative w-full h-16 sm:h-[74px] flex items-center justify-center overflow-hidden px-1">
        <div
          className="relative transition-transform duration-300 group-hover:-translate-y-1"
          style={{
            width: `${(award.scale || 1) * 100}%`,
            height: `${(award.scale || 1) * 100}%`,
          }}
        >
          <Image
            src={award.image}
            alt={award.name}
            fill
            unoptimized
            sizes="(max-width: 768px) 50vw, 240px"
            className="object-contain object-center drop-shadow-sm"
          />
        </div>
      </div>

      {/* Clean Typography Labels: Award Name + Category */}
      <div className="w-full min-w-0 pt-3 mt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
        <div className="award-title font-sans text-base font-semibold leading-snug break-words transition-colors">
          {award.name}
        </div>
        <div className="award-category font-mono text-xs sm:text-sm tracking-normal mt-1 leading-snug break-words text-[#666666] transition-colors">
          {award.category}
        </div>
      </div>
    </motion.div>
  );
}

export function AwardsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yHalo = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const rotateHalo = useTransform(scrollYProgress, [0, 1], [0, 35]);

  return (
    <section
      ref={sectionRef}
      id="awards"
      data-theme="section"
      className="relative z-20 w-full py-14 sm:py-16 md:py-20 select-none snap-section flex flex-col justify-center overflow-hidden min-h-[100svh] transition-colors duration-400"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)", borderTop: "1px solid var(--border)" }}
      aria-label="Awards and Industry Recognition"
    >
      {/* ── Background Subtle Planetary Orbital Halo (Top Right matching reference) ── */}
      <motion.div
        style={{ y: yHalo, rotate: rotateHalo }}
        className="pointer-events-none absolute -top-24 -right-24 w-[700px] h-[700px] will-change-transform"
        aria-hidden="true"
      >
        <div className="w-full h-full rounded-full border border-[#FF5A00]/15 bg-gradient-to-br from-[#FF5A00]/[0.05] via-transparent to-transparent blur-[80px]" />
        <div className="absolute top-24 right-24 w-[480px] h-[480px] rounded-full border border-[#FF5A00]/20 opacity-40" />
      </motion.div>

      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-[10.8%] relative z-10 flex flex-col justify-between h-full">

        {/* ── 1. Header Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-8 sm:mb-12">
          {/* Left Column: Eyebrow + Big Heading */}
          <div className="lg:col-span-7">
            <SectionEyebrow number="07" label="RECOGNITION" className="!mb-3.5" />
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_ONCE}
              className="font-sans text-[clamp(2.0rem,3.6vw,3.9rem)] font-light tracking-[-0.03em] leading-[0.98] text-left uppercase"
            >
              <span className="block" style={{ color: 'var(--foreground)' }}>AWARDS &amp;</span>
              <span className="block text-brand-accent font-normal">RECOGNITION.</span>
            </motion.h2>
          </div>

          {/* Right Column: Supporting Copy with Hairline Divider */}
          <div className="lg:col-span-5 lg:border-l lg:pl-7 pb-1" style={{ borderColor: 'var(--border)' }}>
            <p className="font-sans text-sm sm:text-base md:text-[17px] leading-[1.7] font-normal max-w-md" style={{ color: 'var(--foreground-muted)' }}>
              Global recognition for engineering excellence, product design, and enterprise software innovation across leading research and analyst platforms.
            </p>
          </div>
        </div>

        {/* ── 2. Main Content Showcase: [Journey Card + 6 Awards (3x2)] above [4 Awards (4x1)] ── */}
        <div className="space-y-3.5 sm:space-y-4 mb-10 sm:mb-12">

          {/* Top Bento Row: Left Journey Card (4 cols) + Right 6 Award Badges (8 cols, 3x2) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
            {/* ── Left Feature Card ("OUR JOURNEY") ── */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: EASE_CUSTOM }}
              style={{ backgroundColor: "#0a0a0d" }}
              data-theme="dark"
              className="lg:col-span-4 rounded-2xl md:rounded-3xl border border-[#FF5A00]/40 bg-[#0a0a0d] relative overflow-hidden p-6 sm:p-7 xl:p-8 flex flex-col justify-between shadow-[0_0_35px_rgba(255,90,0,0.14)] group"
            >
              {/* Dark Mountain Sunrise Artwork Background with Seamless Fade */}
              <div className="absolute inset-0 pointer-events-none select-none z-0">
                <Image
                  src="/images/mountain_sunrise_award.jpg"
                  alt="20+ Years Journey Dawn Peak"
                  fill
                  className="object-cover object-center opacity-50 mix-blend-screen transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/35" />
              </div>

              {/* Glowing Accent Border Highlight */}
              <div className="absolute inset-0 rounded-2xl md:rounded-3xl border border-white/10 pointer-events-none z-10" />

              {/* Card Content Top */}
              <div className="relative z-10">
                <span className="font-mono text-base tracking-[0.14em] text-[#FF5A00] uppercase font-semibold block mb-5">
                  OUR JOURNEY
                </span>

                <div className="font-sans text-5xl sm:text-6xl md:text-[68px] font-light text-[#FF5A00] leading-none tracking-tight mb-2">
                  20+
                </div>

                {/* Years of Excellence / Experience - Always White in Light & Dark Mode */}
                <div
                  className="font-mono text-base sm:text-[17px] tracking-[0.12em] uppercase font-semibold mb-4"
                  style={{ color: "#ffffff" }}
                >
                  YEARS OF EXCELLENCE
                </div>

                <p
                  className="font-sans text-base sm:text-[17px] leading-relaxed max-w-sm"
                  style={{ color: "rgba(255, 255, 255, 0.78)" }}
                >
                  Two decades of innovation, trusted by customers, partners and industry leaders worldwide.
                </p>
              </div>

              {/* Card Content Bottom */}
              <div className="relative z-10 pt-6 mt-8 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="font-mono text-base tracking-[0.12em] uppercase leading-snug">
                  <span style={{ color: "rgba(255, 255, 255, 0.55)" }}>BUILT FOR</span>
                  <br />
                  <span className="font-semibold" style={{ color: "rgba(255, 255, 255, 0.9)" }}>
                    A BRIGHTER TOMORROW
                  </span>
                </div>

                <Link
                  href="/company"
                  aria-label="Explore Armia Systems Company Overview"
                  className="w-12 h-12 rounded-full border border-[#FF5A00]/40 bg-[#FF5A00]/10 hover:bg-[#FF5A00] text-[#FF5A00] hover:text-white flex items-center justify-center transition-all duration-300 shadow-[0_0_12px_rgba(255,90,0,0.25)] group/arrow shrink-0"
                >
                  <span className="text-base font-semibold transition-transform duration-300 group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5">
                    ↗
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* ── Right 6 Award Badges (3x2 Grid) ── */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 items-stretch">
              {AWARDS_5X2.slice(0, 6).map((award, idx) => (
                <AwardBadgeCard key={award.id} award={award} index={idx} />
              ))}
            </div>
          </div>

          {/* ── Bottom Full-Width Row: Remaining 4 Award Badges ── */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 items-stretch">
            {AWARDS_5X2.slice(6, 10).map((award, idx) => (
              <AwardBadgeCard key={award.id} award={award} index={idx + 6} />
            ))}
          </div>

        </div>

        {/* ── 3. Bottom Ticker Strip ── */}
        <div className="pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left" style={{ borderColor: 'var(--border)' }}>
          <div className="font-mono text-sm sm:text-base tracking-normal" style={{ color: 'var(--foreground-subtle)' }}>
            Recognized by industry bodies, certification frameworks, and technology partners worldwide.
          </div>
          <div className="font-mono text-base tracking-[0.16em] uppercase font-semibold" style={{ color: 'var(--foreground-muted)' }}>
            ARMIA SYSTEMS
          </div>
        </div>

      </div>
    </section>
  );
}

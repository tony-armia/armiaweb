"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function EngineeringIntro() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yHeadline = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const yContent = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const yWatermark = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="about"
      data-theme="section"
      className="relative min-h-[90vh] md:min-h-screen w-full flex items-center py-20 sm:py-28 md:py-32 select-none overflow-hidden transition-colors duration-400"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
      aria-label="Who We Are"
    >
      {/* Background Parallax Subtle Radial Glow / Grid Ambient */}
      <motion.div
        style={{ y: yWatermark }}
        className="pointer-events-none absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-brand-accent/[0.03] blur-[120px]"
        aria-hidden="true"
      />

      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-[10.8%] grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center relative z-10">
        {/* ── Left Column: Giant Editorial Statement ── */}
        <motion.div style={{ y: yHeadline }} className="lg:col-span-7 will-change-transform">
          <h2 className="font-sans font-light text-[clamp(2.1rem,4.8vw,5.0rem)] leading-[1.08] tracking-[-0.02em]" style={{ color: 'var(--foreground)' }}>
            <span className="block">Technology with</span>
            <span className="block text-brand-accent font-normal tracking-[-0.02em]">
              purpose.
            </span>
            <span className="block">Engineering with</span>
            <span className="block text-brand-accent font-normal tracking-[-0.02em]">
              precision.
            </span>
          </h2>
        </motion.div>

        {/* ── Right Column: Metadata & Editorial Storytelling ── */}
        <motion.div style={{ y: yContent }} className="lg:col-span-5 flex flex-col justify-center will-change-transform">
          <div className="max-w-xl space-y-6 sm:space-y-8 text-base sm:text-[17px] leading-[1.75] sm:leading-[1.8] font-normal" style={{ color: 'var(--foreground-muted)' }}>
            {/* Top Metadata Row matching Elysium with standardized SectionEyebrow */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b text-xs sm:text-sm md:text-base tracking-[0.12em] uppercase" style={{ borderColor: 'var(--border)' }}>
              <SectionEyebrow number="02" label="WHO WE ARE" className="!mb-0" />
              <span className="font-mono tracking-[0.12em] text-xs sm:text-sm md:text-base flex items-center gap-2" style={{ color: 'var(--foreground-subtle)' }}>
                <span>USA</span>
                <span style={{ opacity: 0.4 }}>&bull;</span>
                <span>INDIA</span>
              </span>
            </div>

            <p style={{ color: 'var(--foreground)' }}>
              Armia Systems is a global technology company specializing in web and mobile application
              development, custom software engineering, and digital solutions. Since 2003, we have
              partnered with startups and enterprises to solve complex business challenges through
              technology. We combine thoughtful design, technical expertise, and collaborative
              development to build reliable, scalable software that evolves with your business.
            </p>

            <div>
              <Link
                href="/company"
                className="font-mono text-[11px] lg:text-xs xl:text-[13px] text-brand-accent tracking-[0.07em] lg:tracking-[0.09em] uppercase hover:opacity-75 transition-opacity inline-flex items-center gap-1.5 whitespace-nowrap group cursor-pointer w-fit"
              >
                <span>Discover Armia</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Floating Scroll-to-Top Indicator matching Elysium ── */}
      <div className="absolute bottom-8 right-6 sm:bottom-10 sm:right-10 md:bottom-12 md:right-14 z-20">
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm group cursor-pointer" style={{ border: '1px solid var(--border)', color: 'var(--foreground-muted)' }}
        >
          <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </section>
  );
}
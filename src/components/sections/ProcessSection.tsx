"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  Search,
  Layers,
  Map,
  LayoutTemplate,
  Network,
  MousePointer,
  Code2,
  RotateCw,
  GitBranch,
  ClipboardCheck,
  ShieldCheck,
  Gauge,
  Rocket,
  Activity,
  RefreshCw,
  ArrowRight,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// 5-Phase Delivery Framework Data
// ─────────────────────────────────────────────────────────────────────────────

interface FeatureItem {
  icon: React.ElementType;
  title: string;
  description: string;
}

interface PhaseData {
  id: string;
  num: string;
  label: string;
  title: string;
  description: string;
  features: FeatureItem[];
}

const PHASES: PhaseData[] = [
  {
    id: "01",
    num: "01",
    label: "Discovery",
    title: "Discovery & Strategy",
    description:
      "We understand your business, define project requirements and establish a clear roadmap aligned with your goals.",
    features: [
      {
        icon: Search,
        title: "Business Analysis",
        description: "Understand your objectives, challenges and opportunities.",
      },
      {
        icon: Layers,
        title: "Technical Assessment",
        description: "Identify the right technologies and technical requirements.",
      },
      {
        icon: Map,
        title: "Project Roadmap",
        description: "Define the scope, milestones and delivery strategy.",
      },
    ],
  },
  {
    id: "02",
    num: "02",
    label: "Design",
    title: "Design & Architecture",
    description:
      "We translate requirements into intuitive digital experiences and a scalable technical foundation.",
    features: [
      {
        icon: LayoutTemplate,
        title: "UI/UX Design",
        description: "Create intuitive, user-centered digital experiences.",
      },
      {
        icon: Network,
        title: "System Architecture",
        description: "Establish a secure and scalable software foundation.",
      },
      {
        icon: MousePointer,
        title: "Interactive Prototypes",
        description: "Validate ideas and user journeys before development.",
      },
    ],
  },
  {
    id: "03",
    num: "03",
    label: "Development",
    title: "Agile Development",
    description:
      "We bring your product to life through iterative development, continuous collaboration and modern engineering practices.",
    features: [
      {
        icon: Code2,
        title: "Software Engineering",
        description: "Build reliable, maintainable and scalable applications.",
      },
      {
        icon: RotateCw,
        title: "Agile Delivery",
        description: "Deliver in iterations with regular progress updates.",
      },
      {
        icon: GitBranch,
        title: "Continuous Integration",
        description: "Maintain code quality through testing and integration.",
      },
    ],
  },
  {
    id: "04",
    num: "04",
    label: "Testing",
    title: "Testing & Quality Assurance",
    description:
      "We evaluate functionality, usability, security and performance to prepare your product for a reliable launch.",
    features: [
      {
        icon: ClipboardCheck,
        title: "Functional Testing",
        description: "Validate features and identify issues before release.",
      },
      {
        icon: ShieldCheck,
        title: "Security Testing",
        description: "Identify vulnerabilities and strengthen application security.",
      },
      {
        icon: Gauge,
        title: "Performance Testing",
        description: "Evaluate speed, stability and scalability.",
      },
    ],
  },
  {
    id: "05",
    num: "05",
    label: "Launch",
    title: "Launch & Continuous Support",
    description:
      "We prepare your product for deployment and help it evolve as your business and technology needs change.",
    features: [
      {
        icon: Rocket,
        title: "Deployment",
        description: "Plan and manage a smooth product launch.",
      },
      {
        icon: Activity,
        title: "Performance Monitoring",
        description: "Monitor application health and performance as agreed.",
      },
      {
        icon: RefreshCw,
        title: "Ongoing Support",
        description: "Maintain, enhance and scale your software over time.",
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export function ProcessSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0); // Default to Phase 01 Discovery
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yCard = useTransform(scrollYProgress, [0, 1], [15, -15]);
  const yWave = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const activePhase = PHASES[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="process"
      data-theme="section"
      className="relative w-full select-none overflow-hidden transition-colors duration-400"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
      aria-label="Delivery Framework and Process"
    >
      {/* ── 1. Top Header Strip ── */}
      <div className="w-full py-8 sm:py-10 transition-colors duration-400" style={{ backgroundColor: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-[10.8%] grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-10">
          {/* Left: Standardized Section Indicator & Headline */}
          <div className="lg:col-span-7">
            <SectionEyebrow number="05" label="PROCESS" className="!mb-3" />
            <h2
              className="font-sans font-light text-[clamp(2.0rem,3.6vw,3.9rem)] tracking-[-0.03em] leading-[1.0] uppercase"
              style={{ color: "var(--foreground)" }}
            >
              DELIVERY{" "}
              <span className="text-brand-accent font-normal">FRAMEWORK.</span>
            </h2>
          </div>

          {/* Right: Supporting Copy */}
          <div className="lg:col-span-5 lg:border-l lg:pl-7 pb-1" style={{ borderColor: "var(--border)" }}>
            <p className="font-sans text-sm sm:text-base md:text-[17px] leading-[1.7] font-normal max-w-md" style={{ color: "var(--foreground-muted)" }}>
              Every engagement follows the same rigorous five-phase process &mdash; refined over 20+ years.
            </p>
          </div>
        </div>
      </div>

      {/* ── 2. Main Dark Showcase Body (Obsidian + Warm Bronze Fluid Lighting) ── */}
      <div className="relative w-full py-14 sm:py-20 lg:py-28 overflow-hidden">
        {/* Sweeping Architectural Bronze Wave Background (Dark Mode) */}
        <motion.div
          style={{ y: yWave, backgroundImage: "url('/images/delivery_bronze_wave.jpg')" }}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-25 mix-blend-screen bg-cover bg-center img-dark-mode will-change-transform"
        />

        {/* Sweeping Architectural Fluid Wave Background (Light Mode) */}
        <motion.div
          style={{ y: yWave, backgroundImage: "url('/images/process_fluid_wave_light.jpg')" }}
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-40 bg-cover bg-center img-light-mode will-change-transform"
        />

        {/* Soft white shade overlay above the fluid wave background in Light Mode for optimal contrast & readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-white/75 sm:bg-white/70 img-light-mode z-[1]"
        />

        {/* Subtle radial ambient glow */}
        <div
          aria-hidden="true"
          className="absolute bottom-10 left-10 w-[600px] h-[400px] bg-[#FF5A00]/[0.035] rounded-full blur-[160px] pointer-events-none"
        />

        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-[10.8%] relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          
          {/* ── Left Column: Phase Details & Interactive Timeline (7 cols) ── */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Phase Eyebrow */}
                <div className="flex items-center gap-2.5 mb-3.5">
                  <span className="w-4 h-[2px] bg-[#FF5A00] inline-block" />
                  <span className="font-mono text-xs sm:text-sm tracking-[0.14em] text-[#FF5A00] uppercase font-semibold">
                    PHASE {activePhase.num} / 05
                  </span>
                </div>

                {/* Phase Title */}
                <h3 className="font-sans text-2xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-tight text-white leading-[1.08] mb-4">
                  {activePhase.title}
                </h3>

                {/* Phase Description */}
                <p className="font-sans text-base sm:text-[17px] text-white/75 leading-[1.7] max-w-xl mb-10">
                  {activePhase.description}
                </p>

                {/* 3 Features Row matching Process Spec */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 mb-12">
                  {activePhase.features.map((feat, i) => {
                    const FeatIcon = feat.icon;
                    return (
                      <div
                        key={feat.title}
                        className={`flex flex-col gap-3.5 ${
                          i > 0 ? "sm:border-l sm:pl-6" : ""
                        } ${i < activePhase.features.length - 1 ? "sm:pr-6" : ""}`}
                        style={{ borderColor: "var(--border)" }}
                      >
                        <div className="w-11 h-11 rounded-xl bg-[#FF5A00]/[0.12] border border-[#FF5A00]/25 flex items-center justify-center text-[#FF5A00]">
                          <FeatIcon className="w-5 h-5 stroke-[1.75]" />
                        </div>
                        <div>
                          <h4 className="font-sans text-base sm:text-[17px] font-medium text-white mb-1.5">
                            {feat.title}
                          </h4>
                          <p className="font-sans text-sm sm:text-[15px] text-white/60 leading-relaxed">
                            {feat.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Horizontal Step Tabs matching Process Spec */}
            <div className="pt-4">
              <div
                role="tablist"
                aria-label="Delivery Process Steps"
                className="flex flex-wrap sm:flex-nowrap items-stretch gap-2 sm:gap-1.5 xl:gap-2.5 pb-1"
              >
                {PHASES.map((p, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIdx(idx)}
                      style={
                        isActive
                          ? {
                              background:
                                "linear-gradient(180deg, rgba(255, 90, 0, 0.05) 0%, rgba(255, 90, 0, 0.2) 100%)",
                            }
                          : undefined
                      }
                      className={`relative sm:flex-auto flex items-center justify-center gap-1.5 xl:gap-2 px-3 sm:px-2 xl:px-3.5 py-2.5 sm:py-3 text-center transition-all duration-300 cursor-pointer group ${
                        isActive
                          ? "rounded-t-xl shadow-[inset_0_1px_0_rgba(255,90,0,0.16)]"
                          : "hover:opacity-90"
                      }`}
                    >
                      <span
                        className="font-mono text-[11px] xl:text-[13px] font-semibold transition-colors shrink-0"
                        style={{
                          color: isActive ? "#FF5A00" : "var(--foreground-subtle)",
                        }}
                      >
                        {p.num}
                      </span>
                      <span
                        className={`font-sans text-[12.5px] xl:text-[14.5px] whitespace-nowrap transition-colors ${
                          isActive ? "font-medium" : "font-normal"
                        }`}
                        style={{
                          color: isActive ? "var(--foreground)" : "var(--foreground-muted)",
                        }}
                      >
                        {p.label}
                      </span>

                      {/* Bottom Rule / Active Animated Accent Bar */}
                      {isActive ? (
                        <motion.span
                          layoutId="activePhaseBar"
                          className="absolute bottom-0 left-0 h-[2.5px] w-full bg-[#FF5A00] rounded-full shadow-[0_0_10px_rgba(255,90,0,0.5)]"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 h-[1px] w-full transition-colors group-hover:opacity-80"
                          style={{ backgroundColor: "var(--border-strong)" }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* ── Right Column: iOS Liquid Glass Card with Engineer Photo (5 cols) ── */}
          <motion.div style={{ y: yCard }} className="lg:col-span-5 will-change-transform mt-2 sm:mt-4 lg:mt-0">
            <div className="liquid-glass-card rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-400">
              {/* Continuous Specular Glass Sheen */}
              <div
                aria-hidden="true"
                className="liquid-glass-sheen pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
              />

              {/* Top Photo with Code Monitor & Trusted Tag */}
              <div className="relative w-full h-[200px] sm:h-[240px] xl:h-[260px] overflow-hidden">
                {/* Dark Mode Photo */}
                <div className="absolute inset-0 img-dark-mode">
                  <Image
                    src="/images/delivery_engineer_monitor.jpg"
                    alt="Software Engineer analyzing performance metrics"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25 pointer-events-none" />
                </div>

                {/* Light Mode Photo */}
                <div className="absolute inset-0 img-light-mode">
                  <Image
                    src="/images/delivery_engineer_monitor_light.jpg"
                    alt="Software Engineer analyzing performance metrics"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/35 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Top Right Floating Liquid Glass Pill */}
                <div className="liquid-glass-pill absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 flex items-center gap-2.5 px-3 py-1.5 sm:px-3.5 rounded-full transition-all duration-300">
                  <span className="w-2.5 h-[1.5px] bg-[#FF5A00] inline-block shrink-0" />
                  <span className="font-mono text-xs tracking-[0.12em] text-white uppercase font-medium">
                    TRUSTED BY GLOBAL BRANDS
                  </span>
                </div>
              </div>

              {/* Bottom Liquid Glass Body (High-Contrast Readability) */}
              <div className="liquid-glass-body relative z-10 p-5 sm:p-6 lg:p-7 space-y-5">
                {/* Header Row: Statement on Left, Key SLA Metric on Right */}
                <div className="liquid-glass-divider flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b">
                  <h4 className="liquid-glass-title font-sans font-normal text-lg sm:text-xl leading-snug">
                    Built for Security.
                    <br />
                    Engineered for Performance.
                  </h4>

                  <div className="liquid-glass-divider flex items-baseline sm:flex-col sm:items-end justify-between sm:justify-center gap-2 sm:gap-1 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 sm:border-l sm:pl-5">
                    <div className="font-sans font-medium text-2xl sm:text-3xl text-[#FF5A00] leading-none whitespace-nowrap">
                      99.99%
                    </div>
                    <div className="liquid-glass-label font-mono text-[11px] tracking-[0.12em] uppercase font-medium sm:text-right">
                      SLA UPTIME
                    </div>
                  </div>
                </div>

                {/* Concise Summary */}
                <p className="liquid-glass-copy font-sans text-sm sm:text-base leading-[1.65]">
                  Dedicated sprint leads, 2-week Jira iterations, and automated quality gates built into every release.
                </p>

                {/* Primary CTA */}
                <div className="pt-1">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FF5A00] text-white flex items-center justify-center shadow-md shadow-[#FF5A00]/25 transition-transform duration-300 group-hover:scale-105 shrink-0">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                    <span className="liquid-glass-cta font-mono text-xs sm:text-[13px] tracking-[0.1em] uppercase font-medium group-hover:!text-[#FF5A00] transition-colors">
                      SCHEDULE A TECHNICAL AUDIT
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

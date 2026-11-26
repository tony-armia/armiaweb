"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Smartphone,
  Globe,
  Users,
  Code2,
  ShoppingBag,
  Cpu,
  Compass,
  Radio,
  Server,
  Lock,
  ShieldCheck,
  FileCheck2,
  Activity,
} from "lucide-react";
import { EASE_CUSTOM } from "@/lib/motion";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SERVICES_CATALOG, ServiceSlug } from "@/data/services";

const SERVICE_ICONS: Record<ServiceSlug, React.ElementType> = {
  "mobile-app-development": Smartphone,
  "web-application-development": Globe,
  "dedicated-development": Users,
  "development-services": Code2,
  "ecommerce-design": ShoppingBag,
  "ai-cloud-engineering": Cpu,
  "startup-consulting": Compass,
  "iot-platform": Radio,
  "web-hosting-support": Server,
};

const PNG_CORNER_IMAGES: Record<ServiceSlug, { src: string; flushBottom?: boolean }> = {
  "mobile-app-development": { src: "/images/services/mobile-app-development.png", flushBottom: true },
  "web-application-development": { src: "/images/services/web-application-development.png" },
  "dedicated-development": { src: "/images/services/dedicated-development.png", flushBottom: true },
  "development-services": { src: "/images/services/development-services.png" },
  "ecommerce-design": { src: "/images/services/ecommerce-design.png" },
  "ai-cloud-engineering": { src: "/images/services/ai-cloud-engineering.png" },
  "startup-consulting": { src: "/images/services/startup-consulting.png" },
  "iot-platform": { src: "/images/services/iot-platform.png" },
  "web-hosting-support": { src: "/images/services/web-hosting-support.png" },
};

const CORE_PILLARS = [
  {
    icon: Lock,
    title: "Dedicated IP & access",
    description:
      "Strict NDA protection, scoped repository credentials, and full source ownership across every client environment we touch.",
  },
  {
    icon: ShieldCheck,
    title: "Hardened engineering",
    description:
      "Peer-reviewed pull requests, automated CI/CD gates, and documented architectural runbooks behind every production release.",
  },
  {
    icon: FileCheck2,
    title: "Transparent cadence",
    description:
      "Weekly progress demos, predictable 168-hour monthly pod capacity, and zero-overhead in-house project management.",
  },
  {
    icon: Activity,
    title: "Continuous monitoring",
    description:
      "24/7 SupportPRO telemetry, automated security patching, and rapid incident response running around the clock.",
  },
];

export function ServicesPageView() {
  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. SPLIT EDITORIAL HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="services-hero"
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
                <span className="text-brand-accent font-semibold">SERVICES</span>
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
              <SectionEyebrow number="01" label="SERVICES • ENGINEERING PRACTICES" />
            </motion.div>

            {/* Split Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_CUSTOM }}
                className="lg:col-span-6"
              >
                <h1 className="font-sans text-[clamp(2.1rem,4.4vw,4.2rem)] font-light tracking-[-0.035em] leading-[1.03] text-white">
                  Engineering built{" "}
                  <span className="block font-normal text-brand-accent">
                    to scale with you.
                  </span>
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: EASE_CUSTOM }}
                className="lg:col-span-6 space-y-5 pt-1"
              >
                <p className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.75] max-w-xl">
                  From full-lifecycle web and mobile engineering to dedicated 168-hour pods, AI architecture, IoT ecosystems, and 24/7 SupportPRO operations—every service is delivered from our Chicago and Kochi studios.
                </p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-mono text-xs sm:text-sm tracking-[0.1em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1]">
                  <span>
                    <strong className="text-brand-accent font-semibold">24+</strong> YEARS
                  </span>
                  <span className="opacity-35">&bull;</span>
                  <span>
                    <strong className="text-brand-accent font-semibold">500+</strong> LAUNCHES
                  </span>
                  <span className="opacity-35">&bull;</span>
                  <span>
                    <strong className="text-brand-accent font-semibold">24/7</strong> INFRASTRUCTURE OPS
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. ALTERNATING BENTO CARDS WITH BOTTOM-RIGHT TRANSPARENT 3D OBJECTS
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="services-directory"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {SERVICES_CATALOG.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.slug];
                const isDarkCard = idx % 2 === 0; // 01, 03, 05, 07, 09 dark; 02, 04, 06, 08 crisp surface

                return (
                  <motion.div
                    key={service.slug}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_CUSTOM }}
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      data-theme={isDarkCard ? "dark" : undefined}
                      className={
                        isDarkCard
                          ? "group relative block h-full min-h-[272px] sm:min-h-[296px] rounded-2xl border border-white/[0.09] hover:border-brand-accent/55 bg-gradient-to-br from-[#0e1017] via-[#0a0b10] to-[#07080c] p-6 sm:p-7 overflow-hidden transition-all duration-300 shadow-[0_12px_34px_rgba(0,0,0,0.35)]"
                          : "group relative block h-full min-h-[272px] sm:min-h-[296px] rounded-2xl border border-black/[0.08] dark:border-white/[0.11] hover:border-brand-accent/45 bg-white dark:bg-[#12151e] hover:bg-neutral-50/90 dark:hover:bg-[#161a26] p-6 sm:p-7 overflow-hidden transition-all duration-300 shadow-[0_8px_28px_rgba(15,23,42,0.05)] dark:shadow-[0_12px_34px_rgba(0,0,0,0.3)]"
                      }
                    >
                      {/* Top Row: Icon Badge + Index & Arrow */}
                      <div className="relative z-10 flex items-center justify-between gap-3 mb-5">
                        <div
                          className={
                            isDarkCard
                              ? "w-10 h-10 rounded-xl bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent transition-transform duration-300 group-hover:scale-105"
                              : "w-10 h-10 rounded-xl bg-blue-500/10 dark:bg-blue-400/15 border border-blue-500/20 dark:border-blue-400/25 flex items-center justify-center text-blue-600 dark:text-blue-400 transition-transform duration-300 group-hover:scale-105"
                          }
                        >
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </div>

                        <div
                          className={
                            isDarkCard
                              ? "flex items-center gap-1.5 font-mono text-xs sm:text-sm tracking-[0.12em] text-[#a2a2a1] group-hover:text-brand-accent transition-colors"
                              : "flex items-center gap-1.5 font-mono text-xs sm:text-sm tracking-[0.12em] text-[#5a5a5a] dark:text-[#a2a2a1] group-hover:text-brand-accent transition-colors"
                          }
                        >
                          <span>{service.num}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>

                      {/* Title */}
                      <h2
                        className={
                          isDarkCard
                            ? "relative z-10 font-sans text-lg sm:text-xl font-medium text-white group-hover:text-brand-accent transition-colors mb-2.5 tracking-tight"
                            : "relative z-10 font-sans text-lg sm:text-xl font-medium text-neutral-900 dark:text-white group-hover:text-brand-accent transition-colors mb-2.5 tracking-tight"
                        }
                      >
                        {service.title}
                      </h2>

                      {/* Description constrained away from bottom-right corner object */}
                      <p
                        className={
                          isDarkCard
                            ? "relative z-10 font-sans text-base text-[#a2a2a1] leading-relaxed max-w-[72%] sm:max-w-[70%]"
                            : "relative z-10 font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-relaxed max-w-[72%] sm:max-w-[70%]"
                        }
                      >
                        {service.summary}
                      </p>

                      {/* Bottom-Right Floating Background-Free 3D PNG */}
                      <div
                        className={`pointer-events-none absolute z-0 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1 ${
                          PNG_CORNER_IMAGES[service.slug].flushBottom
                            ? "bottom-0 right-0 w-[156px] h-[126px] sm:w-[178px] sm:h-[142px]"
                            : "bottom-2 right-2 w-[142px] h-[118px] sm:w-[162px] sm:h-[132px]"
                        }`}
                      >
                        <Image
                          src={PNG_CORNER_IMAGES[service.slug].src}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 160px, 180px"
                          className="object-contain object-right-bottom drop-shadow-[0_10px_22px_rgba(0,0,0,0.35)]"
                        />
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
          3. DELIVERY & SECURITY AT THE CORE (4-COLUMN DIVIDED BAND)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="services-standards"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-8 sm:mb-10">
              <div className="lg:col-span-6">
                <h2 className="font-sans text-[clamp(1.85rem,3.6vw,3.3rem)] font-light tracking-[-0.03em] leading-[1.06] text-white">
                  Delivery &amp; security{" "}
                  <span className="text-brand-accent font-normal">at the core.</span>
                </h2>
              </div>
              <p className="lg:col-span-6 font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7] max-w-xl">
                Every engagement is protected by strict access controls, hardened CI/CD workflows, transparent reporting, and 24/7 operational oversight—because trust is the foundation of software engineering.
              </p>
            </div>

            <div className="rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#0d0d0d] overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {CORE_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className={`p-6 sm:p-7 border-white/[0.08] ${
                        idx < 3 ? "border-b lg:border-b-0 lg:border-r" : ""
                      } ${idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0 lg:border-r"} ${
                        idx === 2 ? "sm:border-b-0" : ""
                      } ${idx === 3 ? "lg:border-r-0" : ""}`}
                    >
                      <Icon className="w-5 h-5 text-brand-accent mb-5" strokeWidth={1.75} />
                      <h3 className="font-sans text-lg sm:text-xl font-medium text-white mb-2.5 tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-relaxed">
                        {pillar.description}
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
          4. COMPACT TECHNICAL CONSULTATION STRIP
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="services-cta"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[#0d0d0d] border border-black/[0.08] dark:border-white/[0.12] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold mb-2">
                  CUSTOM SCOPE OR DEDICATED POD
                </div>
                <h2 className="font-sans text-2xl sm:text-3xl font-light text-white tracking-tight mb-2">
                  Request a fixed-price quote or dedicated team.
                </h2>
                <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] max-w-2xl leading-relaxed">
                  Share your requirements below or call our Chicago studio at +1 (312) 423-6728 to speak directly with a technical specialist.
                </p>
              </div>

              <a
                href="#contact"
                className="group inline-flex items-center justify-between gap-4 bg-brand-accent hover:bg-[#ff4500] text-white h-[48px] sm:h-[52px] px-6 sm:px-7 rounded-full font-mono text-xs sm:text-sm tracking-[0.12em] uppercase font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,90,0,0.35)] shrink-0 w-full lg:w-auto"
              >
                <span>FREE CONSULTATION</span>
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

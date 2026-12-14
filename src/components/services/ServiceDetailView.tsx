"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { EASE_CUSTOM } from "@/lib/motion";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SERVICES_CATALOG, ServiceItem } from "@/data/services";

interface ServiceDetailViewProps {
  service: ServiceItem;
}

export function ServiceDetailView({ service }: ServiceDetailViewProps) {
  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. SERVICE HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="service-hero"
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
                <Link href="/services" className="hover:text-brand-accent transition-colors">
                  SERVICES
                </Link>
                <span className="text-white/30">/</span>
                <span className="text-brand-accent font-semibold">
                  {service.shortTitle.toUpperCase()}
                </span>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-xs sm:text-sm tracking-[0.14em] uppercase text-white/80 hover:text-brand-accent transition-colors group font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>ALL SERVICES</span>
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <SectionEyebrow
                  number={service.num}
                  label={service.badge}
                  className="!mb-4"
                />
                <h1 className="font-sans text-[clamp(2rem,4.5vw,4.3rem)] font-light tracking-[-0.035em] leading-[1.03] text-white mb-4">
                  {service.title}
                </h1>
                <p className="font-mono text-xs sm:text-sm uppercase tracking-wider text-brand-accent mb-4">
                  {service.tagline}
                </p>
                <p className="font-sans text-base sm:text-lg text-white/80 leading-[1.7] max-w-2xl">
                  {service.description}
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: EASE_CUSTOM }}
                  className="relative w-[290px] sm:w-[350px] lg:w-[400px] h-[230px] sm:h-[270px] lg:h-[310px] flex items-center justify-center group"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={800}
                    height={620}
                    sizes="(max-width: 640px) 290px, (max-width: 1024px) 350px, 400px"
                    unoptimized
                    priority
                    style={
                      service.flushBottom
                        ? {
                            WebkitMaskImage:
                              "linear-gradient(to bottom, black 82%, transparent 100%)",
                            maskImage:
                              "linear-gradient(to bottom, black 82%, transparent 100%)",
                          }
                        : undefined
                    }
                    className={`w-full h-full object-contain drop-shadow-[0_20px_36px_rgba(0,0,0,0.28)] transition-transform duration-500 ease-out group-hover:scale-[1.05] group-hover:-translate-y-1 ${
                      service.flushBottom ? "object-bottom" : "object-center"
                    }`}
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. CAPABILITIES, DELIVERABLES & ENGAGEMENT
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="service-capabilities"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            {/* Sub-Offerings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 mb-10 sm:mb-12">
              {service.offerings.map((off, idx) => {
                const isLastOdd =
                  service.offerings.length % 2 === 1 &&
                  idx === service.offerings.length - 1;
                return (
                  <motion.div
                    key={off.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_CUSTOM }}
                    className={`rounded-2xl border border-white/[0.08] hover:border-brand-accent/45 bg-[#0d0d0d] hover:bg-[#111111] p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between ${
                      isLastOdd ? "md:col-span-2" : ""
                    }`}
                  >
                    <div>
                      <div className="font-mono text-xs text-brand-accent font-semibold tracking-[0.14em] uppercase mb-2">
                        0{idx + 1} / CAPABILITY
                      </div>
                      <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-2.5 tracking-tight">
                        {off.title}
                      </h2>
                      <p className="font-sans text-sm sm:text-base text-white/75 leading-[1.7]">
                        {off.description}
                      </p>
                    </div>
                    {off.href && (
                      <Link
                        href={off.href}
                        className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-brand-accent hover:text-white transition-colors font-semibold group/link w-fit"
                      >
                        <span>{off.ctaLabel ?? "Learn More"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Key Deliverables + Stack Summary Card */}
            <div className="rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-[#0d0d0d] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold mb-4">
                  {service.highlightsTitle ?? "WHAT WE DELIVER"}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-white/85">
                      <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0 mt-1" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/[0.08] lg:pl-8">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-white/50 mb-3">
                  {service.stackTitle ?? "ENGAGEMENT & TECH STACK"}
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-xs text-white/85 mb-4 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-brand-accent shrink-0" />
                  <span>{service.engagementNote}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {service.techStack.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-xs text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-[46px] px-6 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs uppercase tracking-[0.12em] font-semibold transition-colors"
                >
                  <span>REQUEST A QUOTE</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Service Switcher */}
            <div className="mt-10 sm:mt-12 pt-8 border-t border-white/[0.08]">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-white/50 mb-4">
                EXPLORE OTHER SERVICES
              </div>
              <div className="flex flex-wrap gap-2">
                {SERVICES_CATALOG.map((item) => {
                  const isCurrent = item.slug === service.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/services/${item.slug}`}
                      className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-[0.1em] transition-colors border ${
                        isCurrent
                          ? "bg-brand-accent border-brand-accent text-white font-semibold"
                          : "bg-white/[0.04] border-white/10 text-white/70 hover:text-white hover:border-brand-accent/40"
                      }`}
                    >
                      {item.shortTitle}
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

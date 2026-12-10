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

              <div className="lg:col-span-5">
                <div
                  data-theme="dark"
                  className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#0e1017] via-[#090b10] to-[#06070a] shadow-2xl group"
                >
                  {/* Subtle Architectural Micro-Grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-60"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                      backgroundSize: "36px 36px",
                    }}
                  />

                  {/* Warm Orange & Steel Radial Spotlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-100 opacity-85"
                    style={{
                      background:
                        "radial-gradient(ellipse 68% 64% at 50% 56%, rgba(255, 90, 0, 0.2) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 75%)",
                    }}
                  />

                  {/* Top Metadata Bar */}
                  <div className="absolute top-3.5 left-4 right-4 z-20 flex items-center justify-between font-mono text-xs text-white/80 pointer-events-none">
                    <span>PRACTICE /{service.num}</span>
                    <span className="text-brand-accent font-semibold">ARMIA ENGINEERING</span>
                  </div>

                  {/* Service Card 3D Visual */}
                  <div
                    className={`absolute inset-0 z-10 flex justify-center ${
                      service.flushBottom
                        ? "items-end pt-10 px-6 pb-0"
                        : "items-center pt-9 pb-4 px-6"
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={320}
                      height={240}
                      priority
                      className={`w-auto object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out ${
                        service.flushBottom
                          ? "h-[80%] max-w-[80%] object-bottom group-hover:scale-[1.03]"
                          : "h-[74%] max-w-[78%] object-center group-hover:scale-[1.04] group-hover:-translate-y-1"
                      }`}
                    />
                  </div>

                  {service.flushBottom && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-8 z-10 bg-gradient-to-t from-[#06070a]/80 to-transparent"
                    />
                  )}
                </div>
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
            {/* 4 Sub-Offerings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 mb-10 sm:mb-12">
              {service.offerings.map((off, idx) => (
                <motion.div
                  key={off.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_CUSTOM }}
                  className="rounded-2xl border border-white/[0.08] hover:border-brand-accent/45 bg-[#0d0d0d] hover:bg-[#111111] p-6 sm:p-7 transition-all duration-300"
                >
                  <div className="font-mono text-xs text-brand-accent font-semibold tracking-[0.14em] uppercase mb-2">
                    0{idx + 1} / CAPABILITY
                  </div>
                  <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-2.5 tracking-tight">
                    {off.title}
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-white/75 leading-[1.7]">
                    {off.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Key Deliverables + Stack Summary Card */}
            <div className="rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-[#0d0d0d] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold mb-4">
                  WHAT WE DELIVER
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
                  ENGAGEMENT &amp; TECH STACK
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

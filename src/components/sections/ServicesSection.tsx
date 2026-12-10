"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  Compass,
  Code2,
  Brain,
  ShieldCheck,
  ArrowUpRight,
  Users,
  Server,
  Cpu,
  Layers,
  Smartphone,
  Globe,
  Database,
  Lock,
  Workflow,
  CheckCircle2,
  Building2,
  CreditCard,
  HeartPulse,
  ShoppingBag,
  Truck,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// 1. Core Solutions (Aligned with armia.com & /services)
// ─────────────────────────────────────────────────────────────────────────────

interface Pillar {
  id: string;
  num: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  deliverables: string[];
  badge: string;
  ctaText: string;
  ctaHref: string;
}

const PILLARS: Pillar[] = [
  {
    id: "web-mobile",
    num: "01",
    title: "Custom Web & Mobile Engineering",
    tagline: "Full-lifecycle web applications, mobile apps, and scalable SaaS platforms.",
    description:
      "We design and engineer dependable digital products built around how your business operates—from customer-facing web portals and native mobile apps to multi-user SaaS platforms and fast backend APIs.",
    icon: Code2,
    deliverables: [
      "Custom Web Applications & Portals (Next.js, React, Node.js, PHP)",
      "Native iOS, Android & Cross-Platform Mobile Apps (React Native, Flutter)",
      "Multi-Tenant SaaS Platforms & Subscription Billing",
      "Connected Backend Services & Third-Party API Integrations",
    ],
    badge: "20+ Years Delivery",
    ctaText: "Explore Web & Mobile",
    ctaHref: "/services/web-application-development",
  },
  {
    id: "ecommerce-product",
    num: "02",
    title: "E-Commerce, Marketplaces & Product Builds",
    tagline: "High-converting online stores, multi-vendor platforms, and custom product engineering.",
    description:
      "Whether launching a custom marketplace, modernizing an online storefront, or customizing open-source software, we build commerce and product platforms designed for conversion, scale, and smooth checkout.",
    icon: ShoppingBag,
    deliverables: [
      "Custom & Multi-Vendor Marketplaces (iScripts MultiCart, Shopify, Magento)",
      "Fast Storefront UX, Inventory Sync & Global Checkout Flows",
      "Custom Software Product Builds & Open-Source Customization",
      "ERP, Payment Gateway, Shipping & Tax Integrations",
    ],
    badge: "500+ Launches",
    ctaText: "Explore E-Commerce",
    ctaHref: "/services/ecommerce-design",
  },
  {
    id: "ai-cloud",
    num: "03",
    title: "AI, Data & Cloud Engineering",
    tagline: "Practical AI integration, smart automation, and resilient cloud architecture.",
    description:
      "We integrate applied AI, machine learning, and automated data pipelines into your software while hosting and scaling your infrastructure reliably across AWS, Google Cloud, and Microsoft Azure.",
    icon: Brain,
    deliverables: [
      "Applied AI Assistants, NLP & Private Company Data Search",
      "Recommendation Engines, Computer Vision & Predictive Analytics",
      "Multi-Region Cloud Setup & Migration (AWS / GCP / Azure)",
      "Automated CI/CD Release Pipelines & Cost Optimization",
    ],
    badge: "AI & Cloud Native",
    ctaText: "Explore AI & Cloud",
    ctaHref: "/services/ai-cloud-engineering",
  },
  {
    id: "dedicated-support",
    num: "04",
    title: "Dedicated Teams, Consulting & 24/7 Support",
    tagline: "Startup advisory, exclusive engineering pods, and round-the-clock infrastructure ops.",
    description:
      "From validating a startup MVP and modernizing legacy software to scaling with a full-time dedicated team or 24/7 server administration (SupportPRO), we give you consistent senior engineering capacity.",
    icon: ShieldCheck,
    deliverables: [
      "Dedicated Full-Time Developers (168 hrs/mo) with PM Included",
      "Startup MVP Scoping, Architecture Audits & Product Roadmaps",
      "Legacy System Upgrades Without Daily Disruption",
      "24/7 Server Monitoring, Security Hardening & Technical Support",
    ],
    badge: "99.99% SLA Support",
    ctaText: "Explore Dedicated Teams",
    ctaHref: "/services/dedicated-development",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// 2. Capabilities & Tech (12 Distinct Specialties)
// ─────────────────────────────────────────────────────────────────────────────

interface TechCard {
  title: string;
  description: string;
  icon: React.ElementType;
}

const TECH_EXPERTISE: TechCard[] = [
  {
    title: "Web Platforms & Portals",
    description: "Fast, responsive web apps built with React, Next.js, TypeScript, Node.js, and PHP/MySQL.",
    icon: Globe,
  },
  {
    title: "Mobile App Development",
    description: "Smooth native iOS, Android, and cross-platform apps synced seamlessly with your cloud backend.",
    icon: Smartphone,
  },
  {
    title: "E-Commerce & Marketplaces",
    description: "Multi-seller platforms, subscriptions, and high-converting checkouts on custom or Shopify/Magento stacks.",
    icon: ShoppingBag,
  },
  {
    title: "Dedicated Engineering Pods",
    description: "Full-time engineers working exclusively on your roadmap with QA, UI/UX, and weekly sprint demos.",
    icon: Users,
  },
  {
    title: "AI & Machine Learning",
    description: "Custom AI assistants, NLP search, and smart workflow automation integrated into daily operations.",
    icon: Brain,
  },
  {
    title: "Data Analytics & BI",
    description: "Clean data pipelines, forecasting models, and real-time dashboards for clearer business decisions.",
    icon: Database,
  },
  {
    title: "Cloud & DevOps (AWS / GCP)",
    description: "Elastic cloud hosting, automated testing pipelines, and reliable multi-region deployments.",
    icon: Server,
  },
  {
    title: "IoT & Connected Devices",
    description: "Smart home, office, and industrial sensor apps pairing real-time telemetry with mobile control.",
    icon: Cpu,
  },
  {
    title: "Startup MVP & Consulting",
    description: "Rapid prototyping, technical scoping, and cost-smart architecture to launch faster with less risk.",
    icon: Compass,
  },
  {
    title: "Legacy Modernization",
    description: "Upgrading older monoliths into clean, modular software without interrupting active users.",
    icon: Layers,
  },
  {
    title: "APIs & System Integrations",
    description: "Secure REST/GraphQL APIs connecting your apps cleanly to CRMs, ERPs, and payment gateways.",
    icon: Workflow,
  },
  {
    title: "Security & Compliance",
    description: "Built-in encryption, Zero-Trust access controls, and alignment with HIPAA, GDPR, SOC-2, and PCI standards.",
    icon: Lock,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// 3. Industry Solutions (5 Core Sectors)
// ─────────────────────────────────────────────────────────────────────────────

interface Industry {
  id: string;
  name: string;
  icon: React.ElementType;
  headline: string;
  description: string;
  highlights: string[];
}

const INDUSTRIES: Industry[] = [
  {
    id: "ecommerce",
    name: "Retail & E-Commerce",
    icon: ShoppingBag,
    headline: "Scalable storefronts, marketplaces, and omni-channel shopping experiences.",
    description:
      "Custom online stores and multi-vendor platforms engineered to handle peak traffic spikes, real-time inventory sync, loyalty programs, and AI-assisted product discovery.",
    highlights: ["Multi-Vendor Ready", "AI Product Discovery", "Real-Time Inventory", "Fast Global Checkout"],
  },
  {
    id: "healthcare",
    name: "Healthcare & MedTech",
    icon: HeartPulse,
    headline: "HIPAA-compliant digital care platforms and secure patient workflows.",
    description:
      "Reliable healthcare applications for clinics, telehealth providers, and wellness platforms—built with end-to-end encryption, patient record integration, and strict regulatory compliance.",
    highlights: ["HIPAA Compliant", "Telehealth & Care Apps", "Patient Record Sync (EHR)", "Encrypted Health Data"],
  },
  {
    id: "saas",
    name: "SaaS & Startups",
    icon: Building2,
    headline: "Multi-user B2B platforms and MVPs engineered to launch fast and scale cleanly.",
    description:
      "Turn product ideas into dependable cloud software with team roles and permissions, automated subscription billing, Single Sign-On (SSO), and clean onboarding flows.",
    highlights: ["Multi-User Permissions", "Subscription Billing", "Enterprise SSO", "Rapid MVP Launch"],
  },
  {
    id: "fintech",
    name: "FinTech & Banking",
    icon: CreditCard,
    headline: "Secure financial platforms, payment flows, and real-time fraud protection.",
    description:
      "Modern payment systems, digital wallets, and financial dashboards built with real-time ledger tracking, automated identity checks (KYC), and bank-grade security standards.",
    highlights: ["AI Fraud Detection", "Real-Time Ledgers", "Automated KYC / AML", "PCI-DSS Security"],
  },
  {
    id: "logistics",
    name: "Logistics & Mobility",
    icon: Truck,
    headline: "Live fleet visibility, smart route planning, and automated dispatch systems.",
    description:
      "End-to-end tracking, warehouse coordination, and intelligent routing tools that cut delivery delays, lower fuel costs, and keep operators updated in real time.",
    highlights: ["Smart Route Planning", "Live GPS Telemetry", "Fleet Maintenance Alerts", "Automated Dispatch"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState<"pillars" | "expertise" | "industries">("pillars");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("ecommerce");

  const currentIndustryData = INDUSTRIES.find((i) => i.id === selectedIndustry) || INDUSTRIES[0];

  return (
    <section
      id="services"
      data-theme="section"
      className="relative w-full py-20 sm:py-28 md:py-32 select-none overflow-hidden transition-colors duration-400"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)", borderTop: "1px solid var(--border)" }}
      aria-label="Services and Enterprise Transformation"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-accent/[0.035] rounded-full blur-[160px] pointer-events-none"
      />

      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-[10.8%] relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-10 sm:mb-16"
        >
          <div className="lg:col-span-7">
            <SectionEyebrow number="03" label="SOLUTIONS" className="!mb-3.5" />
            <h2 className="font-sans font-light text-[clamp(2.0rem,3.6vw,3.9rem)] leading-[1.02] tracking-[-0.03em]" style={{ color: 'var(--foreground)' }}>
              Beyond Development.{" "}
              <span className="block text-brand-accent font-normal tracking-[-0.025em]">
                We Deliver Transformation.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:pl-7 pb-1" style={{ borderColor: 'var(--border)' }}>
            <p className="text-sm sm:text-base md:text-[17px] leading-[1.7] font-normal max-w-md" style={{ color: 'var(--foreground-muted)' }}>
              Great software comes from smart planning, practical AI, and reliable engineering.
              We build systems that last, scale smoothly, and solve real-world business problems.
            </p>
          </div>
        </motion.div>

        {/* ── Perspective Navigation Tabs ── */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 pb-6 sm:pb-8 mb-8 sm:mb-12" style={{ borderBottom: "1px solid var(--border)" }}>
          <button
            onClick={() => setActiveTab("pillars")}
            className={`font-mono text-xs sm:text-sm md:text-base tracking-[0.1em] uppercase px-4 py-2.5 sm:px-6 sm:py-3 rounded-full transition-all duration-300 cursor-pointer ${
              activeTab === "pillars"
                ? "bg-brand-accent text-white font-semibold shadow-lg shadow-brand-accent/25"
                : "font-normal"
            }`}
            style={activeTab !== "pillars" ? {
              backgroundColor: "var(--surface)",
              color: "var(--foreground-muted)",
              border: "1px solid var(--border-strong)"
            } : {}}
          >
            Core Solutions
          </button>

          <button
            onClick={() => setActiveTab("expertise")}
            className={`font-mono text-xs sm:text-sm md:text-base tracking-[0.1em] uppercase px-4 py-2.5 sm:px-6 sm:py-3 rounded-full transition-all duration-300 cursor-pointer ${
              activeTab === "expertise"
                ? "bg-brand-accent text-white font-semibold shadow-lg shadow-brand-accent/25"
                : "font-normal"
            }`}
            style={activeTab !== "expertise" ? {
              backgroundColor: "var(--surface)",
              color: "var(--foreground-muted)",
              border: "1px solid var(--border-strong)"
            } : {}}
          >
            Capabilities &amp; Tech (12)
          </button>

          <button
            onClick={() => setActiveTab("industries")}
            className={`font-mono text-xs sm:text-sm md:text-base tracking-[0.1em] uppercase px-4 py-2.5 sm:px-6 sm:py-3 rounded-full transition-all duration-300 cursor-pointer ${
              activeTab === "industries"
                ? "bg-brand-accent text-white font-semibold shadow-lg shadow-brand-accent/25"
                : "font-normal"
            }`}
            style={activeTab !== "industries" ? {
              backgroundColor: "var(--surface)",
              color: "var(--foreground-muted)",
              border: "1px solid var(--border-strong)"
            } : {}}
          >
            Industry Solutions
          </button>
        </div>

        {/* ── TAB 1: 4 Core Transformation Pillars (Appinventiv Flagship View) ── */}
        {activeTab === "pillars" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: idx * 0.1, ease: "easeOut" }}
                  key={pillar.id}
                  className="group relative rounded-2xl md:rounded-3xl border border-white/[0.08] bg-[#0c0d12]/80 hover:bg-[#11131a] hover:border-brand-accent/40 transition-all duration-500 p-6 sm:p-8 md:p-10 flex flex-col justify-between overflow-hidden shadow-2xl backdrop-blur-sm"
                >
                  {/* Subtle Background Watermark Number in bottom right (no overlap) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 -bottom-2 sm:right-8 sm:-bottom-3 font-mono text-[4.8rem] sm:text-[5.8rem] font-light watermark-number group-hover:text-brand-accent/[0.08] transition-colors duration-500 select-none leading-none z-0"
                  >
                    {pillar.num}
                  </span>

                  <div className="relative z-10">
                    {/* Header Row: Icon + Badge + Number Index */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-orange-500/10 dark:bg-white/[0.04] border border-orange-500/25 dark:border-white/10 group-hover:border-brand-accent/60 group-hover:bg-brand-accent/15 flex items-center justify-center transition-colors duration-300 shadow-sm">
                        <Icon className="w-6 h-6 text-brand-accent dark:text-white group-hover:text-brand-accent transition-colors" />
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-base px-3.5 py-1.5 rounded-full bg-black/[0.03] dark:bg-white/[0.03] border border-black/10 dark:border-white/[0.08] text-neutral-600 dark:text-white/60 tracking-wide">
                          {pillar.badge}
                        </span>
                        <span className="font-mono text-base font-semibold text-brand-accent tracking-wider">
                          /{pillar.num}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-sans text-2xl sm:text-3xl font-light text-white mb-2 tracking-tight group-hover:text-white transition-colors relative inline-block">
                      <span>{pillar.title}</span>
                    </h3>

                    <p className="text-brand-accent text-base sm:text-[16.5px] font-mono tracking-normal mb-4">
                      {pillar.tagline}
                    </p>

                    <p className="text-[#8e94a0] text-base sm:text-[17px] leading-[1.8] mb-6">
                      {pillar.description}
                    </p>

                    {/* Deliverables Checklist */}
                    <div className="space-y-3 mb-8">
                      {pillar.deliverables.map((item, i) => (
                        <div key={i} className="flex items-start gap-3 text-base sm:text-[16.5px] text-white/85">
                          <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Button */}
                  <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between">
                    <Link
                      href={pillar.ctaHref}
                      className="font-mono text-[11px] lg:text-xs xl:text-[13px] text-brand-accent tracking-[0.07em] lg:tracking-[0.09em] uppercase hover:opacity-75 transition-opacity inline-flex items-center gap-1.5 whitespace-nowrap group cursor-pointer w-fit"
                    >
                      <span>{pillar.ctaText}</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ── TAB 2: Deep Technical Expertise 12-Card Grid (Appinventiv Model) ── */}
        {activeTab === "expertise" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECH_EXPERTISE.map((tech, idx) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: "easeOut" }}
                  key={idx}
                  className="group relative rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0c0d12]/70 hover:bg-neutral-50 dark:hover:bg-[#11131a] hover:border-brand-accent/40 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between shadow-sm dark:shadow-none"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/10 dark:bg-white/[0.04] border border-orange-500/25 dark:border-white/10 group-hover:border-brand-accent/40 flex items-center justify-center transition-colors">
                        <Icon className="w-5 h-5 text-brand-accent dark:text-white group-hover:text-brand-accent transition-colors" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-neutral-400 dark:text-white/30 group-hover:text-brand-accent transition-colors" />
                    </div>

                    <h4 className="font-sans text-lg sm:text-xl font-medium text-neutral-900 dark:text-white mb-2.5">
                      {tech.title}
                    </h4>

                    <p className="text-neutral-600 dark:text-[#8e94a0] text-base leading-[1.7]">
                      {tech.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-black/[0.06] dark:border-white/[0.05]">
                    <span className="font-mono text-base tracking-[0.08em] uppercase text-neutral-500 dark:text-white/50 group-hover:text-brand-accent transition-colors">
                      Enterprise Ready &bull; Proven
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ── TAB 3: Industry Solutions (Appinventiv Sector Experience) ── */}
        {activeTab === "industries" && (
          <div className="space-y-8">
            {/* Sector Selector Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
              {INDUSTRIES.map((ind) => {
                const Icon = ind.icon;
                const isSelected = selectedIndustry === ind.id;
                return (
                  <button
                    key={ind.id}
                    onClick={() => setSelectedIndustry(ind.id)}
                    className={`p-3.5 sm:p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? "bg-brand-accent border-brand-accent text-white shadow-lg shadow-brand-accent/20"
                        : "bg-white dark:bg-[#0c0d12]/70 border-black/10 dark:border-white/[0.07] hover:border-brand-accent/40 dark:hover:border-white/20 hover:bg-neutral-50 dark:hover:bg-[#0f1117]"
                    }`}
                  >
                    <Icon className={`w-5 h-5 shrink-0 ${isSelected ? "text-white" : "text-brand-accent dark:text-white/50"}`} />
                    <span className={`text-sm sm:text-base font-medium ${isSelected ? "text-white font-semibold" : "text-neutral-800 dark:text-white/70"}`}>
                      {ind.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Sector Showcase Card */}
            <div className="rounded-2xl sm:rounded-3xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0c0d12]/90 p-5 sm:p-8 md:p-12 relative overflow-hidden backdrop-blur-md shadow-sm dark:shadow-none">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs sm:text-base tracking-[0.12em] text-brand-accent uppercase">
                      Sector Focus //
                    </span>
                    <span className="font-mono text-xs sm:text-base text-neutral-500 dark:text-white/50 uppercase">
                      {currentIndustryData.name}
                    </span>
                  </div>

                  <h3 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-light text-neutral-900 dark:text-white mb-4 leading-tight">
                    {currentIndustryData.headline}
                  </h3>

                  <p className="text-neutral-600 dark:text-[#8e94a0] text-sm sm:text-base md:text-[17px] leading-[1.7] sm:leading-[1.8] mb-6 sm:mb-8 max-w-3xl">
                    {currentIndustryData.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {currentIndustryData.highlights.map((h, i) => (
                      <div
                        key={i}
                        className="p-3 sm:p-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.02] border border-black/[0.07] dark:border-white/[0.06] flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0" />
                        <span className="font-mono text-base text-neutral-800 dark:text-white/85">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 lg:border-l lg:border-black/[0.08] dark:lg:border-white/[0.08] lg:pl-10 flex flex-col justify-center">
                  <div className="space-y-4">
                    <span className="font-mono text-base uppercase tracking-[0.12em] text-neutral-600 dark:text-white/60 block">
                      Enterprise Impact
                    </span>
                    <div className="text-3xl sm:text-4xl font-light text-brand-accent">
                      100%
                    </div>
                    <p className="text-base text-neutral-600 dark:text-white/70 leading-relaxed font-mono">
                      Domain compliance, rigorous data confidentiality, and battle-tested production stability.
                    </p>
                    <a
                      href="#contact"
                      className="font-mono text-[11px] lg:text-xs xl:text-[13px] text-brand-accent tracking-[0.07em] lg:tracking-[0.09em] uppercase hover:opacity-75 transition-opacity inline-flex items-center gap-1.5 whitespace-nowrap group cursor-pointer w-fit pt-2"
                    >
                      <span>Discuss Your Industry Roadmap</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
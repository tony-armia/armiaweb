"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Globe, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { EASE_CUSTOM, fadeUp, VIEWPORT_ONCE } from "@/lib/motion";

const FOOTER_LINKS = [
  { label: "Company Overview", href: "/company", externalArrow: true },
  { label: "Technologies", href: "/technology", externalArrow: true },
  { label: "Project Portfolio", href: "/portfolio", externalArrow: true },
  { label: "Insights & Blog", href: "/insights", externalArrow: true },
  { label: "Careers & Openings", href: "/careers", externalArrow: true },
  { label: "Products & Platforms", href: "/products", externalArrow: true },
  { label: "Core Services", href: "/services", externalArrow: true },
  { label: "Delivery Process", href: "/#process", externalArrow: false },
  { label: "Client Testimonials", href: "/#testimonials", externalArrow: false },
  { label: "FAQs", href: "/#faq", externalArrow: false },
] as const;

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const yTeamImage = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isFormValid =
    formData.name.trim().length > 0 &&
    formData.email.trim().length > 0 &&
    formData.message.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      data-theme="dark"
      className="relative w-full bg-black text-white pt-0 pb-8 sm:pb-10 overflow-hidden select-none border-t-[3px] border-brand-accent"
    >
      <GridLines />

      <div className="relative z-10 mx-auto max-w-[1920px] w-full">
        {/* ── Main Two-Column Section ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">

          {/* Left Column — Leadership Card & Core Credentials */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-4 p-5 sm:p-7 md:p-9 lg:p-10 flex flex-col justify-between bg-black"
          >
            <div className="space-y-6">
              {/* Team Leadership Card */}
              <div className="relative w-full overflow-hidden bg-neutral-900 border border-white/10 border-t-[3px] border-t-brand-accent shadow-2xl rounded-2xl group">
                <div className="relative w-full aspect-[4/5] bg-neutral-800 overflow-hidden">
                  <motion.div style={{ y: yTeamImage, scale: 1.08 }} className="relative w-full h-full will-change-transform">
                    <Image
                      src="/images/engineering_team.png"
                      alt="Armia Leadership & Engineering"
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </motion.div>
                </div>

                {/* Team Caption Strip */}
                <div
                  className="px-4 py-3.5 sm:px-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 bg-[#111111]"
                  style={{ backgroundColor: "#111111" }}
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span
                      className="font-mono text-xs tracking-[0.1em] uppercase font-medium"
                      style={{ color: "rgba(255, 255, 255, 0.85)" }}
                    >
                      Engineering Leadership
                    </span>
                  </div>
                  <span
                    className="font-mono text-xs tracking-[0.08em] uppercase"
                    style={{ color: "#ff5a00" }}
                  >
                    Chicago &bull; Kochi
                  </span>
                </div>
              </div>

              {/* Compact Company Identity & Social Links */}
              <div className="border-t border-white/10 pt-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs sm:text-sm tracking-[0.14em] uppercase">
                    <span className="h-2 w-2 rounded-full bg-brand-accent inline-block" />
                    <span className="font-semibold text-white">ARMIA SYSTEMS</span>
                  </div>
                  <div className="flex items-center gap-3.5 text-white/60">
                    <a
                      href="https://www.linkedin.com/company/armia-systems-inc/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brand-accent transition-colors"
                      aria-label="Armia Systems LinkedIn"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                      </svg>
                    </a>
                    <a
                      href="https://x.com/armiasystemsinc"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brand-accent transition-colors"
                      aria-label="Armia Systems X"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.armia.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brand-accent transition-colors"
                      aria-label="Armia Systems Website"
                    >
                      <Globe className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="space-y-2.5 font-mono text-xs sm:text-[13px]">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-white/45 uppercase tracking-wider">Engagements</span>
                    <span className="text-white/85 text-right">Dedicated Pods &amp; Fixed Scope</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-white/45 uppercase tracking-wider">Response SLA</span>
                    <span className="text-white/85 text-right">Within 24 Business Hours</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Contact Form & Coherent Information Architecture */}
          <div className="lg:col-span-8 p-5 sm:p-8 md:p-10 lg:p-14 flex flex-col justify-between bg-[#0a0a0a]">
            <div>
              <SectionEyebrow number="10" label="CONTACT" dark />

              <div className="mb-5 sm:mb-6">
                <h2 className="font-sans text-[clamp(2.0rem,4.4vw,4.8rem)] font-light tracking-[-0.03em] leading-[0.96] text-[#e5e5e5] uppercase max-w-3xl">
                  <span className="block">BUILD YOUR</span>
                  <span className="block">NEXT PROJECT</span>
                  <span className="block text-white font-normal">WITH ARMIA.</span>
                </h2>
              </div>

              <motion.div
                initial={{ opacity: 0, y: "15%" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.7, ease: EASE_CUSTOM, delay: 0.15 }}
                className="mb-8 border-b border-white/10 pb-6"
              >
                <p className="font-mono text-xs sm:text-sm tracking-normal text-white/70 leading-relaxed max-w-xl">
                  From first concept to final build, we create enterprise software with clear architecture &amp; reliable delivery.
                </p>
              </motion.div>

              {/* Form or Inline Confirmation */}
              {isSubmitted ? (
                <div
                  role="status"
                  className="mb-10 max-w-3xl rounded-2xl border border-brand-accent/40 bg-[#121212] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-brand-accent shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-sans text-lg font-medium text-white mb-1">
                        Thank you — inquiry received
                      </h3>
                      <p className="font-sans text-sm text-white/70">
                        Our engineering team will review your requirements and get back to you within 24 business hours.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="font-mono text-xs uppercase tracking-[0.1em] text-brand-accent hover:opacity-80 transition-opacity shrink-0 cursor-pointer self-start sm:self-center"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.7, ease: EASE_CUSTOM, delay: 0.2 }}
                  viewport={VIEWPORT_ONCE}
                  className="space-y-5 mb-10 max-w-3xl"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="flex items-center gap-2 font-mono text-xs sm:text-sm tracking-[0.1em] text-[#999999] uppercase mb-2"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-accent inline-block" />
                        <span>YOUR NAME</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Jane Smith"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        suppressHydrationWarning
                        className="w-full bg-[#121212]/70 text-white font-sans text-sm sm:text-base px-4 py-3 border border-white/[0.08] rounded-xl focus:outline-none focus:border-brand-accent placeholder:text-white/25 transition-colors duration-200"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="flex items-center gap-2 font-mono text-xs sm:text-sm tracking-[0.1em] text-[#999999] uppercase mb-2"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-accent inline-block" />
                        <span>EMAIL ADDRESS</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        suppressHydrationWarning
                        className="w-full bg-[#121212]/70 text-white font-sans text-sm sm:text-base px-4 py-3 border border-white/[0.08] rounded-xl focus:outline-none focus:border-brand-accent placeholder:text-white/25 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="flex items-center gap-2 font-mono text-xs sm:text-sm tracking-[0.1em] text-[#999999] uppercase mb-2"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-accent inline-block" />
                      <span>HOW CAN WE HELP?</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell us about your project requirements, timeline, or goals..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      suppressHydrationWarning
                      className="w-full bg-[#121212]/70 text-white font-sans text-sm sm:text-base px-4 py-3 border border-white/[0.08] rounded-xl focus:outline-none focus:border-brand-accent placeholder:text-white/25 resize-none transition-colors duration-200"
                    />
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2, ease: EASE_CUSTOM }}
                      className="group/btn inline-flex items-center justify-between bg-brand-accent hover:bg-[#ff4500] text-white h-[48px] w-full sm:w-auto sm:min-w-[240px] pl-6 pr-2.5 transition-all duration-300 rounded-full shadow-[0_0_24px_rgba(255,90,0,0.35)] hover:shadow-[0_0_32px_rgba(255,90,0,0.55)] cursor-pointer"
                    >
                      <span className="font-mono text-xs sm:text-sm tracking-[0.12em] uppercase font-semibold">
                        SEND MESSAGE
                      </span>
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-white text-brand-accent transition-colors duration-300 group-hover/btn:bg-neutral-100 shadow-sm shrink-0">
                        <span className="text-brand-accent text-base font-bold transition-transform duration-300 group-hover/btn:translate-x-0.5 leading-none select-none" style={{ color: "#ff5a00" }}>›</span>
                      </div>
                    </motion.button>

                    <p className="font-mono text-xs text-white/50 tracking-normal leading-relaxed">
                      Protected by strict mutual non-disclosure agreement.
                    </p>
                  </div>
                </motion.form>
              )}
            </div>

            {/* ── Structured Directory: Navigation & Global Offices ── */}
            <div className="pt-10 border-t border-white/10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                {/* Explore Directory */}
                <div className="md:col-span-4 space-y-2.5">
                  <div className="font-mono text-xs text-white/50 tracking-[0.16em] uppercase font-semibold mb-3">
                    EXPLORE
                  </div>
                  {FOOTER_LINKS.map((item) => (
                    <div key={item.href}>
                      <Link
                        href={item.href}
                        className="font-mono text-xs sm:text-[13px] tracking-wider uppercase text-white/70 hover:text-brand-accent transition-colors inline-flex items-center gap-1.5 group"
                      >
                        <span>{item.label}</span>
                        {item.externalArrow && (
                          <ArrowUpRight className="w-3.5 h-3.5 text-brand-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </Link>
                    </div>
                  ))}
                </div>

                {/* USA Headquarters (Deerfield / Chicago Metro) */}
                <div className="md:col-span-4 space-y-2.5 text-sm">
                  <div className="font-mono text-xs text-brand-accent tracking-[0.16em] uppercase font-semibold flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-brand-accent inline-block" />
                    USA HEADQUARTERS
                  </div>
                  <div className="text-white/70 leading-relaxed font-sans">
                    1020 Milwaukee Ave, #245<br />
                    Deerfield, IL 60015, USA
                  </div>
                  <div className="pt-1 space-y-1 font-mono text-xs sm:text-[13px] text-white/85">
                    <div>
                      <a href="tel:+13124236728" className="hover:text-brand-accent transition-colors inline-flex items-center gap-2">
                        <span className="text-white/40">TEL:</span> +1 (312) 423-6728
                      </a>
                    </div>
                    <div className="inline-flex items-center gap-2 text-white/85">
                      <span className="text-white/40">FAX:</span> +1 (847) 310-3045
                    </div>
                    <div>
                      <a href="mailto:info@armia.com" className="hover:text-brand-accent transition-colors inline-flex items-center gap-2">
                        <span className="text-white/40">MAIL:</span> info@armia.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* India Delivery Center (Kochi) */}
                <div className="md:col-span-4 space-y-2.5 text-sm">
                  <div className="font-mono text-xs text-white/60 tracking-[0.16em] uppercase font-semibold flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-white/40 inline-block" />
                    INDIA DELIVERY CENTER
                  </div>
                  <div className="text-white/70 leading-relaxed font-sans">
                    Wing-1, 3rd Floor, Jyothirmaya Bldg<br />
                    Infopark Phase II (SEZ), Kakkanad, Kochi 682303, India
                  </div>
                  <div className="pt-1 space-y-1 font-mono text-xs sm:text-[13px] text-white/85">
                    <div>
                      <a href="tel:+914842973123" className="hover:text-brand-accent transition-colors inline-flex items-center gap-2">
                        <span className="text-white/40">TEL:</span> +91 484 2973123
                      </a>
                    </div>
                    <div>
                      <a href="mailto:info@armia.com" className="hover:text-brand-accent transition-colors inline-flex items-center gap-2">
                        <span className="text-white/40">MAIL:</span> info@armia.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ── Full-Width Unified Bottom Strip (Copyright & Legal) ── */}
        <div className="border-t border-white/10 pt-6 sm:pt-8 mt-4 px-5 sm:px-8 md:px-10 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 font-mono text-xs sm:text-[13px] text-white/55 tracking-wider uppercase text-center lg:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <div className="relative h-8 sm:h-10 w-36 sm:w-44 flex items-center shrink-0">
              <Image
                src="/images/armialogo.svg"
                alt="Armia Systems Logo"
                fill
                className="object-contain object-center lg:object-left opacity-90 hover:opacity-100 transition-opacity"
              />
            </div>
            <span className="leading-relaxed">&copy; {new Date().getFullYear()} Armia Systems Inc. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-5 sm:gap-7">
            <Link href="#terms" className="hover:text-white transition-colors font-medium">
              Terms of Service
            </Link>
            <span className="text-white/25">&bull;</span>
            <Link href="#privacy" className="hover:text-white transition-colors font-medium">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

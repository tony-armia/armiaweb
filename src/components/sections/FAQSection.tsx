"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FAQS_DATA } from "@/data/faqs";
import { FAQItem } from "@/components/faq/FAQItem";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { fadeUp, VIEWPORT_ONCE, EASE_CUSTOM } from "@/lib/motion";

export function FAQSection() {
  const [openId, setOpenId] = useState<string>("");

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      data-theme="section"
      className="relative z-20 w-full py-16 sm:py-20 md:py-28 flex flex-col justify-center min-h-[90vh] md:min-h-screen select-none snap-section transition-colors duration-400"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)", borderTop: "1px solid var(--border)" }}
    >
      {/* Background Texture & Grid lines scoped safely without clipping section content */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('/images/Noise.png')]" />
        <GridLines />
      </div>

      <div className="w-full max-w-[1920px] mx-auto relative z-10">
        {/* Upper Header Row matching ServicesSection Grid Columns */}
        <div className="relative w-full flex flex-col md:flex-row items-start md:items-end mb-6 md:mb-12">
          {/* Far Left Section Marker: 10.8% to 30.3% */}
          <div className="w-full md:w-[19.5%] md:ml-[10.8%] px-4 sm:px-6 md:px-0 pt-1 mb-4 md:mb-0">
            <SectionEyebrow number="08" label="FAQ" className="!mb-0" />
          </div>

          {/* Heading Block: 30.3% to 69.3% */}
          <div className="w-full md:w-[39.0%] px-4 sm:px-6 md:px-0 pt-0.5 mb-4 md:mb-0">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_ONCE}
              className="font-sans text-[clamp(2.0rem,3.6vw,3.9rem)] font-light tracking-[-0.03em] leading-[0.98] text-left uppercase"
            >
              <span className="block" style={{ color: 'var(--foreground)' }}>FREQUENTLY</span>
              <span className="block text-brand-accent font-normal">ASKED QUESTIONS.</span>
            </motion.h2>

            <p className="font-mono text-sm sm:text-base md:text-[17px] leading-relaxed mt-3 md:mt-5 tracking-normal max-w-[400px]" style={{ color: 'var(--foreground-muted)' }}>
              Common questions about <br />
              <strong className="font-medium" style={{ color: 'var(--foreground)' }}>Armia Systems</strong> &amp; engagements.
            </p>
          </div>

          {/* Right Supporting Copy / Link: 69.3% to 88.8% */}
          <div className="w-full md:w-[19.5%] px-4 sm:px-6 md:px-0 md:border-l md:pl-6 pb-1 flex flex-col gap-3 justify-end mb-6 md:mb-0" style={{ borderColor: 'var(--border)' }}>
            <p className="font-sans text-sm sm:text-[15px] leading-[1.6]" style={{ color: 'var(--foreground-muted)' }}>
              Have questions? Reach out directly to our engineering team.
            </p>
            <a
              href="#contact"
              className="font-mono text-[11px] lg:text-xs xl:text-[13px] text-brand-accent tracking-[0.07em] lg:tracking-[0.09em] uppercase hover:opacity-75 transition-opacity inline-flex items-center gap-1.5 whitespace-nowrap group cursor-pointer w-fit"
            >
              <span>TALK TO US</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>

        {/* FAQ Accordion List (30.3% to 88.8% width: 58.5%) */}
        <div className="w-full md:w-[58.5%] md:ml-[30.3%] px-4 sm:px-6 md:px-0">
          <div className="relative w-full">
            {/* Accent line grows in left-to-right */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: EASE_CUSTOM }}
              style={{ transformOrigin: "left" }}
              className="h-[2px] w-full bg-[#ff5a00] mb-2"
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, ease: EASE_CUSTOM }}
              className="w-full"
            >
              {FAQS_DATA.map((faq) => (
                <div key={faq.id}>
                  <FAQItem
                    item={faq}
                    isOpen={openId === faq.id}
                    onToggle={() => handleToggle(faq.id)}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

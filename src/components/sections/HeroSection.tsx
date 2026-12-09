"use client";

import React, { useRef, useState, useEffect, useSyncExternalStore } from "react";
import { motion, useTransform, useScroll } from "framer-motion";
import { HeroGlobeVisual } from "@/components/effects/HeroGlobeVisual";
import { DaqBackgroundVisual } from "@/components/effects/DaqBackgroundVisual";
import { HeroStatsTimeline } from "@/components/ui/HeroStatsTimeline";
import { HeroRotatingStatement } from "@/components/ui/HeroRotatingStatement";
import { DaqAnimatedTitle } from "@/components/ui/DaqAnimatedTitle";
import { useAppReady } from "@/hooks/useAppReady";
import { useSmoothScroll } from "@/components/parallax/SmoothScrollProvider";
import { ArrowUpRight, ArrowRight, ArrowDown } from "lucide-react";

const emptySubscribe = () => () => {};

export function HeroSection() {
  const [activeHero, setActiveHero] = useState<"hero1" | "hero2">("hero1");
  const containerRef = useRef<HTMLDivElement>(null);
  const isAppReady = useAppReady();
  const [isThemeLight, setIsThemeLight] = useState(false);
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { scrollTo } = useSmoothScroll();

  // Synchronize active hero with URL query parameters (e.g. ?hero=Hero+2 or ?hero=hero2)
  useEffect(() => {
    const syncFromUrl = () => {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams(window.location.search);
      const rawParam = params.get("hero")?.toLowerCase().replace(/[\s+_-]/g, "");
      if (rawParam === "hero2" || rawParam === "2") {
        setActiveHero("hero2");
      } else if (rawParam === "hero1" || rawParam === "1") {
        setActiveHero("hero1");
      }
    };
    syncFromUrl();

    const handleCustomChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail === "hero1" || detail === "hero2") {
        setActiveHero(detail);
      }
    };
    window.addEventListener("heroChange", handleCustomChange);
    return () => window.removeEventListener("heroChange", handleCustomChange);
  }, []);

  // Dynamically listen to global site theme changes
  useEffect(() => {
    const check = () =>
      setIsThemeLight(document.documentElement.classList.contains("light"));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const isLight = isThemeLight;

  // Direct window scroll tracking — zero getBoundingClientRect calls or layout reflow
  const { scrollY } = useScroll();

  // Pure hardware-accelerated GPU transforms (translateY & opacity only)
  const yParallaxGlobe = useTransform(scrollY, [0, 800], [0, 140]);
  const opacityParallaxGlobe = useTransform(scrollY, [0, 650], [1, 0.35]);

  const yParallaxText = useTransform(scrollY, [0, 600], [0, -100]);
  const opacityParallaxText = useTransform(scrollY, [0, 420], [1, 0]);

  const yParallaxBottom = useTransform(scrollY, [0, 300], [0, 40]);
  const opacityParallaxBottom = useTransform(scrollY, [0, 200], [1, 0]);

  const handleScrollDown = () => {
    const nextSection = containerRef.current?.nextElementSibling as HTMLElement | null;
    if (nextSection) {
      scrollTo(nextSection, { duration: 1.0 });
    } else if (typeof window !== "undefined") {
      window.scrollBy({
        top: window.innerHeight,
        behavior: "smooth",
      });
    }
  };

  const headlineLines = [
    ["Your", "Complete"],
    ["Technology", "Partner"],
  ];

  return (
    <section
      ref={containerRef}
      id="home"
      data-theme={isLight ? "hero-light" : "hero"}
      className="relative min-h-[100svh] h-auto lg:h-[100dvh] w-full overflow-hidden select-none snap-section"
      aria-label="Hero"
    >
      {/* ── Dual Base Background Layers (Cross-Dissolve without muddied intermediate colors) ── */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[#090909] pointer-events-none z-0 transition-opacity duration-700 ease-in-out ${
          isLight ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[#fbfbfb] pointer-events-none z-0 transition-opacity duration-700 ease-in-out ${
          isLight ? "opacity-100" : "opacity-0"
        }`}
      />

      {activeHero === "hero1" ? (
        <div className="relative w-full min-h-[100svh] lg:h-full flex items-center justify-center pointer-events-none">
          {/* DAQ-inspired animated SVG and liquid fluid background */}
          <motion.div
            className="absolute inset-0 z-0 will-change-transform"
            style={hasMounted ? { y: yParallaxGlobe, opacity: opacityParallaxGlobe } : undefined}
          >
            <DaqBackgroundVisual isLight={isLight} />
          </motion.div>

          <div className="relative z-10 w-full max-w-[1920px] mx-auto pointer-events-auto min-h-[100svh] lg:h-full pt-24 sm:pt-32 md:pt-40 pb-24 sm:pb-28 lg:pb-0 flex flex-col justify-center">
            <div className="w-full px-4 sm:px-6 md:px-0 md:w-[78%] md:ml-[10.8%] flex flex-col items-start justify-start text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isAppReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={hasMounted ? { y: yParallaxText, opacity: opacityParallaxText } : undefined}
                className="max-w-5xl lg:max-w-6xl will-change-transform"
              >
                {/* Minimal Trust Separator */}
                <div
                  className={`mb-4 sm:mb-6 font-mono text-xs sm:text-sm md:text-base uppercase tracking-[0.14em] flex flex-wrap justify-start items-center gap-x-3 sm:gap-x-4 gap-y-1.5 transition-colors duration-700 ease-in-out ${
                    isLight ? "text-neutral-700" : "text-white/50"
                  }`}
                >
                  <span className={isLight ? "text-neutral-700 font-medium" : "text-white/70"}>
                    Est. 2003
                  </span>
                  <span className={isLight ? "text-black/25" : "text-white/20"}>/</span>
                  <span className={isLight ? "text-neutral-700 font-medium" : "text-white/70"}>
                    India &amp; USA
                  </span>
                  <span className={isLight ? "text-black/25" : "text-white/20"}>/</span>
                  <span
                    className={
                      isLight
                        ? "text-brand-accent font-semibold"
                        : "text-white/90 font-medium"
                    }
                  >
                    AI &amp; Cloud Native
                  </span>
                </div>

                {/* Trustworthy Minimal Header with Light/Bold split and rotating words */}
                <DaqAnimatedTitle isLight={isLight} />
                
                {/* Supporting Minimal Description (Monospace, highly tracked with AI focus) */}
                <p
                  className={`font-mono text-sm sm:text-base md:text-[17px] leading-[1.7] sm:leading-[1.8] tracking-[0.06em] sm:tracking-[0.1em] uppercase max-w-2xl mb-8 sm:mb-12 transition-colors duration-700 ease-in-out ${
                    isLight ? "text-neutral-700 font-medium" : "text-white/50 font-normal"
                  }`}
                >
                  Delivering intelligent software, autonomous AI workflows, and robust cloud platforms since 2003 across India and the USA.
                </p>
                
                {/* Hero Primary CTA Button */}
                <div className="flex items-center justify-start">
                  <a
                    href="#contact"
                    className={`group inline-flex items-center gap-4 sm:gap-6 border px-7 sm:px-9 py-3.5 sm:py-4 rounded-full transition-all duration-300 cursor-pointer ${
                      isLight
                        ? "border-brand-accent bg-brand-accent hover:bg-[#ff4500] text-white shadow-[0_4px_20px_rgba(255,90,0,0.35)] hover:shadow-[0_6px_28px_rgba(255,90,0,0.5)]"
                        : "border-white/20 hover:border-brand-accent hover:bg-white/[0.06] bg-transparent text-white"
                    }`}
                  >
                    <span
                      className={`font-mono text-sm sm:text-base uppercase tracking-[0.14em] font-semibold transition-colors duration-300 ${
                        isLight
                          ? "text-white"
                          : "text-white/90 group-hover:text-white"
                      }`}
                    >
                      START PROJECT
                    </span>
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isLight
                          ? "text-white"
                          : "text-white/60 group-hover:text-white"
                      }`}
                    />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom-Center Minimal Scroll Indicator */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={isAppReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={hasMounted ? { y: yParallaxBottom, opacity: opacityParallaxBottom } : undefined}
            onClick={handleScrollDown}
            aria-label="Scroll to next section"
            className={`group absolute bottom-6 sm:bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2.5 py-1.5 px-2 bg-transparent border-0 transition-colors duration-300 pointer-events-auto cursor-pointer ${
              isLight
                ? "text-neutral-600 hover:text-neutral-900"
                : "text-white/55 hover:text-white"
            }`}
          >
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-medium">
              SCROLL
            </span>
            <span
              className={`flex items-center justify-center w-7 h-7 rounded-full border transition-colors duration-300 ${
                isLight
                  ? "border-neutral-400/50 text-neutral-500 group-hover:border-neutral-800 group-hover:text-neutral-800"
                  : "border-white/20 text-white/50 group-hover:border-white/50 group-hover:text-white/85"
              }`}
            >
              <motion.span
                animate={{ y: [-1, 2, -1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center justify-center"
              >
                <ArrowDown className="w-3.5 h-3.5 stroke-[1.75]" />
              </motion.span>
            </span>
          </motion.button>

          {/* Huge Faint Watermark (Bottom Right) */}
          <motion.div
            style={hasMounted ? { y: yParallaxBottom, opacity: opacityParallaxBottom } : undefined}
            className={`absolute bottom-6 right-4 sm:bottom-8 sm:right-6 md:right-[10.8%] pointer-events-none select-none z-10 will-change-transform ${
              isLight ? "mix-blend-multiply" : "mix-blend-screen"
            }`}
          >
            <div className="flex flex-col items-end opacity-[0.08]">
              <span
                className={`font-sans font-black text-[90px] xs:text-[120px] sm:text-[180px] md:text-[220px] leading-[0.75] tracking-tighter z-20 transition-colors duration-700 ease-in-out ${
                  isLight ? "text-neutral-900" : "text-white/80"
                }`}
              >
                23
              </span>
              <span
                className={`font-mono text-xs sm:text-base tracking-[0.25em] uppercase mr-1 mt-1 transition-colors duration-700 ease-in-out ${
                  isLight ? "text-neutral-800 font-semibold" : "text-white/50"
                }`}
              >
                Years
              </span>
            </div>
          </motion.div>
        </div>
      ) : (
        <>
          {/* ── Background Earth Globe Visual (Cinematic Orbit with Warm Atmospheric Sunrise) ── */}
          <motion.div
            className="absolute inset-0 z-0 will-change-transform"
            style={hasMounted ? { y: yParallaxGlobe, opacity: opacityParallaxGlobe } : undefined}
          >
            <HeroGlobeVisual isLight={isLight} />
          </motion.div>

          {/* ── Main Hero Content Area ── */}
          <div className="relative z-10 pointer-events-none min-h-[100svh] lg:h-full w-full flex items-center justify-center">
            {/* Centered Giant Display Typography & Complete Partner Value Elements */}
            <div className="relative lg:absolute lg:left-1/2 lg:top-1/2 w-full lg:-translate-x-1/2 lg:-translate-y-1/2 px-4 sm:px-6 md:px-10 pointer-events-auto pt-24 sm:pt-32 pb-20 sm:pb-24 lg:py-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={isAppReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                style={hasMounted ? { y: yParallaxText, opacity: opacityParallaxText } : undefined}
                className="relative mx-auto flex flex-col items-center max-w-5xl will-change-transform"
              >
                {/* ── Minimal Typographic Slash-Style Eyebrow ── */}
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={isAppReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-3 sm:mb-5 font-mono text-xs sm:text-sm md:text-base font-semibold uppercase tracking-[0.16em] select-none transition-colors duration-700 ease-in-out"
                >
                  <div className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-4 gap-y-1.5">
                    <span className={isLight ? "text-black/60" : "text-white/60"}>
                      AI-Native Systems
                    </span>
                    <span className={isLight ? "text-black/20" : "text-white/20"}>/</span>
                    <span className={isLight ? "text-black/60" : "text-white/60"}>
                      Global Delivery
                    </span>
                  </div>
                </motion.div>

                {/* ── Strong Company-Level Headline (2 Distinct Lines) ── */}
                <div className="relative flex flex-col items-center max-w-4xl lg:max-w-5xl w-full">
                  <h1 className="text-center font-sans font-bold uppercase leading-[1.08] tracking-tight text-[clamp(1.65rem,4.4vw,4.15rem)] cursor-default select-none">
                    <div className="flex flex-col items-center justify-center gap-y-1 sm:gap-y-1.5">
                      {headlineLines.map((line, lineIndex) => (
                        <div
                          key={lineIndex}
                          className="overflow-hidden flex items-center justify-center gap-x-2 sm:gap-x-3.5 md:gap-x-4 whitespace-nowrap"
                        >
                          {line.map((word, wordIndex) => {
                            const globalIndex = lineIndex * 2 + wordIndex;
                            return (
                              <motion.span
                                key={word}
                                initial={{ opacity: 0, y: 35 }}
                                animate={isAppReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
                                transition={{
                                  duration: 0.8,
                                  delay: 0.18 + globalIndex * 0.08,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                whileHover={{
                                  y: -6,
                                  scale: 1.02,
                                  transition: { type: "spring", stiffness: 450, damping: 14 },
                                }}
                                className="relative inline-block cursor-pointer will-change-transform select-none"
                              >
                                {/* Dark Theme Gradient Text Layer */}
                                <span
                                  className={`inline-block text-transparent bg-clip-text elysium-animated-gradient transition-opacity duration-700 ease-in-out ${
                                    isLight ? "opacity-0" : "opacity-100"
                                  }`}
                                  style={{
                                    WebkitTextStroke: "1px rgba(255, 255, 255, 0.10)",
                                  }}
                                >
                                  {word}
                                </span>

                                {/* Light Theme Gradient Text Layer */}
                                <span
                                  aria-hidden="true"
                                  className={`absolute inset-0 text-transparent bg-clip-text elysium-animated-gradient-light transition-opacity duration-700 ease-in-out ${
                                    isLight ? "opacity-100" : "opacity-0"
                                  }`}
                                >
                                  {word}
                                </span>
                              </motion.span>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </h1>
                </div>

                {/* ── Concise Supporting Copy, Primary & Secondary CTAs & Frosted Credibility Pills ── */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={isAppReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.9, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-4 sm:mt-5 flex flex-col items-center text-center max-w-2xl mx-auto"
                >
                  {/* Concise Supporting Copy */}
                  <p
                    className={`font-sans text-sm sm:text-[16px] md:text-[18px] font-normal leading-relaxed tracking-normal max-w-2xl mx-auto transition-colors duration-700 ease-in-out ${
                      isLight ? "text-black" : "text-white/70"
                    }`}
                  >
                    Engineering scalable software, autonomous AI workflows, and enterprise cloud architectures. We build, scale, and support mission-critical digital products.
                  </p>

                  {/* ── Call To Action Buttons ── */}
                  <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
                    {/* Primary Button */}
                    <a
                      href="#contact"
                      className={`group relative inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 h-[46px] sm:h-[52px] rounded-full font-sans text-sm sm:text-[17px] font-medium tracking-tight transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto ${
                        isLight
                          ? "bg-neutral-900 text-white hover:bg-black shadow-[0_2px_12px_rgba(0,0,0,0.12)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                          : "bg-white text-neutral-950 hover:bg-neutral-100 shadow-[0_2px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_24px_rgba(255,255,255,0.22)]"
                      }`}
                    >
                      <span>Start a Conversation</span>
                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isLight
                            ? "text-neutral-400 group-hover:text-white"
                            : "text-neutral-500 group-hover:text-neutral-950"
                        }`}
                      />
                    </a>

                    {/* Secondary Button */}
                    <a
                      href="#services"
                      className={`group relative inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 h-[46px] sm:h-[52px] rounded-full font-sans text-sm sm:text-[17px] font-medium tracking-tight bg-transparent transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto ${
                        isLight
                          ? "border border-black/15 hover:border-black/30 text-neutral-800 hover:text-black"
                          : "border border-white/15 hover:border-white/30 text-white/85 hover:text-white"
                      }`}
                    >
                      <span>Explore Services</span>
                      <ArrowRight className="w-4 h-4 text-brand-accent transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* ── Right-Side Connected Stats Timeline (Matching User Reference) ── */}
            <motion.div
              style={{ y: yParallaxBottom, opacity: opacityParallaxBottom }}
              className="absolute right-6 sm:right-10 md:right-[10.8%] top-[30%] -translate-y-1/2 hidden xl:block z-20"
            >
              <HeroStatsTimeline isLight={isLight} />
            </motion.div>

            {/* ── Bottom-Left Automatically Rotating Context Statement ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isAppReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={hasMounted ? { y: yParallaxBottom, opacity: opacityParallaxBottom } : undefined}
              className="absolute bottom-8 sm:bottom-10 md:bottom-12 left-6 sm:left-10 md:left-[10.8%] hidden xl:block z-20"
            >
              <HeroRotatingStatement isLight={isLight} />
            </motion.div>

            {/* ── Bottom-Center Minimal Scroll Indicator ── */}
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 15 }}
              animate={isAppReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ duration: 0.9, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={hasMounted ? { y: yParallaxBottom, opacity: opacityParallaxBottom } : undefined}
              onClick={handleScrollDown}
              aria-label="Scroll to next section"
              className={`group absolute bottom-8 sm:bottom-10 md:bottom-12 left-1/2 -translate-x-1/2 inline-flex items-center gap-2.5 py-1.5 px-2 bg-transparent border-0 transition-colors duration-300 pointer-events-auto cursor-pointer z-20 ${
                isLight
                  ? "text-neutral-600 hover:text-neutral-900"
                  : "text-white/55 hover:text-white"
              }`}
            >
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase font-medium">
                SCROLL
              </span>
              <span
                className={`flex items-center justify-center w-7 h-7 rounded-full border transition-colors duration-300 ${
                  isLight
                    ? "border-neutral-400/50 text-neutral-500 group-hover:border-neutral-800 group-hover:text-neutral-800"
                    : "border-white/20 text-white/50 group-hover:border-white/50 group-hover:text-white/85"
                }`}
              >
                <motion.span
                  animate={{ y: [-1, 2, -1] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  className="flex items-center justify-center"
                >
                  <ArrowDown className="w-3.5 h-3.5 stroke-[1.75]" />
                </motion.span>
              </span>
            </motion.button>
          </div>
        </>
      )}
    </section>
  );
}

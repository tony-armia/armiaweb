"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, ChevronDown } from "lucide-react";
import { EASE_CUSTOM } from "@/lib/motion";
import { useSmoothScroll } from "@/components/parallax/SmoothScrollProvider";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_ITEMS = [
  { label: "HOME", href: "/" },
  { label: "COMPANY", href: "/company" },
  { label: "SERVICES", href: "/services" },
  { label: "PRODUCTS", href: "/products" },
  { label: "TECHNOLOGY", href: "/technology" },
  { label: "PORTFOLIO", href: "/portfolio" },
  { label: "INSIGHTS", href: "/insights" },
  { label: "CAREERS", href: "/careers" },
] as const;

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const [activeHero, setActiveHero] = useState<"hero1" | "hero2">("hero1");
  const { stop, start } = useSmoothScroll();

  // Track active hero from URL and custom event
  useEffect(() => {
    const syncFromUrl = () => {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams(window.location.search);
      const raw = params.get("hero")?.toLowerCase().replace(/[\s+_-]/g, "");
      if (raw === "hero2" || raw === "2") setActiveHero("hero2");
      else if (raw === "hero1" || raw === "1") setActiveHero("hero1");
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

  const handleHeroChange = (val: "hero1" | "hero2") => {
    setActiveHero(val);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("hero", val === "hero2" ? "Hero 2" : "Hero 1");
      window.history.replaceState({}, "", url.toString());
      window.dispatchEvent(new CustomEvent("heroChange", { detail: val }));
    }
  };

  // Track theme changes so header can adapt contrast
  useEffect(() => {
    const check = () => {
      const isHtmlLight = document.documentElement.classList.contains("light");
      const isHeroLightEl = !!document.querySelector('[data-theme="hero-light"]');
      setIsLight(isHtmlLight || isHeroLightEl);
    };
    check();

    window.addEventListener("themeChange", check);
    window.addEventListener("storage", check);

    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
      subtree: true,
    });
    return () => {
      window.removeEventListener("themeChange", check);
      window.removeEventListener("storage", check);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!isHome) {
        setIsPastHero(window.scrollY > 20);
        return;
      }
      const hero = document.getElementById("home");
      if (!hero) {
        setIsPastHero(window.scrollY > 80);
        return;
      }
      const heroBottom = hero.getBoundingClientRect().bottom;
      setIsPastHero(heroBottom <= 70);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      start();
    };
  }, [isMobileMenuOpen, stop, start]);

  // Adaptive frosted glass — light theme gets white frosted, dark gets dark frosted
  const solidBg = isLight
    ? "bg-white/85 backdrop-blur-md border-b border-black/[0.08] shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
    : "bg-[#0a0a0a]/85 backdrop-blur-md border-b border-white/[0.07] shadow-[0_4px_24px_rgba(0,0,0,0.5)]";

  // In light mode: dark text; in dark mode: white text
  const isDark = !isLight;

  // Pill button styles — adapt to theme without orange borders
  const pillDark = "bg-black/[0.05] hover:bg-black/[0.10] border-black/[0.12] hover:border-black/[0.22] text-neutral-800";
  const pillLight = "bg-white/[0.08] hover:bg-white/[0.15] border-white/[0.18] hover:border-white/[0.30] text-white";
  const pillBase = isDark ? pillLight : pillDark;

  // Menu button
  const menuBtnBase = isDark
    ? "bg-white/[0.07] hover:bg-white/[0.14] text-white border-white/[0.15] hover:border-white/[0.30]"
    : "bg-black/[0.05] hover:bg-black/[0.10] text-neutral-800 border-black/[0.12] hover:border-black/[0.22]";

  // Logo: white logo for dark, colour logo for light
  const logoSrc = isDark ? "/images/armialogo.svg" : "/images/armialogo-light.svg";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 select-none ${
          !isPastHero
            ? "bg-transparent border-transparent shadow-none"
            : solidBg
        }`}
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0 h-16 md:h-20 flex items-center">
          <div className="w-full md:w-[78%] md:ml-[10.8%] flex items-center justify-between gap-2">
            {/* Logo */}
            <Link
              href="/"
              className="group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 rounded-sm shrink-0 bg-transparent border-none shadow-none"
            >
              <div className="relative h-9 w-28 sm:h-11 sm:w-32 md:h-14 md:w-60 flex items-center bg-transparent">
                <Image
                  src={logoSrc}
                  alt="Armia Systems"
                  fill
                  className="object-contain object-left transition-opacity duration-300"
                  priority
                  sizes="(max-width: 768px) 112px, 240px"
                />
              </div>
            </Link>

            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {isHome ? (
                /* Hero Switcher Dropdown */
                <div className="relative flex items-center">
                  <select
                    value={activeHero}
                    onChange={(e) => handleHeroChange(e.target.value as "hero1" | "hero2")}
                    aria-label="Hero Version Switcher"
                    suppressHydrationWarning
                    className={`appearance-none backdrop-blur-md border text-xs sm:text-base font-mono tracking-wide pl-3.5 pr-8 sm:pl-4 sm:pr-9 h-[38px] sm:h-[42px] md:h-[44px] rounded-full outline-none focus:border-neutral-500 transition-all duration-300 cursor-pointer shadow-sm ${pillBase}`}
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    <option value="hero1" className={isDark ? "bg-neutral-900 text-white" : "bg-white text-neutral-900"}>Hero 1</option>
                    <option value="hero2" className={isDark ? "bg-neutral-900 text-white" : "bg-white text-neutral-900"}>Hero 2</option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 opacity-80"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  />
                </div>
              ) : pathname === "/products" || pathname === "/services" || pathname === "/company" || pathname === "/technology" || pathname === "/careers" || pathname === "/portfolio" || pathname === "/insights" ? (
                <Link
                  href="/"
                  className={`hidden sm:inline-flex items-center gap-2 px-3 sm:px-3.5 h-[38px] sm:h-[42px] md:h-[44px] rounded-full border text-xs sm:text-base font-mono tracking-wide backdrop-blur-md transition-all duration-300 group ${pillBase}`}
                  style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                >
                  <span
                    className="font-bold transition-transform duration-300 group-hover:-translate-x-0.5"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    ←
                  </span>
                  <span
                    className="text-xs sm:text-sm font-semibold tracking-wider transition-colors"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    HOME
                  </span>
                </Link>
              ) : pathname.startsWith("/services/") ? (
                <Link
                  href="/services"
                  className={`hidden sm:inline-flex items-center gap-2 px-3 sm:px-3.5 h-[38px] sm:h-[42px] md:h-[44px] rounded-full border text-xs sm:text-base font-mono tracking-wide backdrop-blur-md transition-all duration-300 group ${pillBase}`}
                  style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                >
                  <span
                    className="font-bold transition-transform duration-300 group-hover:-translate-x-0.5"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    ←
                  </span>
                  <span
                    className="text-xs sm:text-sm font-semibold tracking-wider transition-colors"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    ALL SERVICES
                  </span>
                </Link>
              ) : pathname.startsWith("/products/") ? (
                <Link
                  href="/products"
                  className={`hidden sm:inline-flex items-center gap-2 px-3 sm:px-3.5 h-[38px] sm:h-[42px] md:h-[44px] rounded-full border text-xs sm:text-base font-mono tracking-wide backdrop-blur-md transition-all duration-300 group ${pillBase}`}
                  style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                >
                  <span
                    className="font-bold transition-transform duration-300 group-hover:-translate-x-0.5"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    ←
                  </span>
                  <span
                    className="text-xs sm:text-sm font-semibold tracking-wider transition-colors"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    ALL PRODUCTS
                  </span>
                </Link>
              ) : pathname.startsWith("/insights/") ? (
                <Link
                  href="/insights"
                  className={`hidden sm:inline-flex items-center gap-2 px-3 sm:px-3.5 h-[38px] sm:h-[42px] md:h-[44px] rounded-full border text-xs sm:text-base font-mono tracking-wide backdrop-blur-md transition-all duration-300 group ${pillBase}`}
                  style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                >
                  <span
                    className="font-bold transition-transform duration-300 group-hover:-translate-x-0.5"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    ←
                  </span>
                  <span
                    className="text-xs sm:text-sm font-semibold tracking-wider transition-colors"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    ALL INSIGHTS
                  </span>
                </Link>
              ) : (
                <Link
                  href="/portfolio"
                  className={`hidden sm:inline-flex items-center gap-2 px-3 sm:px-3.5 h-[38px] sm:h-[42px] md:h-[44px] rounded-full border text-xs sm:text-base font-mono tracking-wide backdrop-blur-md transition-all duration-300 group ${pillBase}`}
                  style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                >
                  <span
                    className="font-bold transition-transform duration-300 group-hover:-translate-x-0.5"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    ←
                  </span>
                  <span
                    className="text-xs sm:text-sm font-semibold tracking-wider transition-colors"
                    style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                  >
                    ALL PORTFOLIO
                  </span>
                </Link>
              )}

              {/* Theme Toggle */}
              <ThemeToggle isPastHero={isPastHero} />

              {/* Menu Button */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((v) => !v)}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav"
                className={`group relative flex items-center gap-1.5 sm:gap-3 h-[38px] sm:h-[42px] md:h-[44px] pl-3 pr-1.5 sm:pl-4.5 sm:pr-2 rounded-full font-mono text-xs sm:text-base tracking-[0.12em] sm:tracking-[0.14em] uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 backdrop-blur-md border shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:shadow-md ${menuBtnBase}`}
                style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
              >
                <div className="flex flex-col justify-center items-center gap-[3.5px] sm:gap-[4px] w-3.5 sm:w-4" aria-hidden="true">
                  <span
                    className="block h-[1.5px] w-3 sm:w-3.5 rounded-full transition-all duration-300 group-hover:w-4 group-hover:translate-x-0.5"
                    style={{ backgroundColor: isDark ? "#ffffff" : "#1a1a1a" }}
                  />
                  <span
                    className="block h-[1.5px] w-3.5 sm:w-4 rounded-full opacity-80 transition-all duration-300 group-hover:w-3 group-hover:-translate-x-0.5"
                    style={{ backgroundColor: isDark ? "#ffffff" : "#1a1a1a" }}
                  />
                </div>

                <span
                  className="font-semibold transition-colors duration-300"
                  style={{ color: isDark ? "#ffffff" : "#1a1a1a" }}
                >
                  MENU
                </span>

                <div className="flex items-center justify-center h-6 w-6 sm:h-7 sm:w-7 rounded-full bg-brand-accent text-white shadow-[0_0_10px_rgba(255,90,0,0.4)] transition-all duration-300 group-hover:bg-[#ff4500] group-hover:scale-105 shrink-0">
                  <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white stroke-[2.5] transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Full-screen Mobile Navigation Overlay ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            data-lenis-prevent
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.45, ease: EASE_CUSTOM }}
            className="fixed inset-0 z-50 h-[100dvh] flex flex-col bg-[#060606] text-white overflow-hidden"
          >
            {/* Fixed Top Menu Header */}
            <div className="shrink-0 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0 pt-5 sm:pt-7">
              <div className="w-full md:w-[78%] md:ml-[10.8%] flex items-center justify-between border-b border-white/10 pb-5 sm:pb-6">
                <span className="font-mono text-xs sm:text-base tracking-[0.14em] text-white/70 uppercase">
                  NAVIGATION
                </span>
                <div className="flex items-center gap-2 sm:gap-3">
                  {/* Theme toggle in menu */}
                  <ThemeToggle inMenu />

                  <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="group flex items-center gap-2 sm:gap-3 h-[38px] sm:h-[42px] pl-3 sm:pl-4 pr-1.5 sm:pr-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-mono text-xs sm:text-base tracking-[0.14em] uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent cursor-pointer"
                  >
                    <span className="font-semibold text-white/90 group-hover:text-white">CLOSE</span>
                    <div className="flex items-center justify-center h-6 w-6 sm:h-7 sm:w-7 rounded-full bg-brand-accent text-white shadow-[0_0_10px_rgba(255,90,0,0.4)] transition-transform duration-300 group-hover:rotate-90 shrink-0">
                      <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Navigation Links Area */}
            <nav
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0 py-8 sm:py-10"
            >
              <div className="w-full md:w-[78%] md:ml-[10.8%] flex flex-col divide-y divide-white/[0.06]">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + idx * 0.035, duration: 0.35 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`group flex items-center justify-between w-full font-sans text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight hover:text-brand-accent transition-colors focus:outline-none focus-visible:text-brand-accent py-3.5 sm:py-4 ${
                          isActive ? "text-brand-accent" : "text-white"
                        }`}
                      >
                        <span className="flex items-baseline gap-4 sm:gap-5">
                          <span
                            className={`font-mono text-xs transition-colors ${
                              isActive
                                ? "text-brand-accent"
                                : "text-white/35 group-hover:text-brand-accent"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <span
                          className={`flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border transition-all duration-300 shrink-0 ${
                            isActive
                              ? "border-brand-accent/60 bg-brand-accent/15"
                              : "border-white/10 group-hover:border-brand-accent/60 group-hover:bg-brand-accent/15"
                          }`}
                        >
                          <ChevronRight
                            className={`w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-0.5 transition-all ${
                              isActive
                                ? "text-brand-accent"
                                : "text-white/45 group-hover:text-brand-accent"
                            }`}
                          />
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </nav>

            {/* Fixed Subtle Menu Footer */}
            <div className="shrink-0 w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0 pb-6 sm:pb-8">
              <div className="w-full md:w-[78%] md:ml-[10.8%] pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-xs tracking-[0.12em] uppercase text-white/45">
                <span>CHICAGO &bull; INFOPARK KOCHI</span>
                <a
                  href="tel:+13124236728"
                  className="hover:text-brand-accent transition-colors"
                >
                  +1 (312) 423-6728
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

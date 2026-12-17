"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Briefcase,
  Calendar,
  Clock,
  ChevronDown,
  Users,
  BookOpen,
  Code2,
  Gamepad2,
  PartyPopper,
  Upload,
  CheckCircle2,
  X,
  Mail,
  Search,
  Heart,
  Shield,
  GraduationCap,
  TrendingUp,
  Award,
  FileText,
} from "lucide-react";
import { GridLines } from "@/components/ui/GridLines";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useSmoothScroll } from "@/components/parallax/SmoothScrollProvider";
import { EASE_CUSTOM, VIEWPORT_ONCE } from "@/lib/motion";
import {
  CAREERS_HERO,
  CAREERS_CTA,
  EMPLOYEE_BENEFITS,
  JOB_DEPARTMENTS,
  JOB_OPENINGS,
  LIFE_AT_ARMIA,
  type JobDepartment,
  type JobOpening,
  type CulturePillar,
  type EmployeeBenefit,
} from "@/data/careers";

const PILLAR_ICONS: Record<CulturePillar["iconKey"], React.ElementType> = {
  team: Users,
  learning: BookOpen,
  craft: Code2,
  play: Gamepad2,
  celebrate: PartyPopper,
};

const BENEFIT_ICONS: Record<EmployeeBenefit["iconKey"], React.ElementType> = {
  calendar: Calendar,
  heart: Heart,
  shield: Shield,
  graduation: GraduationCap,
  trending: TrendingUp,
  award: Award,
  users: Users,
  file: FileText,
  medshield: Shield,
};

const GENERAL_ROLE_TITLE = "General Application / Open Talent Pool";

export function CareersPageView() {
  const [selectedDepartment, setSelectedDepartment] =
    useState<JobDepartment>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedJobId, setExpandedJobId] = useState<string | null>(
    JOB_OPENINGS[0]?.id ?? null
  );
  const [showBenefits, setShowBenefits] = useState(false);
  const [applyRole, setApplyRole] = useState<string | null>(null);
  const { stop, start } = useSmoothScroll();
  const [applicant, setApplicant] = useState({
    jobTitle: "",
    firstName: "",
    lastName: "",
    email: "",
    altEmail: "",
    phone: "",
    experience: "",
    qualification: "",
    skills: "",
    certifications: "",
    domain: "",
    currentSalary: "",
    portfolio: "",
    note: "",
  });
  const [resumeName, setResumeName] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = (job: JobOpening) => {
    if (!normalizedQuery) return true;
    const haystack = [
      job.title,
      job.department,
      job.region,
      job.location,
      job.experience,
      job.qualification,
      job.employmentType,
      job.postedDate,
      job.summary,
      ...job.skills,
      ...job.responsibilities,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  };

  const filteredJobs = JOB_OPENINGS.filter(
    (job) =>
      (selectedDepartment === "All" || job.department === selectedDepartment) &&
      matchesSearch(job)
  );

  const getDeptCount = (dept: JobDepartment) =>
    JOB_OPENINGS.filter(
      (j) =>
        (dept === "All" || j.department === dept) &&
        matchesSearch(j)
    ).length;

  const syncExpandedForFilters = (
    dept: JobDepartment,
    qRaw: string
  ) => {
    const q = qRaw.trim().toLowerCase();
    const firstMatch = JOB_OPENINGS.find((job) => {
      if (dept !== "All" && job.department !== dept) return false;
      if (!q) return true;
      return [
        job.title,
        job.department,
        job.region,
        job.location,
        job.experience,
        job.qualification,
        job.employmentType,
        job.postedDate,
        job.summary,
        ...job.skills,
        ...job.responsibilities,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
    setExpandedJobId(firstMatch?.id ?? null);
  };

  useEffect(() => {
    if (!applyRole) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setApplyRole(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      start();
    };
  }, [applyRole, stop, start]);

  const openApplyModal = (roleTitle: string) => {
    setIsSubmitted(false);
    setApplicant((prev) => ({
      ...prev,
      jobTitle: roleTitle === GENERAL_ROLE_TITLE ? "" : roleTitle,
    }));
    setApplyRole(roleTitle);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicant.firstName.trim() || !applicant.email.trim()) return;
    setIsSubmitted(true);
  };

  const resetAndClose = () => {
    setApplyRole(null);
    setIsSubmitted(false);
    setApplicant({
      jobTitle: "",
      firstName: "",
      lastName: "",
      email: "",
      altEmail: "",
      phone: "",
      experience: "",
      qualification: "",
      skills: "",
      certifications: "",
      domain: "",
      currentSalary: "",
      portfolio: "",
      note: "",
    });
    setResumeName("");
  };

  return (
    <div className="relative w-full min-h-screen transition-colors duration-400 select-none">
      {/* Architectural Background Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridLines />
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          1. CAREERS HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="careers-hero"
        data-theme="section"
        className="relative z-10 w-full pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-12 border-b border-white/[0.08]"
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
                <span className="text-brand-accent font-semibold">CAREERS</span>
              </div>

              <Link
                href="/"
                className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-xs sm:text-sm tracking-[0.14em] uppercase text-white/80 hover:text-brand-accent transition-colors group font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span>BACK TO HOME</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE_CUSTOM }}
              className="mb-3"
            >
              <SectionEyebrow number="01" label={CAREERS_HERO.eyebrow} />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_CUSTOM }}
                className="lg:col-span-6"
              >
                <h1 className="font-sans text-[clamp(2.1rem,4.4vw,4.2rem)] font-light tracking-[-0.035em] leading-[1.03] text-white">
                  {CAREERS_HERO.headlineTop}{" "}
                  <span className="block font-normal text-brand-accent">
                    {CAREERS_HERO.headlineAccent}
                  </span>
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: EASE_CUSTOM }}
                className="lg:col-span-6 pt-1 space-y-5"
              >
                <p className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.75] max-w-xl">
                  {CAREERS_HERO.summary}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#careers-openings"
                    className="inline-flex items-center gap-2.5 h-[44px] px-5 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,90,0,0.3)]"
                  >
                    <span>VIEW OPEN ROLES</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => openApplyModal(GENERAL_ROLE_TITLE)}
                    className="inline-flex items-center gap-2 h-[44px] px-5 rounded-full border border-white/[0.15] hover:border-brand-accent/60 text-white hover:text-brand-accent font-mono text-xs tracking-[0.12em] uppercase font-medium transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-brand-accent" />
                    <span>UPLOAD RESUME</span>
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Great Place To Work Certified Recognition Banner */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE_CUSTOM }}
              className="mt-8 sm:mt-10 rounded-2xl border border-white/[0.12] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            >
              <div
                className="lg:col-span-7 bg-white px-5 py-4 sm:px-8 sm:py-6 flex items-center justify-center"
                style={{ backgroundColor: "#ffffff" }}
              >
                <Image
                  src="/images/great-place-to-work-banner.png"
                  alt="We are Great Place To Work Certified India — Sep 2023 to Sep 2024"
                  width={1024}
                  height={262}
                  priority
                  className="w-full h-auto max-w-[660px] object-contain"
                />
              </div>

              <div
                data-theme="dark"
                className="lg:col-span-5 bg-[#101114] px-5 py-5 sm:px-7 sm:py-6 flex flex-col justify-center gap-2 border-t lg:border-t-0 lg:border-l border-white/[0.08]"
                style={{ backgroundColor: "#101114" }}
              >
                <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold">
                  <span className="h-2 w-2 rounded-full bg-brand-accent inline-block" />
                  <span>CERTIFIED WORKPLACE</span>
                </div>
                <p className="font-sans text-sm sm:text-[15px] text-white/85 leading-[1.65]">
                  This recognition reflects the passionate, collaborative people across Armia—committed to building a supportive environment where teams innovate and grow together.
                </p>
              </div>
            </motion.div>

            {/* Compact 3-Column Careers Highlight Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_CUSTOM }}
              className="live-border-card mt-5 sm:mt-6 rounded-2xl bg-[#0d0d0d] overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
                {CAREERS_HERO.stats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className="px-5 py-4 sm:px-6 sm:py-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-sans text-lg sm:text-xl font-medium tracking-tight text-brand-accent leading-none">
                        {stat.value}
                      </div>
                      <div className="font-mono text-xs tracking-[0.12em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1] mt-2">
                        {stat.label}
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-white/25 tracking-widest shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          2. CURRENT OPENINGS — FILTERABLE & EXPANDABLE ROLE DIRECTORY
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="careers-openings"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 md:py-20 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            {/* Section Header + Search & Department/Location Filter Bar */}
            <div className="space-y-6 mb-8 sm:mb-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div>
                  <SectionEyebrow number="02" label="CURRENT OPENINGS" className="!mb-3" />
                  <h2 className="font-sans text-[clamp(1.85rem,3.4vw,3.1rem)] font-light tracking-[-0.03em] leading-[1.06] text-white">
                    Open positions in{" "}
                    <span className="text-brand-accent font-normal">
                      India &amp; USA.
                    </span>
                  </h2>
                </div>

                {/* Live Job Search Input */}
                <div className="w-full lg:w-[380px] xl:w-[420px]">
                  <label htmlFor="careers-job-search" className="sr-only">
                    Search open positions by title, skill, location, or keyword
                  </label>
                  <div className="relative flex items-center">
                    <Search
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 w-4 h-4 text-brand-accent"
                    />
                    <input
                      id="careers-job-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSearchQuery(val);
                        syncExpandedForFilters(
                          selectedDepartment,
                          val
                        );
                      }}
                      placeholder="Search role, skill, location, or stack..."
                      className="w-full h-[46px] pl-11 pr-10 rounded-full bg-[#0d0d0d] border border-white/[0.12] focus:border-brand-accent font-sans text-sm text-[#111111] dark:text-white placeholder:text-[#5a5a5a] dark:placeholder:text-white/35 focus:outline-none transition-colors [&::-webkit-search-cancel-button]:hidden"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          syncExpandedForFilters(
                            selectedDepartment,
                            ""
                          );
                        }}
                        aria-label="Clear job search"
                        className="absolute right-3 w-7 h-7 rounded-full flex items-center justify-center text-[#5a5a5a] dark:text-white/60 hover:text-brand-accent transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Department Filter Tabs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label="Filter open positions by department"
                  className="flex flex-wrap items-center gap-2"
                >
                  {JOB_DEPARTMENTS.map((dept) => {
                    const active = selectedDepartment === dept;
                    const count = getDeptCount(dept);
                    return (
                      <button
                        key={dept}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setSelectedDepartment(dept);
                          syncExpandedForFilters(
                            dept,
                            searchQuery
                          );
                        }}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-xs tracking-[0.08em] uppercase transition-all duration-200 cursor-pointer border ${
                          active
                            ? "bg-brand-accent border-brand-accent text-white shadow-[0_0_16px_rgba(255,90,0,0.3)]"
                            : "bg-white/[0.03] border-white/[0.1] text-white/75 hover:border-brand-accent/45 hover:text-white"
                        }`}
                      >
                        <span>{dept}</span>
                        <span
                          className={`text-[11px] font-semibold ${
                            active ? "text-white/90" : "text-brand-accent"
                          }`}
                        >
                          {String(count).padStart(2, "0")}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="font-mono text-xs tracking-[0.12em] uppercase text-[#5a5a5a] dark:text-[#a2a2a1] shrink-0">
                  SHOWING{" "}
                  <span className="text-brand-accent font-semibold">
                    {String(filteredJobs.length).padStart(2, "0")}
                  </span>{" "}
                  {filteredJobs.length === 1 ? "ROLE" : "ROLES"}
                </div>
              </div>
            </div>

            {/* Roles List */}
            <div className="space-y-4">
              {filteredJobs.map((job: JobOpening, idx: number) => {
                const isExpanded = expandedJobId === job.id;
                return (
                  <motion.article
                    key={job.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_CUSTOM }}
                    className={`rounded-2xl border bg-[#0d0d0d] transition-colors duration-300 overflow-hidden ${
                      isExpanded
                        ? "border-brand-accent/45"
                        : "border-white/[0.09] hover:border-white/20"
                    }`}
                  >
                    {/* Card Header / Toggle Row */}
                    <div className="p-5 sm:p-6 md:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                      <div className="space-y-2.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-full bg-brand-accent/12 text-brand-accent font-semibold">
                            {job.department}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/60">
                            <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/60">
                            <Briefcase className="w-3.5 h-3.5 text-brand-accent" />
                            {job.experience}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/55">
                            <Calendar className="w-3.5 h-3.5 text-brand-accent" />
                            Posted {job.postedDate}
                          </span>
                        </div>

                        <h3 className="font-sans text-xl sm:text-2xl font-normal text-white tracking-tight">
                          {job.title}
                        </h3>

                        <p className="font-sans text-sm sm:text-base text-[#5a5a5a] dark:text-[#a2a2a1] leading-relaxed max-w-3xl">
                          {job.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedJobId(isExpanded ? null : job.id)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-2 h-[42px] px-4 rounded-full border border-white/[0.12] hover:border-white/30 font-mono text-xs tracking-[0.1em] uppercase text-white/85 transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? "HIDE DETAILS" : "ROLE DETAILS"}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ${
                              isExpanded ? "rotate-180 text-brand-accent" : ""
                            }`}
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => openApplyModal(job.title)}
                          className="inline-flex items-center gap-2 h-[42px] px-5 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors cursor-pointer"
                        >
                          <span>APPLY NOW</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Expanded Specification Drawer */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_CUSTOM }}
                          className="overflow-hidden border-t border-white/[0.08]"
                        >
                          <div className="p-5 sm:p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                            {/* Key Responsibilities */}
                            <div className="lg:col-span-7 space-y-3">
                              <div className="font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold">
                                RESPONSIBILITIES &amp; ROLE SCOPE
                              </div>
                              <ul className="space-y-2.5">
                                {job.responsibilities.map((item) => (
                                  <li
                                    key={item}
                                    className="font-sans text-sm sm:text-[15px] text-white/85 leading-relaxed flex items-start gap-2.5"
                                  >
                                    <span className="text-brand-accent font-mono font-bold mt-0.5">
                                      +
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Skills & Metadata */}
                            <div className="lg:col-span-5 space-y-5">
                              <div>
                                <div className="font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold mb-3">
                                  SKILL SET &amp; PREFERRED EXPERIENCE
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {job.skills.map((skill) => (
                                    <span
                                      key={skill}
                                      className="font-mono text-xs px-3 py-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] text-white/85"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                <div>
                                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#5a5a5a] dark:text-[#a2a2a1]">
                                    QUALIFICATION
                                  </div>
                                  <div className="font-sans text-white font-medium mt-0.5">
                                    {job.qualification}
                                  </div>
                                </div>
                                <div>
                                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#5a5a5a] dark:text-[#a2a2a1]">
                                    SALARY / COMPENSATION
                                  </div>
                                  <div className="font-sans text-white font-medium mt-0.5">
                                    {job.compensation}
                                  </div>
                                </div>
                                <div>
                                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#5a5a5a] dark:text-[#a2a2a1]">
                                    EMPLOYMENT TYPE
                                  </div>
                                  <div className="font-sans text-white font-medium mt-0.5 inline-flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5 text-brand-accent" />
                                    <span>{job.employmentType}</span>
                                  </div>
                                </div>
                                <div>
                                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#5a5a5a] dark:text-[#a2a2a1]">
                                    JOB POSTED DATE
                                  </div>
                                  <div className="font-sans text-white font-medium mt-0.5">
                                    {job.postedDate}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}

              {filteredJobs.length === 0 && (
                <div className="rounded-2xl border border-white/[0.09] bg-[#0d0d0d] p-8 sm:p-10 text-center space-y-4">
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold">
                    NO MATCHING OPENINGS
                  </div>
                  <h3 className="font-sans text-xl sm:text-2xl font-light text-white">
                    No positions matched
                    {searchQuery.trim() ? ` “${searchQuery.trim()}”` : ""}
                    {selectedDepartment !== "All"
                      ? ` in ${selectedDepartment}`
                      : ""}.
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-[#5a5a5a] dark:text-[#a2a2a1] max-w-lg mx-auto leading-relaxed">
                    Try another keyword or clear your filters—or upload your resume directly so our hiring team can reach out when a matching role opens.
                  </p>
                  <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedDepartment("All");
                        setExpandedJobId(JOB_OPENINGS[0]?.id ?? null);
                      }}
                      className="h-[42px] px-5 rounded-full border border-white/[0.15] hover:border-brand-accent/60 font-mono text-xs tracking-[0.12em] uppercase text-white hover:text-brand-accent transition-colors cursor-pointer"
                    >
                      RESET SEARCH &amp; FILTERS
                    </button>
                    <button
                      type="button"
                      onClick={() => openApplyModal(GENERAL_ROLE_TITLE)}
                      className="inline-flex items-center gap-2 h-[42px] px-5 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>UPLOAD RESUME</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          3. LIFE @ ARMIA (BESPOKE PHOTO + 5 CULTURE FACTORS + OPTIONAL BENEFITS DRAWER)
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="careers-life"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16 md:py-20 border-b border-white/[0.08]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Protected Dark Culture Visual Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, ease: EASE_CUSTOM }}
                data-theme="dark"
                className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#0d0d0d] min-h-[360px] sm:min-h-[440px] flex flex-col justify-end p-6 sm:p-8"
                style={{ backgroundColor: "#0d0d0d" }}
              >
                <Image
                  src="/images/careers-culture.jpg"
                  alt="Armia Systems Engineering Culture at Infopark Kochi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15 pointer-events-none" />

                <div className="relative z-10 space-y-2.5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold">
                    <span className="h-2 w-2 rounded-full bg-brand-accent inline-block" />
                    <span>GREAT PLACE TO WORK®</span>
                  </div>
                  <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed max-w-md">
                    {LIFE_AT_ARMIA.photoCaption}
                  </p>
                </div>
              </motion.div>

              {/* Right 5 Life @ Armia Pillars */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <SectionEyebrow number="03" label={LIFE_AT_ARMIA.eyebrow} className="!mb-3" />
                  <h2 className="font-sans text-2xl sm:text-3xl font-light text-white tracking-tight mb-3">
                    {LIFE_AT_ARMIA.headline}
                  </h2>
                  <p className="font-sans text-base sm:text-[17px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-[1.7]">
                    {LIFE_AT_ARMIA.intro}
                  </p>
                </div>

                <div className="space-y-3">
                  {LIFE_AT_ARMIA.pillars.map((pillar, idx) => {
                    const Icon = PILLAR_ICONS[pillar.iconKey];
                    return (
                      <motion.div
                        key={pillar.num}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_ONCE}
                        transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_CUSTOM }}
                        className="rounded-xl border border-white/[0.09] bg-[#0d0d0d] p-4 sm:p-5 flex items-start gap-4"
                      >
                        <div className="w-10 h-10 rounded-xl bg-brand-accent/10 border border-brand-accent/25 flex items-center justify-center text-brand-accent shrink-0">
                          <Icon className="w-4 h-4" strokeWidth={1.75} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h3 className="font-sans text-base sm:text-lg font-medium text-white">
                              {pillar.title}
                            </h3>
                            <span className="font-mono text-xs font-semibold text-brand-accent">
                              /{pillar.num}
                            </span>
                          </div>
                          <p className="font-sans text-sm sm:text-[15px] text-[#5a5a5a] dark:text-[#a2a2a1] leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Compact Collapsible Official India Employee Benefits Drawer */}
            <div className="mt-8 sm:mt-10 pt-6 border-t border-white/[0.08]">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-xs tracking-[0.14em] uppercase text-brand-accent font-semibold">
                    INDIA BENEFITS PACKAGE &bull; CAREERS_BENEFITS.PHP
                  </div>
                  <p className="font-sans text-sm text-[#5a5a5a] dark:text-[#a2a2a1] mt-1">
                    Comprehensive flexible benefits package covering all 9 statutory &amp; wellness programs.
                  </p>
                </div>
                <button
                  type="button"
                  aria-expanded={showBenefits}
                  onClick={() => setShowBenefits((v) => !v)}
                  className="inline-flex items-center gap-2.5 h-[42px] px-5 rounded-full border border-white/[0.15] hover:border-brand-accent/60 bg-[#0d0d0d] font-mono text-xs tracking-[0.12em] uppercase text-white hover:text-brand-accent transition-colors cursor-pointer"
                >
                  <span>
                    {showBenefits
                      ? "HIDE EMPLOYEE BENEFITS"
                      : `VIEW EMPLOYEE BENEFITS (${String(EMPLOYEE_BENEFITS.length).padStart(2, "0")})`}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-brand-accent transition-transform duration-300 ${
                      showBenefits ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              <AnimatePresence initial={false}>
                {showBenefits && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE_CUSTOM }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 pt-6">
                      {EMPLOYEE_BENEFITS.map((benefit) => {
                        const Icon = BENEFIT_ICONS[benefit.iconKey];
                        return (
                          <div
                            key={benefit.id}
                            className="rounded-2xl border border-white/[0.09] bg-[#0d0d0d] p-5 space-y-2.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="w-9 h-9 rounded-lg bg-brand-accent/10 border border-brand-accent/25 flex items-center justify-center text-brand-accent">
                                <Icon className="w-4 h-4" />
                              </div>
                              <span className="font-mono text-[10px] tracking-[0.12em] uppercase px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-brand-accent font-semibold">
                                {benefit.highlight}
                              </span>
                            </div>
                            <h3 className="font-sans text-lg font-medium text-white">
                              {benefit.title}
                            </h3>
                            <p className="font-sans text-sm text-[#5a5a5a] dark:text-[#a2a2a1] leading-relaxed">
                              {benefit.description}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          4. UPLOAD RESUME & OPEN TALENT POOL CTA
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="careers-apply-cta"
        data-theme="section"
        className="relative z-10 w-full py-12 sm:py-16"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 md:px-0">
          <div className="w-full md:w-[78.0%] md:ml-[10.8%]">
            <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[#0d0d0d] border border-white/[0.1] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold">
                  {CAREERS_CTA.eyebrow}
                </div>
                <h2 className="font-sans text-2xl sm:text-3xl font-light text-white tracking-tight">
                  {CAREERS_CTA.headline}
                </h2>
                <p className="font-sans text-base text-[#5a5a5a] dark:text-[#a2a2a1] max-w-2xl leading-relaxed">
                  {CAREERS_CTA.summary} Direct inquiries:{" "}
                  <a
                    href={`mailto:${CAREERS_CTA.email}`}
                    className="text-brand-accent font-mono hover:underline"
                  >
                    {CAREERS_CTA.email}
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0 w-full lg:w-auto">
                <button
                  type="button"
                  onClick={() => openApplyModal(GENERAL_ROLE_TITLE)}
                  className="group inline-flex items-center justify-between gap-4 bg-brand-accent hover:bg-[#ff4500] text-white h-[48px] sm:h-[52px] px-6 sm:px-7 rounded-full font-mono text-xs sm:text-sm tracking-[0.12em] uppercase font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(255,90,0,0.35)] cursor-pointer w-full sm:w-auto"
                >
                  <span>SUBMIT YOUR RESUME</span>
                  <div className="flex items-center justify-center h-6 w-6 rounded-full bg-white text-brand-accent transition-transform duration-300 group-hover:translate-x-0.5 shrink-0">
                    <span className="text-brand-accent text-sm font-bold leading-none select-none">
                      ›
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════
          INLINE APPLICATION / UPLOAD RESUME MODAL (MATCHES UPLOAD_RESUME.PHP)
      ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {applyRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            data-lenis-prevent
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-modal-title"
          >
            <motion.div
              data-theme="dark"
              data-lenis-prevent
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE_CUSTOM }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl sm:rounded-3xl bg-[#0e0e0e] border border-white/15 p-6 sm:p-8 text-white shadow-2xl max-h-[90vh] overflow-y-auto overscroll-contain"
              style={{ backgroundColor: "#0e0e0e", color: "#ffffff" }}
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4 mb-5">
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.14em] text-brand-accent font-semibold mb-1">
                    ARMIA RECRUITING &bull; KOCHI &amp; CHICAGO
                  </div>
                  <h3
                    id="apply-modal-title"
                    className="font-sans text-xl sm:text-2xl font-normal text-white"
                  >
                    {applyRole}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Close application modal"
                  className="w-9 h-9 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {isSubmitted ? (
                <div className="py-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    <h4 className="font-sans text-xl font-medium text-white">
                      Application prepared for{" "}
                      {applicant.jobTitle.trim() || applyRole}
                    </h4>
                  </div>
                  <p className="font-sans text-sm sm:text-base text-white/75 leading-relaxed">
                    Thank you, {applicant.firstName}. Attach your resume (
                    <span className="font-mono text-white/90">
                      .doc, .docx, or .pdf
                    </span>
                    ) and send directly to{" "}
                    <span className="text-brand-accent font-mono">
                      {CAREERS_CTA.email}
                    </span>{" "}
                    for confidential review.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${CAREERS_CTA.email}?subject=${encodeURIComponent(
                        `Application: ${applicant.jobTitle.trim() || applyRole}`
                      )}&body=${encodeURIComponent(
                        [
                          `Position: ${applicant.jobTitle.trim() || applyRole}`,
                          `Name: ${applicant.firstName} ${applicant.lastName}`.trim(),
                          `Email: ${applicant.email}`,
                          applicant.altEmail ? `Alternate Email: ${applicant.altEmail}` : "",
                          `Phone: ${applicant.phone}`,
                          `Experience: ${applicant.experience}`,
                          `Highest Qualification: ${applicant.qualification}`,
                          `Skill Set: ${applicant.skills}`,
                          applicant.certifications ? `Certifications: ${applicant.certifications}` : "",
                          applicant.domain ? `Domain: ${applicant.domain}` : "",
                          applicant.currentSalary ? `Current Salary: ${applicant.currentSalary}` : "",
                          applicant.portfolio ? `LinkedIn/Portfolio: ${applicant.portfolio}` : "",
                          `Resume File: ${resumeName || "Attached"}`,
                          applicant.note ? `\nNote:\n${applicant.note}` : "",
                        ]
                          .filter(Boolean)
                          .join("\n")
                      )}`}
                      className="inline-flex items-center gap-2 h-[44px] px-5 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>OPEN EMAIL TO SEND RESUME</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="h-[44px] px-5 rounded-full border border-white/15 hover:border-white/35 font-mono text-xs uppercase tracking-[0.12em] text-white/80 hover:text-white transition-colors cursor-pointer"
                    >
                      CLOSE
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="apply-job-title"
                      className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      Job Title *
                    </label>
                    <input
                      id="apply-job-title"
                      type="text"
                      required
                      value={applicant.jobTitle}
                      onChange={(e) =>
                        setApplicant({ ...applicant, jobTitle: e.target.value })
                      }
                      placeholder="e.g. Software Engineer, Support Engineer"
                      className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="apply-first-name"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        First Name *
                      </label>
                      <input
                        id="apply-first-name"
                        type="text"
                        required
                        value={applicant.firstName}
                        onChange={(e) =>
                          setApplicant({ ...applicant, firstName: e.target.value })
                        }
                        placeholder="First name"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="apply-last-name"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        Last Name *
                      </label>
                      <input
                        id="apply-last-name"
                        type="text"
                        required
                        value={applicant.lastName}
                        onChange={(e) =>
                          setApplicant({ ...applicant, lastName: e.target.value })
                        }
                        placeholder="Last name"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="apply-email"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="apply-email"
                        type="email"
                        required
                        value={applicant.email}
                        onChange={(e) =>
                          setApplicant({ ...applicant, email: e.target.value })
                        }
                        placeholder="you@domain.com"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="apply-alt-email"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        Alternate Email
                      </label>
                      <input
                        id="apply-alt-email"
                        type="email"
                        value={applicant.altEmail}
                        onChange={(e) =>
                          setApplicant({ ...applicant, altEmail: e.target.value })
                        }
                        placeholder="alternate@domain.com"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="apply-phone"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        Phone *
                      </label>
                      <input
                        id="apply-phone"
                        type="tel"
                        required
                        value={applicant.phone}
                        onChange={(e) =>
                          setApplicant({ ...applicant, phone: e.target.value })
                        }
                        placeholder="+91 98..."
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="apply-exp"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        Experience *
                      </label>
                      <input
                        id="apply-exp"
                        type="text"
                        required
                        value={applicant.experience}
                        onChange={(e) =>
                          setApplicant({ ...applicant, experience: e.target.value })
                        }
                        placeholder="e.g. 5 yrs 9 months"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="apply-qual"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        Highest Qualification *
                      </label>
                      <input
                        id="apply-qual"
                        type="text"
                        required
                        value={applicant.qualification}
                        onChange={(e) =>
                          setApplicant({
                            ...applicant,
                            qualification: e.target.value,
                          })
                        }
                        placeholder="e.g. MCA, B.Tech"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="apply-skills"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        Skill Set *
                      </label>
                      <input
                        id="apply-skills"
                        type="text"
                        required
                        value={applicant.skills}
                        onChange={(e) =>
                          setApplicant({ ...applicant, skills: e.target.value })
                        }
                        placeholder="e.g. PHP, React Native, Linux Admin"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="apply-domain"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        Domain
                      </label>
                      <input
                        id="apply-domain"
                        type="text"
                        value={applicant.domain}
                        onChange={(e) =>
                          setApplicant({ ...applicant, domain: e.target.value })
                        }
                        placeholder="e.g. Web Hosting, SaaS"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="apply-certs"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        Certifications
                      </label>
                      <input
                        id="apply-certs"
                        type="text"
                        value={applicant.certifications}
                        onChange={(e) =>
                          setApplicant({
                            ...applicant,
                            certifications: e.target.value,
                          })
                        }
                        placeholder="e.g. RHCE, CCNA"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="apply-salary"
                        className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                      >
                        Current Salary
                      </label>
                      <input
                        id="apply-salary"
                        type="text"
                        value={applicant.currentSalary}
                        onChange={(e) =>
                          setApplicant({
                            ...applicant,
                            currentSalary: e.target.value,
                          })
                        }
                        placeholder="Optional"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="apply-portfolio"
                      className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      LinkedIn / GitHub URL
                    </label>
                    <input
                      id="apply-portfolio"
                      type="url"
                      value={applicant.portfolio}
                      onChange={(e) =>
                        setApplicant({ ...applicant, portfolio: e.target.value })
                      }
                      placeholder="https://linkedin.com/in/..."
                      className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-resume"
                      className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      Upload Resume (doc, docx, or pdf)
                    </label>
                    <label
                      htmlFor="apply-resume"
                      className="flex items-center justify-between gap-3 w-full rounded-xl bg-white/[0.04] border border-dashed border-white/25 hover:border-brand-accent px-4 py-3 text-sm text-white/75 cursor-pointer transition-colors"
                    >
                      <span className="truncate font-sans">
                        {resumeName || "Choose resume file (.doc, .docx, .pdf)..."}
                      </span>
                      <Upload className="w-4 h-4 text-brand-accent shrink-0" />
                    </label>
                    <input
                      id="apply-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="sr-only"
                      onChange={(e) =>
                        setResumeName(e.target.files?.[0]?.name ?? "")
                      }
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-note"
                      className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      Brief Note
                    </label>
                    <textarea
                      id="apply-note"
                      rows={2}
                      value={applicant.note}
                      onChange={(e) =>
                        setApplicant({ ...applicant, note: e.target.value })
                      }
                      placeholder="Notice period, core stacks, or relevant achievements..."
                      className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-brand-accent resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-white/50">
                      Hiring Desk: {CAREERS_CTA.email}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 h-[44px] px-6 rounded-full bg-brand-accent hover:bg-[#ff4500] text-white font-mono text-xs tracking-[0.12em] uppercase font-semibold transition-colors cursor-pointer"
                    >
                      <span>CONTINUE APPLICATION</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

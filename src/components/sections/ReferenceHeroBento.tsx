"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CalendarDays,
  Code2,
  Cpu,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Quote,
  Sparkles,
  Terminal,
} from "lucide-react";
import { FEATURED_PROJECTS, SARANYA_PROFILE } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";

export function ReferenceHeroBento({
  onOpenAi,
  onScrollTo,
}: {
  onOpenAi: () => void;
  onScrollTo: (id: string) => void;
}) {
  return (
    <>
      {/* MOBILE BENTO GRID (< md) matching reference mobile view */}
      <div className="relative z-10 px-4 pb-10 pt-2 md:hidden">
        <div className="grid grid-cols-2 gap-3">
          {/* Tile 1: Main Hero Portrait Card */}
          <button
            type="button"
            onClick={() => onScrollTo("projects")}
            style={{ "--i": 1 } as React.CSSProperties}
            className="tile-in group relative col-span-2 h-[35svh] min-h-[280px] max-h-[360px] overflow-hidden rounded-[1.75rem] border border-blue-200/40 bg-[#071426] text-left transition-transform duration-200 active:scale-[0.97] dark:border-[#38BDF8]/20"
          >
            <PortraitPlaceholderVisual />
            <span className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/45 to-transparent" />
            <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#071426]/65 text-[#93C5FD] backdrop-blur">
              <ArrowUpRight className="h-4 w-4" />
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5">
              <span className="mb-2 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.26em] text-[#38BDF8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
                {SARANYA_PROFILE.professionalTitle}
              </span>
              <span className="block text-[2.45rem] font-black uppercase leading-[0.88] tracking-tighter text-white">
                {SARANYA_PROFILE.firstName}
                <br />
                <span className="text-[#93C5FD]">{SARANYA_PROFILE.lastName}</span>
              </span>
              <span className="mt-3 block text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-200/80">
                {SARANYA_PROFILE.department}
              </span>
            </span>
          </button>

          {/* Tile 2: Achievement Highlight Banner */}
          <button
            type="button"
            onClick={() => onScrollTo("certificates")}
            style={{ "--i": 2 } as React.CSSProperties}
            className="tile-in group relative col-span-2 h-[88px] overflow-hidden rounded-[1.75rem] border border-blue-200 bg-white/85 text-left text-slate-900 backdrop-blur-xl transition-transform duration-200 active:scale-[0.97] dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/70 dark:text-white"
          >
            <span className="absolute inset-0 flex items-center gap-3.5 px-3.5">
              <span className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-2xl bg-[#3B82F6]/15 text-[#2563EB] dark:text-[#38BDF8]">
                <Award className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-black uppercase tracking-[0.22em] text-[#2563EB] dark:text-[#38BDF8]">
                  4th Place · Solve for Society
                </span>
                <span className="block truncate text-sm font-black">
                  National-Level Ideathon
                </span>
                <span className="block truncate text-[11px] font-semibold text-slate-500 dark:text-[#93C5FD]/75">
                  Exoskeleton Project · Social Media Superstar
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#93C5FD]" />
            </span>
          </button>

          {/* Tile 3: Download Resume CTA */}
          <div
            style={{ "--i": 3 } as React.CSSProperties}
            className="tile-in col-span-2"
          >
            <ResumeButton
              label="Download Resume"
              className="flex h-[68px] w-full items-center justify-between rounded-[1.75rem] border border-blue-200 bg-white/85 px-5 text-sm font-black uppercase tracking-wider text-slate-900 backdrop-blur-xl transition active:scale-[0.97] dark:border-[#38BDF8]/20 dark:bg-[#0B1F3A]/75 dark:text-white"
            />
          </div>

          {/* Tile 4: Projects Count */}
          <button
            type="button"
            onClick={() => onScrollTo("projects")}
            style={{ "--i": 4 } as React.CSSProperties}
            className="tile-in group relative aspect-square overflow-hidden rounded-[1.75rem] border border-blue-200/40 bg-[#071426] text-left transition-transform duration-200 active:scale-[0.97] dark:border-[#38BDF8]/20"
          >
            <span className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/30 via-[#0B1F3A] to-[#071426]" />
            <span className="absolute inset-x-0 bottom-0 p-4">
              <span className="block text-5xl font-black leading-none text-white">
                {FEATURED_PROJECTS.length}
              </span>
              <span className="mt-1.5 block text-[10px] font-black uppercase tracking-[0.25em] text-[#93C5FD]">
                Projects
              </span>
              <span className="mt-1 block truncate text-[11px] font-semibold text-blue-200/70">
                SaranyaMart &amp; more
              </span>
            </span>
          </button>

          {/* Tile 5: College */}
          <button
            type="button"
            onClick={() => onScrollTo("experience")}
            style={{ "--i": 5 } as React.CSSProperties}
            className="tile-in group relative flex aspect-square flex-col overflow-hidden rounded-[1.75rem] border border-blue-200 bg-white/85 p-4 text-left text-slate-900 backdrop-blur-xl transition-transform duration-200 active:scale-[0.97] dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/70 dark:text-white"
          >
            <span className="mb-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#2563EB] dark:text-[#38BDF8]">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="mb-1 flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.22em] text-[#2563EB] dark:text-[#38BDF8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-pulse" /> CSE
            </span>
            <span className="block text-xs font-black leading-tight">
              {SARANYA_PROFILE.college}
            </span>
          </button>

          {/* Tile 6: Schedule CTA */}
          <button
            type="button"
            onClick={() => onScrollTo("availability")}
            style={{ "--i": 6 } as React.CSSProperties}
            className="tile-in group relative col-span-2 h-[76px] overflow-hidden rounded-[1.75rem] bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#38BDF8] text-left text-white shadow-lg shadow-blue-500/25 transition-transform duration-200 active:scale-[0.97]"
          >
            <span className="absolute inset-0 flex items-center gap-4 px-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                <CalendarDays className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-base font-black leading-none">Schedule a chat</span>
                <span className="mt-1 block text-[11px] font-bold text-blue-100">
                  Pick an open day
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </button>

          {/* Tile 7: Skills */}
          <button
            type="button"
            onClick={() => onScrollTo("skills")}
            style={{ "--i": 7 } as React.CSSProperties}
            className="tile-in flex h-[146px] flex-col rounded-[1.75rem] border border-blue-200 bg-white/85 p-4 text-left text-slate-900 backdrop-blur-xl active:scale-[0.97] dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/70 dark:text-white"
          >
            <span className="mb-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#2563EB] dark:text-[#38BDF8]">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="block text-3xl font-black leading-none">8</span>
            <span className="mt-1.5 block text-[10px] font-black uppercase tracking-[0.22em] text-slate-500 dark:text-[#93C5FD]/75">
              Skills
            </span>
          </button>

          {/* Tile 8: Services */}
          <button
            type="button"
            onClick={() => onScrollTo("services")}
            style={{ "--i": 8 } as React.CSSProperties}
            className="tile-in flex h-[146px] flex-col rounded-[1.75rem] border border-blue-200 bg-white/85 p-4 text-left text-slate-900 backdrop-blur-xl active:scale-[0.97] dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/70 dark:text-white"
          >
            <span className="mb-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#2563EB] dark:text-[#38BDF8]">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="block text-3xl font-black leading-none">5</span>
            <span className="mt-1.5 block text-[10px] font-black uppercase tracking-[0.22em] text-slate-500 dark:text-[#93C5FD]/75">
              Focus Areas
            </span>
          </button>

          {/* Tile 9: Achievements */}
          <button
            type="button"
            onClick={() => onScrollTo("certificates")}
            style={{ "--i": 9 } as React.CSSProperties}
            className="tile-in flex h-[146px] flex-col rounded-[1.75rem] border border-blue-200 bg-white/85 p-4 text-left text-slate-900 backdrop-blur-xl active:scale-[0.97] dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/70 dark:text-white"
          >
            <span className="mb-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#2563EB] dark:text-[#38BDF8]">
              <Award className="h-4 w-4" />
            </span>
            <span className="block text-base font-black leading-tight">Achievements</span>
            <span className="mt-1.5 block text-[10px] font-black uppercase tracking-[0.22em] text-slate-500 dark:text-[#93C5FD]/75">
              &amp; Training
            </span>
          </button>

          {/* Tile 10: Ask AI */}
          <button
            type="button"
            onClick={onOpenAi}
            style={{ "--i": 10 } as React.CSSProperties}
            className="tile-in flex h-[146px] flex-col rounded-[1.75rem] border border-blue-200 bg-white/85 p-4 text-left text-slate-900 backdrop-blur-xl active:scale-[0.97] dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/70 dark:text-white"
          >
            <span className="ai-orb relative mb-auto flex h-11 w-11 items-center justify-center rounded-full text-white">
              <span className="ai-orb-shine" aria-hidden="true" />
              <Sparkles className="relative z-10 h-4 w-4" />
            </span>
            <span className="block text-base font-black leading-tight">Ask my AI</span>
            <span className="mt-1.5 block text-[10px] font-black uppercase tracking-[0.22em] text-slate-500 dark:text-[#93C5FD]/75">
              Instant answers
            </span>
          </button>

          {/* Tile 11: Contact + Socials */}
          <div
            style={{ "--i": 11 } as React.CSSProperties}
            className="tile-in col-span-2 rounded-[1.75rem] border border-blue-200 bg-white/85 p-4 text-slate-900 backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/70 dark:text-white"
          >
            <button
              type="button"
              onClick={() => onScrollTo("contact")}
              className="mb-3 flex w-full items-center justify-between text-left"
            >
              <span>
                <span className="mb-1 block text-[9px] font-black uppercase tracking-[0.28em] text-[#2563EB] dark:text-[#38BDF8]">
                  Contact
                </span>
                <span className="block text-lg font-black leading-tight">
                  Let&apos;s work together
                </span>
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-md shadow-blue-500/30">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
            <div className="grid grid-cols-3 gap-2">
              <a
                href={SARANYA_PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-12 items-center justify-center rounded-2xl bg-blue-500/10 text-slate-700 active:scale-95 dark:bg-[#071426]/70 dark:text-[#93C5FD]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={SARANYA_PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-12 items-center justify-center rounded-2xl bg-blue-500/10 text-slate-700 active:scale-95 dark:bg-[#071426]/70 dark:text-[#93C5FD]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={SARANYA_PROFILE.socials.email}
                aria-label="Email"
                className="flex h-12 items-center justify-center rounded-2xl bg-blue-500/10 text-slate-700 active:scale-95 dark:bg-[#071426]/70 dark:text-[#93C5FD]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP 12-COL ASYMMETRIC HERO BENTO GRID (md+) */}
      <section
        id="home"
        className="mb-14 hidden grid-cols-2 items-start gap-4 sm:mb-24 sm:gap-5 md:grid md:grid-cols-12"
      >
        {/* 1. Top-Left Identity Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-[2rem] border border-blue-200 bg-white/85 p-6 text-slate-900 shadow-[0_10px_45px_rgba(37,99,235,0.1)] backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/65 dark:text-white dark:shadow-[0_10px_45px_rgba(7,20,38,0.6)] sm:p-8 md:col-span-4 md:col-start-1 md:row-span-1"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -right-4 select-none text-[9rem] font-black leading-none text-[#2563EB]/[0.06] dark:text-[#38BDF8]/[0.06]"
          >
            {SARANYA_PROFILE.initials}
          </span>
          <div className="relative z-10">
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.26em] text-[#2563EB] dark:text-[#38BDF8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
              {SARANYA_PROFILE.professionalTitle}
            </span>
            <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tighter md:text-5xl">
              {SARANYA_PROFILE.firstName}
              <br />
              <span className="text-[#3B82F6] dark:text-[#93C5FD]">
                {SARANYA_PROFILE.lastName}
              </span>
            </h1>
          </div>
          <div className="relative z-10 mt-8 h-px w-full bg-gradient-to-r from-[#38BDF8]/80 via-[#3B82F6]/25 to-transparent" />
        </motion.div>

        {/* 2. Center Tall Portrait Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="relative h-[320px] overflow-hidden rounded-[2.5rem] border border-blue-200/40 bg-[#071426] text-white shadow-[0_10px_50px_rgba(37,99,235,0.2)] dark:border-[#38BDF8]/20 dark:bg-[#0B1F3A]/60 dark:shadow-[0_10px_50px_rgba(7,20,38,0.65)] md:col-span-4 md:col-start-5 md:row-span-1 md:h-[550px]"
        >
          {SARANYA_PROFILE.profileImageSrc ? (
            <img
              src={SARANYA_PROFILE.profileImageSrc}
              alt={SARANYA_PROFILE.fullName}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <PortraitPlaceholderVisual />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/85 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#93C5FD]">
            <span>{SARANYA_PROFILE.department}</span>
          </div>
        </motion.div>

        {/* 3. Top-Right ABOUT Card + Download Resume */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="flex flex-col justify-between rounded-[2rem] border border-blue-200 bg-white/85 p-6 text-slate-900 shadow-[0_10px_35px_rgba(37,99,235,0.1)] backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/65 dark:text-white dark:shadow-[0_10px_35px_rgba(7,20,38,0.6)] sm:rounded-[2.5rem] sm:p-10 md:col-span-4 md:col-start-9 md:row-span-1 md:min-h-[550px]"
        >
          <div>
            <h3 className="mb-4 flex items-center gap-3 text-xl font-black uppercase tracking-tight">
              <Cpu className="h-[22px] w-[22px] text-[#2563EB] dark:text-[#38BDF8]" />
              ABOUT
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-blue-100/80">
              {SARANYA_PROFILE.craftSummary}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              {SARANYA_PROFILE.craftTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-[10px] font-black uppercase text-[#2563EB] dark:border-[#38BDF8]/20 dark:bg-[#071426]/65 dark:text-[#93C5FD]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <ResumeButton
              label="Download Resume"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#3B82F6] px-5 py-3 text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-blue-500/25 transition hover:from-[#3B82F6] hover:to-[#38BDF8]"
            />
          </div>
        </motion.div>

        {/* 4. Bottom-Left MINDSET Card (Overlaps upwards via -mt-[300px]) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="col-span-2 flex flex-col justify-between gap-6 rounded-[2rem] border border-blue-200 bg-white/85 p-6 text-slate-900 shadow-[0_0_35px_rgba(37,99,235,0.08)] backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/65 dark:text-white dark:shadow-[0_0_35px_rgba(56,189,248,0.08)] sm:rounded-[2.5rem] sm:p-10 md:col-span-4 md:row-span-1 md:row-start-2 md:-mt-[300px]"
        >
          <div>
            <h3 className="mb-4 flex items-center gap-3 text-xl font-black uppercase tracking-tight">
              <Code2 className="h-[22px] w-[22px] text-[#2563EB] dark:text-[#38BDF8]" />
              MINDSET
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-blue-100/75">
              {SARANYA_PROFILE.mindsetText}
            </p>
          </div>

          <div className="relative h-[220px] overflow-hidden rounded-[2rem] border border-blue-200/40 bg-[#071426] shadow-inner dark:border-[#38BDF8]/20 sm:h-[360px]">
            {SARANYA_PROFILE.mindsetImageSrc ? (
              <img
                src={SARANYA_PROFILE.mindsetImageSrc}
                alt="Mindset visual"
                className="h-full w-full object-cover"
              />
            ) : (
              <DepartmentVisualPlaceholder />
            )}
          </div>
        </motion.div>

        {/* 5. Bottom-Center Quote Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.26 }}
          className="col-span-1 flex min-h-[150px] flex-col justify-center rounded-[2rem] border border-blue-200 bg-white/85 p-5 text-slate-900 shadow-[0_0_35px_rgba(37,99,235,0.08)] backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/65 dark:text-white dark:shadow-[0_0_35px_rgba(56,189,248,0.08)] sm:rounded-[2.5rem] sm:p-10 md:col-span-4 md:col-start-5 md:row-span-1 md:min-h-[170px]"
        >
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#3B82F6]/15 text-[#2563EB] dark:text-[#38BDF8] sm:mb-4 sm:h-12 sm:w-12">
            <Quote className="h-6 w-6" />
          </div>
          <p className="text-base font-black leading-tight md:text-2xl">
            {SARANYA_PROFILE.quote}
          </p>
        </motion.div>

        {/* 6. Bottom-Right College Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative col-span-1 flex min-h-[150px] flex-col justify-between overflow-hidden rounded-[2rem] border border-blue-200 bg-white/85 p-5 text-slate-900 shadow-[0_0_35px_rgba(37,99,235,0.08)] backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/65 dark:text-white dark:shadow-[0_0_35px_rgba(56,189,248,0.08)] sm:rounded-[2.5rem] sm:p-8 md:col-span-4 md:col-start-9 md:row-start-2 md:min-h-[160px]"
        >
          <div className="pointer-events-none absolute -mr-10 -mt-10 right-0 top-0 h-32 w-32 rounded-full bg-[#3B82F6]/20 blur-3xl" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative z-10">
            <div className="mb-3 flex items-center gap-2 sm:mb-5 sm:gap-3">
              <MapPin className="h-[18px] w-[18px] shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
              <span className="text-[9px] uppercase tracking-[0.25em] text-slate-500 dark:text-[#93C5FD]/75 sm:text-[10px] sm:tracking-[0.35em]">
                College
              </span>
            </div>
            <h3 className="mb-2 text-base font-black uppercase leading-[1.12] tracking-tight md:mb-3 md:text-xl">
              {SARANYA_PROFILE.locationTitle}
            </h3>
            <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-[#93C5FD]/75 md:text-[12px] md:tracking-[0.2em]">
              {SARANYA_PROFILE.locationSubtitle}
            </p>
          </div>
        </motion.div>
      </section>
    </>
  );
}

function PortraitPlaceholderVisual() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0B1F3A] via-[#071426] to-[#040D1A] p-8 text-center">
      <div className="pointer-events-none absolute top-10 h-56 w-56 rounded-full bg-[#3B82F6]/25 blur-[80px]" />
      <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-[#38BDF8]/35 bg-[#3B82F6]/10 shadow-[0_0_60px_rgba(59,130,246,0.3)]">
        <span className="text-5xl font-black tracking-tighter text-white/95">
          {SARANYA_PROFILE.initials}
        </span>
      </div>
      <div className="mt-6 space-y-1.5">
        <div className="text-xs font-black uppercase tracking-[0.25em] text-[#38BDF8]">
          {SARANYA_PROFILE.fullName}
        </div>
        <div className="text-[11px] text-[#93C5FD]/80">
          {SARANYA_PROFILE.professionalTitle}
        </div>
      </div>
    </div>
  );
}

function DepartmentVisualPlaceholder() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#071426] to-[#040D1A] p-6 text-white">
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#38BDF8]/20 blur-3xl" />
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-[#38BDF8]/35 bg-[#2563EB]/20 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#93C5FD]">
          CSE Student
        </span>
        <GraduationCap className="h-5 w-5 text-[#38BDF8]" />
      </div>

      <div className="my-auto space-y-3 py-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#93C5FD]/75">
          Focus Track
        </div>
        <div className="text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">
          Java Software Engineering
        </div>
        <div className="text-xs font-medium leading-relaxed text-blue-100/85">
          {SARANYA_PROFILE.department}
        </div>
        <div className="text-[11px] font-semibold text-[#38BDF8]">
          {SARANYA_PROFILE.college}
        </div>
      </div>

      <div className="border-t border-[#38BDF8]/15 pt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#93C5FD]/60">
        Practical Learning · Real-World Projects
      </div>
    </div>
  );
}

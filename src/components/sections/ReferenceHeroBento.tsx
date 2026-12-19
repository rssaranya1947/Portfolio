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
            className="tile-in group relative col-span-2 h-[35svh] min-h-[280px] max-h-[360px] overflow-hidden rounded-[1.75rem] border border-black/10 bg-neutral-900 text-left transition-transform duration-200 active:scale-[0.97] dark:border-white/10"
          >
            <PortraitPlaceholderVisual />
            <span className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
            <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur">
              <ArrowUpRight className="h-4 w-4" />
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5">
              <span className="mb-2 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.26em] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {SARANYA_PROFILE.professionalTitle}
              </span>
              <span className="block text-[2.45rem] font-black uppercase leading-[0.88] tracking-tighter text-white">
                {SARANYA_PROFILE.firstName}
                <br />
                <span className="text-gray-400">{SARANYA_PROFILE.lastName}</span>
              </span>
              <span className="mt-3 block text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-300">
                {SARANYA_PROFILE.department}
              </span>
            </span>
          </button>

          {/* Tile 2: Achievement Highlight Banner */}
          <button
            type="button"
            onClick={() => onScrollTo("certificates")}
            style={{ "--i": 2 } as React.CSSProperties}
            className="tile-in group relative col-span-2 h-[88px] overflow-hidden rounded-[1.75rem] border border-black/10 bg-white/80 text-left text-neutral-900 backdrop-blur-xl transition-transform duration-200 active:scale-[0.97] dark:border-white/10 dark:bg-[#111111]/60 dark:text-white"
          >
            <span className="absolute inset-0 flex items-center gap-3.5 px-3.5">
              <span className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500 dark:text-emerald-400">
                <Award className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-black uppercase tracking-[0.22em] text-emerald-500 dark:text-emerald-400">
                  4th Place · Solve for Society
                </span>
                <span className="block truncate text-sm font-black">
                  National-Level Ideathon
                </span>
                <span className="block truncate text-[11px] font-semibold text-neutral-500 dark:text-gray-400">
                  Exoskeleton Project · Social Media Superstar
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400" />
            </span>
          </button>

          {/* Tile 3: Download Resume CTA */}
          <div
            style={{ "--i": 3 } as React.CSSProperties}
            className="tile-in col-span-2"
          >
            <ResumeButton
              label="Download Resume"
              className="flex h-[68px] w-full items-center justify-between rounded-[1.75rem] border border-black/10 bg-white/80 px-5 text-sm font-black uppercase tracking-wider text-neutral-900 backdrop-blur-xl transition active:scale-[0.97] dark:border-white/10 dark:bg-[#111111]/60 dark:text-white"
            />
          </div>

          {/* Tile 4: Projects Count */}
          <button
            type="button"
            onClick={() => onScrollTo("projects")}
            style={{ "--i": 4 } as React.CSSProperties}
            className="tile-in group relative aspect-square overflow-hidden rounded-[1.75rem] border border-black/10 bg-neutral-900 text-left transition-transform duration-200 active:scale-[0.97] dark:border-white/10"
          >
            <span className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-neutral-900 to-black" />
            <span className="absolute inset-x-0 bottom-0 p-4">
              <span className="block text-5xl font-black leading-none text-white">
                {FEATURED_PROJECTS.length}
              </span>
              <span className="mt-1.5 block text-[10px] font-black uppercase tracking-[0.25em] text-white/80">
                Projects
              </span>
              <span className="mt-1 block truncate text-[11px] font-semibold text-white/60">
                SaranyaMart &amp; more
              </span>
            </span>
          </button>

          {/* Tile 5: Department */}
          <button
            type="button"
            onClick={() => onScrollTo("experience")}
            style={{ "--i": 5 } as React.CSSProperties}
            className="tile-in group relative flex aspect-square flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white/80 p-4 text-left text-neutral-900 backdrop-blur-xl transition-transform duration-200 active:scale-[0.97] dark:border-white/10 dark:bg-[#111111]/60 dark:text-white"
          >
            <span className="mb-auto flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="mb-1 flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.22em] text-emerald-500 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> CSE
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
            className="tile-in group relative col-span-2 h-[76px] overflow-hidden rounded-[1.75rem] bg-gradient-to-r from-emerald-500 to-emerald-400 text-left text-black transition-transform duration-200 active:scale-[0.97]"
          >
            <span className="absolute inset-0 flex items-center gap-4 px-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black/15">
                <CalendarDays className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-base font-black leading-none">Schedule a chat</span>
                <span className="mt-1 block text-[11px] font-bold opacity-70">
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
            className="tile-in flex h-[146px] flex-col rounded-[1.75rem] border border-black/10 bg-white/80 p-4 text-left text-neutral-900 backdrop-blur-xl active:scale-[0.97] dark:border-white/10 dark:bg-[#111111]/60 dark:text-white"
          >
            <span className="mb-auto flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="block text-3xl font-black leading-none">8</span>
            <span className="mt-1.5 block text-[10px] font-black uppercase tracking-[0.22em] text-neutral-500 dark:text-gray-400">
              Skills
            </span>
          </button>

          {/* Tile 8: Services */}
          <button
            type="button"
            onClick={() => onScrollTo("services")}
            style={{ "--i": 8 } as React.CSSProperties}
            className="tile-in flex h-[146px] flex-col rounded-[1.75rem] border border-black/10 bg-white/80 p-4 text-left text-neutral-900 backdrop-blur-xl active:scale-[0.97] dark:border-white/10 dark:bg-[#111111]/60 dark:text-white"
          >
            <span className="mb-auto flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="block text-3xl font-black leading-none">5</span>
            <span className="mt-1.5 block text-[10px] font-black uppercase tracking-[0.22em] text-neutral-500 dark:text-gray-400">
              Focus Areas
            </span>
          </button>

          {/* Tile 9: Achievements */}
          <button
            type="button"
            onClick={() => onScrollTo("certificates")}
            style={{ "--i": 9 } as React.CSSProperties}
            className="tile-in flex h-[146px] flex-col rounded-[1.75rem] border border-black/10 bg-white/80 p-4 text-left text-neutral-900 backdrop-blur-xl active:scale-[0.97] dark:border-white/10 dark:bg-[#111111]/60 dark:text-white"
          >
            <span className="mb-auto flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
              <Award className="h-4 w-4" />
            </span>
            <span className="block text-base font-black leading-tight">Achievements</span>
            <span className="mt-1.5 block text-[10px] font-black uppercase tracking-[0.22em] text-neutral-500 dark:text-gray-400">
              &amp; Training
            </span>
          </button>

          {/* Tile 10: Ask AI */}
          <button
            type="button"
            onClick={onOpenAi}
            style={{ "--i": 10 } as React.CSSProperties}
            className="tile-in flex h-[146px] flex-col rounded-[1.75rem] border border-black/10 bg-white/80 p-4 text-left text-neutral-900 backdrop-blur-xl active:scale-[0.97] dark:border-white/10 dark:bg-[#111111]/60 dark:text-white"
          >
            <span className="ai-orb relative mb-auto flex h-11 w-11 items-center justify-center rounded-full text-white">
              <span className="ai-orb-shine" aria-hidden="true" />
              <Sparkles className="relative z-10 h-4 w-4" />
            </span>
            <span className="block text-base font-black leading-tight">Ask my AI</span>
            <span className="mt-1.5 block text-[10px] font-black uppercase tracking-[0.22em] text-neutral-500 dark:text-gray-400">
              Instant answers
            </span>
          </button>

          {/* Tile 11: Contact + Socials */}
          <div
            style={{ "--i": 11 } as React.CSSProperties}
            className="tile-in col-span-2 rounded-[1.75rem] border border-black/10 bg-white/80 p-4 text-neutral-900 backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/60 dark:text-white"
          >
            <button
              type="button"
              onClick={() => onScrollTo("contact")}
              className="mb-3 flex w-full items-center justify-between text-left"
            >
              <span>
                <span className="mb-1 block text-[9px] font-black uppercase tracking-[0.28em] text-emerald-500 dark:text-emerald-400">
                  Contact
                </span>
                <span className="block text-lg font-black leading-tight">
                  Let&apos;s work together
                </span>
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-black">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
            <div className="grid grid-cols-3 gap-2">
              <a
                href={SARANYA_PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-12 items-center justify-center rounded-2xl bg-black/5 text-neutral-700 active:scale-95 dark:bg-white/5 dark:text-gray-200"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={SARANYA_PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-12 items-center justify-center rounded-2xl bg-black/5 text-neutral-700 active:scale-95 dark:bg-white/5 dark:text-gray-200"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={SARANYA_PROFILE.socials.email}
                aria-label="Email"
                className="flex h-12 items-center justify-center rounded-2xl bg-black/5 text-neutral-700 active:scale-95 dark:bg-white/5 dark:text-gray-200"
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
          className="relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-[2rem] border border-black/10 bg-white/80 p-6 text-neutral-900 shadow-[0_10px_45px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/60 dark:text-white dark:shadow-[0_10px_45px_rgba(0,0,0,0.35)] sm:p-8 md:col-span-4 md:col-start-1 md:row-span-1"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -right-4 select-none text-[9rem] font-black leading-none text-black/[0.04] dark:text-white/[0.04]"
          >
            {SARANYA_PROFILE.initials}
          </span>
          <div className="relative z-10">
            <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.26em] text-emerald-600 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {SARANYA_PROFILE.professionalTitle}
            </span>
            <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-tighter md:text-5xl">
              {SARANYA_PROFILE.firstName}
              <br />
              <span className="text-neutral-400 dark:text-gray-400">
                {SARANYA_PROFILE.lastName}
              </span>
            </h1>
          </div>
          <div className="relative z-10 mt-8 h-px w-full bg-gradient-to-r from-emerald-500/70 via-black/10 to-transparent dark:via-white/10" />
        </motion.div>

        {/* 2. Center Tall Portrait Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="relative h-[320px] overflow-hidden rounded-[2.5rem] border border-black/10 bg-[#161616] text-white shadow-[0_10px_50px_rgba(0,0,0,0.2)] dark:border-white/5 dark:bg-[#161616]/60 dark:shadow-[0_10px_50px_rgba(0,0,0,0.3)] md:col-span-4 md:col-start-5 md:row-span-1 md:h-[550px]"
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
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/75">
            <span>{SARANYA_PROFILE.department}</span>
          </div>
        </motion.div>

        {/* 3. Top-Right CRAFT / ABOUT Card + Download Resume */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="flex flex-col justify-between rounded-[2rem] border border-black/10 bg-white/80 p-6 text-neutral-900 shadow-[0_10px_35px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/60 dark:text-white dark:shadow-[0_10px_35px_rgba(0,0,0,0.3)] sm:rounded-[2.5rem] sm:p-10 md:col-span-4 md:col-start-9 md:row-span-1 md:min-h-[550px]"
        >
          <div>
            <h3 className="mb-4 flex items-center gap-3 text-xl font-black uppercase tracking-tight">
              <Cpu className="h-[22px] w-[22px] text-emerald-500 dark:text-emerald-400" />
              ABOUT
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-neutral-600 dark:text-gray-300">
              {SARANYA_PROFILE.craftSummary}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              {SARANYA_PROFILE.craftTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl border border-black/10 bg-black/5 px-3.5 py-2 text-[10px] font-black uppercase text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <ResumeButton
              label="Download Resume"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs font-black uppercase tracking-wider text-black shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            />
          </div>
        </motion.div>

        {/* 4. Bottom-Left MINDSET Card (Overlaps upwards via -mt-[300px]) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="col-span-2 flex flex-col justify-between gap-6 rounded-[2rem] border border-black/10 bg-white/80 p-6 text-neutral-900 shadow-[0_0_35px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/60 dark:text-white dark:shadow-[0_0_35px_rgba(255,255,255,0.06)] sm:rounded-[2.5rem] sm:p-10 md:col-span-4 md:row-span-1 md:row-start-2 md:-mt-[300px]"
        >
          <div>
            <h3 className="mb-4 flex items-center gap-3 text-xl font-black uppercase tracking-tight">
              <Code2 className="h-[22px] w-[22px] text-emerald-500 dark:text-emerald-400" />
              MINDSET
            </h3>
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-gray-400">
              {SARANYA_PROFILE.mindsetText}
            </p>
          </div>

          <div className="relative h-[220px] overflow-hidden rounded-[2rem] border border-black/10 bg-[#141414] shadow-inner dark:border-white/10 sm:h-[360px]">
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
          className="col-span-1 flex min-h-[150px] flex-col justify-center rounded-[2rem] border border-black/10 bg-white/80 p-5 text-neutral-900 shadow-[0_0_35px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/60 dark:text-white dark:shadow-[0_0_35px_rgba(255,255,255,0.06)] sm:rounded-[2.5rem] sm:p-10 md:col-span-4 md:col-start-5 md:row-span-1 md:min-h-[170px]"
        >
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 sm:mb-4 sm:h-12 sm:w-12">
            <Quote className="h-6 w-6" />
          </div>
          <p className="text-base font-black leading-tight md:text-2xl">
            {SARANYA_PROFILE.quote}
          </p>
        </motion.div>

        {/* 6. Bottom-Right Department Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative col-span-1 flex min-h-[150px] flex-col justify-between overflow-hidden rounded-[2rem] border border-black/10 bg-white/80 p-5 text-neutral-900 shadow-[0_0_35px_rgba(0,0,0,0.05)] backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/60 dark:text-white dark:shadow-[0_0_35px_rgba(255,255,255,0.05)] sm:rounded-[2.5rem] sm:p-8 md:col-span-4 md:col-start-9 md:row-start-2 md:min-h-[160px]"
        >
          <div className="pointer-events-none absolute -mr-10 -mt-10 right-0 top-0 h-32 w-32 rounded-full bg-emerald-500/15 blur-3xl" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative z-10">
            <div className="mb-3 flex items-center gap-2 sm:mb-5 sm:gap-3">
              <MapPin className="h-[18px] w-[18px] shrink-0 text-emerald-500 dark:text-emerald-400" />
              <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-500 dark:text-gray-400 sm:text-[10px] sm:tracking-[0.35em]">
                College
              </span>
            </div>
            <h3 className="mb-2 text-base font-black uppercase leading-[1.12] tracking-tight md:mb-3 md:text-xl">
              {SARANYA_PROFILE.locationTitle}
            </h3>
            <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-neutral-500 dark:text-gray-400 md:text-[12px] md:tracking-[0.2em]">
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
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#171c1a] via-[#0e100f] to-[#050505] p-8 text-center">
      <div className="pointer-events-none absolute top-10 h-56 w-56 rounded-full bg-emerald-500/15 blur-[80px]" />
      <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-emerald-500/30 bg-white/[0.03] shadow-[0_0_60px_rgba(16,185,129,0.2)]">
        <span className="text-5xl font-black tracking-tighter text-white/90">
          {SARANYA_PROFILE.initials}
        </span>
      </div>
      <div className="mt-6 space-y-1.5">
        <div className="text-xs font-black uppercase tracking-[0.25em] text-emerald-400">
          {SARANYA_PROFILE.fullName}
        </div>
        <div className="text-[11px] text-gray-400">
          {SARANYA_PROFILE.professionalTitle}
        </div>
      </div>
    </div>
  );
}

function DepartmentVisualPlaceholder() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0e1714] via-[#0b0d0c] to-[#060606] p-6 text-white">
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl" />
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-400">
          CSE Student
        </span>
        <GraduationCap className="h-5 w-5 text-emerald-400" />
      </div>

      <div className="my-auto space-y-3 py-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray-400">
          Focus Track
        </div>
        <div className="text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">
          Java Software Engineering
        </div>
        <div className="text-xs font-medium leading-relaxed text-gray-300">
          {SARANYA_PROFILE.department}
        </div>
        <div className="text-[11px] font-semibold text-emerald-300/90">
          {SARANYA_PROFILE.college}
        </div>
      </div>

      <div className="border-t border-white/10 pt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
        Practical Learning · Real-World Projects
      </div>
    </div>
  );
}

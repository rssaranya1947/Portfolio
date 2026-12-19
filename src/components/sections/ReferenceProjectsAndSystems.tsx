"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Database,
  GitBranch,
  Play,
  Server,
  ShieldCheck,
  Terminal,
  Trophy,
  X,
} from "lucide-react";
import {
  ENGINEERING_SYSTEMS,
  FEATURED_PROJECTS,
  SARANYA_PROFILE,
  type ProjectItem,
  type SystemItem,
} from "@/data/portfolio";

export function ReferenceProjectsAndSystems() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeSystem, setActiveSystem] = useState<SystemItem | null>(null);

  return (
    <>
      {/* SECTION 2: FEATURED PROJECTS */}
      <section id="projects" className="mb-16 sm:mb-24 lg:mb-32">
        <div className="mb-8 text-center sm:mb-16">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-500 dark:text-gray-400">
            PORTFOLIO
          </p>
          <h2 className="mt-3 text-[2.6rem] font-black leading-[0.95] text-neutral-900 dark:text-white sm:mt-4 sm:text-4xl md:text-5xl">
            Featured <span className="text-emerald-500">projects</span>
          </h2>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {FEATURED_PROJECTS.map((proj) => (
            <button
              key={proj.slug}
              type="button"
              onClick={() => setActiveProject(proj)}
              className="group relative aspect-[4/5] w-[78vw] max-w-[330px] shrink-0 snap-center overflow-hidden rounded-[2rem] border border-black/10 bg-[#0d100f] text-left transition-[transform,opacity] duration-200 active:scale-[0.97] dark:border-white/10 sm:w-auto sm:max-w-none sm:shrink"
            >
              {/* Atmospheric Gradient & Procedural Code Backdrop */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${proj.accentTint} transition-transform duration-500 group-hover:scale-110`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />

              {/* Subtle architectural code preview in upper-middle area */}
              <div className="pointer-events-none absolute inset-x-5 top-20 rounded-2xl border border-white/10 bg-black/45 p-4 font-mono text-[11px] leading-relaxed text-emerald-300/90 backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]">
                <div className="mb-2 flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-gray-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {proj.imagePlaceholderLabel}
                </div>
                <div className="line-clamp-3 text-gray-200">{proj.visualCode}</div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.techStack.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/10 px-2 py-0.5 text-[9px] text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/5" />

              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">
                  {proj.index} — {proj.category}
                </p>
                <h3 className="text-xl font-black leading-tight text-white md:text-2xl">
                  {proj.title}
                </h3>
              </div>

              {proj.badge && (
                <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 py-1 pl-1 pr-3 text-[9px] font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-black/30 backdrop-blur-md">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                    <Trophy className="h-3 w-3" />
                  </span>
                  {proj.badge}
                </span>
              )}

              <div className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white opacity-100 backdrop-blur transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>

        <p className="mt-1 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500 dark:text-gray-400 sm:hidden">
          Swipe · {FEATURED_PROJECTS.length} projects
        </p>
      </section>

      {/* SECTION 3: CORE ENGINEERING SYSTEMS (Matching AI Automation Systems layout) */}
      <section id="systems" className="mb-16 sm:mb-24 lg:mb-32">
        <div className="mb-8 text-center sm:mb-16">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-500 dark:text-gray-400">
            CORE ENGINEERING SYSTEMS
          </p>
          <h2 className="mt-3 text-[2.6rem] font-black leading-[0.95] text-neutral-900 dark:text-white sm:mt-4 sm:text-4xl md:text-5xl">
            Java &amp; backend <span className="text-emerald-500">systems</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-neutral-600 dark:text-gray-400">
            Modular backend blueprints, REST validation pipelines, relational SQL persistence, and
            algorithmic problem-solving workflows engineered for clarity and reliability.
          </p>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {ENGINEERING_SYSTEMS.map((sys) => {
            const Icon =
              sys.icon === "shield"
                ? ShieldCheck
                : sys.icon === "server"
                ? Server
                : sys.icon === "database"
                ? Database
                : Terminal;

            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => setActiveSystem(sys)}
                className={`group relative flex w-[85vw] max-w-[380px] shrink-0 snap-center flex-col overflow-hidden rounded-[2rem] border border-black/10 bg-white/80 text-left text-neutral-900 shadow-[0_10px_45px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-[transform,opacity] duration-200 active:scale-[0.98] dark:border-white/10 dark:bg-[#111111]/60 dark:text-white dark:shadow-[0_10px_45px_rgba(0,0,0,0.25)] lg:w-auto lg:max-w-none lg:shrink ${
                  sys.fullWidth ? "lg:col-span-2" : ""
                }`}
              >
                {/* Reference-matched 16:9 editorial typography poster */}
                <div
                  className={`relative aspect-video w-full overflow-hidden ${
                    sys.darkCover ? "bg-[#050606] text-white" : "bg-[#e8e8e8] text-[#141414]"
                  }`}
                >
                  <div className="flex h-full w-full flex-col justify-center px-8 transition-transform duration-500 group-hover:scale-[1.03] sm:px-14">
                    <div
                      className={`mb-3 font-mono text-[10px] ${
                        sys.darkCover ? "text-emerald-400/70" : "text-neutral-500"
                      }`}
                    >
                      {sys.subLine}
                    </div>
                    <div
                      className={`font-black leading-[1.02] tracking-tight ${
                        sys.fullWidth ? "text-3xl sm:text-5xl md:text-6xl" : "text-3xl sm:text-4xl"
                      }`}
                    >
                      {sys.headlineTop}
                      <span
                        className={
                          sys.darkCover ? "text-[#b8736f]" : "text-[#9f4a45]"
                        }
                      >
                        {sys.headlineAccent}
                      </span>
                      {sys.headlineEnd}
                    </div>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/25">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-white opacity-100 backdrop-blur transition-opacity lg:opacity-0 lg:group-hover:opacity-100">
                      <Play className="h-5 w-5 fill-current" />
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 opacity-100 transition-opacity dark:text-emerald-400 lg:opacity-0 lg:group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  <p className="mb-2 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400">
                    {sys.eyebrow}
                  </p>
                  <h3 className="mb-3 text-xl font-black leading-tight md:text-2xl">
                    {sys.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-neutral-600 dark:text-gray-400">
                    {sys.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {sys.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-black/10 bg-black/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-neutral-600 backdrop-blur-md dark:border-white/10 dark:bg-[#1c1c1c]/60 dark:text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-1 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-500 dark:text-gray-400 lg:hidden">
          Swipe · {ENGINEERING_SYSTEMS.length} systems
        </p>
      </section>

      {/* Project Inspection Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label={activeProject.title}
              className="w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/15 bg-[#111111] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">
                    {activeProject.index} — {activeProject.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-black">{activeProject.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-full bg-white/10 p-2 text-gray-300 hover:bg-white/20 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-gray-300">{activeProject.summary}</p>

              <div className="mt-4 rounded-2xl border border-white/10 bg-black/50 p-4 font-mono text-xs text-emerald-300">
                {activeProject.visualCode}
              </div>

              <ul className="mt-5 space-y-2">
                {activeProject.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-gray-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={SARANYA_PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black transition hover:bg-emerald-400"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>GitHub Profile</span>
                </a>
                <Link
                  href={`/projects/${activeProject.slug}`}
                  onClick={() => setActiveProject(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
                >
                  <span>Full Overview</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* System Modal */}
      <AnimatePresence>
        {activeSystem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveSystem(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label={activeSystem.title}
              className="w-full max-w-lg rounded-[2rem] border border-white/15 bg-[#111111] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">
                    {activeSystem.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-black">{activeSystem.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSystem(null)}
                  className="rounded-full bg-white/10 p-2 text-gray-300 hover:bg-white/20 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm text-gray-300">{activeSystem.description}</p>

              <ul className="mt-5 space-y-2.5">
                {activeSystem.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-gray-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeSystem.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

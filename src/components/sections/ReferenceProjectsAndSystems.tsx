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
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 dark:text-[#93C5FD]/70">
            PORTFOLIO
          </p>
          <h2 className="mt-3 text-[2.6rem] font-black leading-[0.95] text-slate-900 dark:text-white sm:mt-4 sm:text-4xl md:text-5xl">
            Featured <span className="text-[#2563EB] dark:text-[#38BDF8]">projects</span>
          </h2>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {FEATURED_PROJECTS.map((proj) => (
            <button
              key={proj.slug}
              type="button"
              onClick={() => setActiveProject(proj)}
              className="group relative aspect-[4/5] w-[78vw] max-w-[330px] shrink-0 snap-center overflow-hidden rounded-[2rem] border border-blue-200/40 bg-[#071426] text-left shadow-[0_12px_40px_rgba(7,20,38,0.4)] transition-[transform,opacity] duration-200 active:scale-[0.97] dark:border-[#38BDF8]/20 sm:w-auto sm:max-w-none sm:shrink"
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
                    "radial-gradient(rgba(147,197,253,0.35) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />

              {/* Subtle architectural code preview in upper-middle area */}
              <div className="pointer-events-none absolute inset-x-5 top-20 rounded-2xl border border-[#38BDF8]/20 bg-[#071426]/70 p-4 font-mono text-[11px] leading-relaxed text-[#93C5FD] backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]">
                <div className="mb-2 flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-blue-200/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                  {proj.imagePlaceholderLabel}
                </div>
                <div className="line-clamp-3 text-slate-100">{proj.visualCode}</div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.techStack.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[#2563EB]/25 px-2 py-0.5 text-[9px] text-[#93C5FD]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/50 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#38BDF8]">
                  {proj.index} — {proj.category}
                </p>
                <h3 className="text-xl font-black leading-tight text-white md:text-2xl">
                  {proj.title}
                </h3>
              </div>

              {proj.badge && (
                <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full border border-[#38BDF8]/25 bg-[#071426]/70 py-1 pl-1 pr-3 text-[9px] font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-blue-950/50 backdrop-blur-md">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3B82F6]/25 text-[#38BDF8]">
                    <Trophy className="h-3 w-3" />
                  </span>
                  {proj.badge}
                </span>
              )}

              <div className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F3A]/70 text-[#93C5FD] opacity-100 backdrop-blur transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>

        <p className="mt-1 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 dark:text-[#93C5FD]/70 sm:hidden">
          Swipe · {FEATURED_PROJECTS.length} projects
        </p>
      </section>

      {/* SECTION 3: CORE ENGINEERING SYSTEMS */}
      <section id="systems" className="mb-16 sm:mb-24 lg:mb-32">
        <div className="mb-8 text-center sm:mb-16">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 dark:text-[#93C5FD]/70">
            CORE ENGINEERING SYSTEMS
          </p>
          <h2 className="mt-3 text-[2.6rem] font-black leading-[0.95] text-slate-900 dark:text-white sm:mt-4 sm:text-4xl md:text-5xl">
            Java &amp; backend{" "}
            <span className="text-[#2563EB] dark:text-[#38BDF8]">systems</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-slate-600 dark:text-blue-100/75">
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
                className={`group relative flex w-[85vw] max-w-[380px] shrink-0 snap-center flex-col overflow-hidden rounded-[2rem] border border-blue-200 bg-white/85 text-left text-slate-900 shadow-[0_10px_45px_rgba(37,99,235,0.1)] backdrop-blur-xl transition-[transform,opacity] duration-200 active:scale-[0.98] dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/65 dark:text-white dark:shadow-[0_10px_45px_rgba(7,20,38,0.55)] lg:w-auto lg:max-w-none lg:shrink ${
                  sys.fullWidth ? "lg:col-span-2" : ""
                }`}
              >
                {/* Reference-matched 16:9 editorial typography poster */}
                <div
                  className={`relative aspect-video w-full overflow-hidden ${
                    sys.darkCover
                      ? "bg-[#071426] text-white"
                      : "bg-[#E8F1FF] text-[#071426] dark:bg-[#0E2748] dark:text-white"
                  }`}
                >
                  <div className="flex h-full w-full flex-col justify-center px-8 transition-transform duration-500 group-hover:scale-[1.03] sm:px-14">
                    <div
                      className={`mb-3 font-mono text-[10px] ${
                        sys.darkCover
                          ? "text-[#38BDF8]/80"
                          : "text-[#2563EB] dark:text-[#93C5FD]/80"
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
                          sys.darkCover
                            ? "text-[#38BDF8]"
                            : "text-[#2563EB] dark:text-[#38BDF8]"
                        }
                      >
                        {sys.headlineAccent}
                      </span>
                      {sys.headlineEnd}
                    </div>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center bg-[#071426]/10 transition-colors group-hover:bg-[#071426]/25">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#071426]/70 text-[#38BDF8] opacity-100 backdrop-blur transition-opacity lg:opacity-0 lg:group-hover:opacity-100">
                      <Play className="h-5 w-5 fill-current" />
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3B82F6]/15 text-[#2563EB] dark:text-[#38BDF8]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3B82F6]/15 text-[#2563EB] opacity-100 transition-opacity dark:text-[#38BDF8] lg:opacity-0 lg:group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  <p className="mb-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#2563EB] dark:text-[#38BDF8]">
                    {sys.eyebrow}
                  </p>
                  <h3 className="mb-3 text-xl font-black leading-tight md:text-2xl">
                    {sys.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-blue-100/75">
                    {sys.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {sys.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#2563EB] backdrop-blur-md dark:border-[#38BDF8]/20 dark:bg-[#071426]/65 dark:text-[#93C5FD]"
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

        <p className="mt-1 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 dark:text-[#93C5FD]/70 lg:hidden">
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
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#071426]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label={activeProject.title}
              className="w-full max-w-xl overflow-hidden rounded-[2rem] border border-[#38BDF8]/25 bg-[#0B1F3A] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#38BDF8]">
                    {activeProject.index} — {activeProject.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-black">{activeProject.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-full bg-white/10 p-2 text-[#93C5FD] hover:bg-white/20 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-blue-100/85">
                {activeProject.summary}
              </p>

              <div className="mt-4 rounded-2xl border border-[#38BDF8]/20 bg-[#071426] p-4 font-mono text-xs text-[#93C5FD]">
                {activeProject.visualCode}
              </div>

              <ul className="mt-5 space-y-2">
                {activeProject.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-blue-100/85">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#38BDF8]/20 bg-[#071426]/65 px-3 py-1 text-[10px] font-bold uppercase text-[#93C5FD]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#38BDF8]/15 pt-5">
                <a
                  href={SARANYA_PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#3B82F6]"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>GitHub Profile</span>
                </a>
                <Link
                  href={`/projects/${activeProject.slug}`}
                  onClick={() => setActiveProject(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#38BDF8]/25 bg-[#071426]/70 px-4 py-2.5 text-xs font-bold text-[#93C5FD] transition hover:bg-[#3B82F6]/20 hover:text-white"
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
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#071426]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label={activeSystem.title}
              className="w-full max-w-lg rounded-[2rem] border border-[#38BDF8]/25 bg-[#0B1F3A] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#38BDF8]">
                    {activeSystem.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-black">{activeSystem.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSystem(null)}
                  className="rounded-full bg-white/10 p-2 text-[#93C5FD] hover:bg-white/20 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm text-blue-100/85">{activeSystem.description}</p>

              <ul className="mt-5 space-y-2.5">
                {activeSystem.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-blue-100/85">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeSystem.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#38BDF8]/20 bg-[#071426]/65 px-3 py-1 text-[10px] font-bold uppercase text-[#93C5FD]"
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

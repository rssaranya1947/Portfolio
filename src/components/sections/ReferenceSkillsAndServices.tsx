"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownUp,
  ArrowUpRight,
  Binary,
  Braces,
  CheckCircle2,
  Code2,
  Coffee,
  Cpu,
  Database,
  GitBranch,
  Github,
  Globe,
  Laptop,
  Layers,
  ShieldAlert,
  Terminal,
  Workflow,
  X,
} from "lucide-react";
import { SERVICES_LIST, SKILL_GROUPS, type ServiceItem } from "@/data/portfolio";

function renderSkillIcon(iconKey: string) {
  switch (iconKey) {
    case "java":
      return <Coffee className="h-5 w-5" />;
    case "python":
      return <Code2 className="h-5 w-5" />;
    case "c":
    case "cpp":
      return <Braces className="h-5 w-5" />;
    case "mysql":
    case "dbtool":
      return <Database className="h-5 w-5" />;
    case "oop":
    case "layers":
      return <Layers className="h-5 w-5" />;
    case "dsa":
      return <Binary className="h-5 w-5" />;
    case "sort":
      return <ArrowDownUp className="h-5 w-5" />;
    case "shield":
      return <ShieldAlert className="h-5 w-5" />;
    case "vscode":
      return <Laptop className="h-5 w-5" />;
    case "git":
      return <GitBranch className="h-5 w-5" />;
    case "github":
      return <Github className="h-5 w-5" />;
    case "web":
      return <Globe className="h-5 w-5" />;
    default:
      return <Terminal className="h-5 w-5" />;
  }
}

export function ReferenceSkillsAndServices() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  return (
    <>
      {/* SECTION 4: TECHNICAL SKILLS */}
      <section id="skills" className="py-9 sm:py-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-black/10 bg-white/80 p-4 text-neutral-900 backdrop-blur-xl dark:border-white/5 dark:bg-[#161616]/60 dark:text-white sm:rounded-[2.5rem] sm:p-10">
          <h2 className="mb-8 text-2xl font-black uppercase tracking-wide sm:text-3xl md:mb-12 md:text-4xl">
            Technical Skills
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-[2rem] border border-black/10 bg-neutral-50/90 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/60"
              >
                <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-white">
                  {group.title}
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex flex-col items-center gap-2.5 rounded-2xl border border-black/10 bg-white px-3 py-5 transition-all hover:-translate-y-1 dark:border-white/10 dark:bg-[#1c1c1c]/60 dark:backdrop-blur-md"
                    >
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 bg-gradient-to-b from-black/5 to-transparent text-neutral-700 transition-colors group-hover:border-emerald-500/60 group-hover:text-emerald-500 dark:border-white/15 dark:from-white/10 dark:to-white/[0.02] dark:text-gray-200 dark:group-hover:border-emerald-400/60 dark:group-hover:text-emerald-300"
                        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15)" }}
                      >
                        {renderSkillIcon(item.iconKey)}
                      </div>
                      <span className="text-center text-[11px] font-bold leading-snug text-neutral-800 dark:text-gray-200">
                        {item.name}
                      </span>
                      <div className="w-full max-w-[110px] space-y-1">
                        <div className="h-1 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                          <div
                            className="h-full rounded-full bg-emerald-500/80"
                            style={{ width: `${item.levelPercent}%` }}
                          />
                        </div>
                        <div className="text-center text-[9px] font-bold uppercase tracking-wider text-neutral-500 dark:text-gray-400">
                          {item.levelLabel}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: SERVICES / FOCUS AREAS */}
      <section id="services" className="py-9 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center sm:mb-16">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-500 dark:text-gray-400">
              WHAT I FOCUS ON
            </p>
            <h2 className="mt-3 text-[2.6rem] font-black leading-[0.95] text-neutral-900 dark:text-white sm:mt-4 sm:text-4xl md:text-5xl">
              Services
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES_LIST.map((srv) => {
              const Icon =
                srv.icon === "globe"
                  ? Globe
                  : srv.icon === "workflow"
                  ? Workflow
                  : srv.icon === "cpu"
                  ? Cpu
                  : srv.icon === "database"
                  ? Database
                  : Code2;

              return (
                <button
                  key={srv.title}
                  type="button"
                  onClick={() => setActiveService(srv)}
                  className="group flex items-center justify-between gap-4 rounded-[2rem] border border-black/10 bg-white/80 p-7 text-left text-neutral-900 backdrop-blur-xl transition-all hover:-translate-y-1 dark:border-white/10 dark:bg-[#111111]/60 dark:text-white"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
                      <Icon className="h-[22px] w-[22px]" />
                    </div>
                    <h3 className="text-base font-black leading-tight">{srv.title}</h3>
                  </div>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-emerald-500 opacity-0 transition-opacity group-hover:opacity-100 dark:text-emerald-400" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label={activeService.title}
              className="w-full max-w-md rounded-[2rem] border border-white/15 bg-[#111111] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">
                    Focus Area
                  </p>
                  <h3 className="mt-2 text-2xl font-black">{activeService.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-full bg-white/10 p-2 text-gray-300 hover:bg-white/20 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-gray-300">
                {activeService.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeService.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs text-gray-300">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

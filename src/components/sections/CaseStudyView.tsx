"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Github } from "lucide-react";
import { SARANYA_PROFILE, type ProjectItem } from "@/data/portfolio";

export function CaseStudyView({
  project,
  nextProject,
  prevProject,
}: {
  project: ProjectItem;
  nextProject: ProjectItem;
  prevProject: ProjectItem;
}) {
  return (
    <div className="min-h-screen bg-transparent px-4 py-16 text-slate-900 dark:text-white sm:px-6">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-slate-500 transition hover:text-[#2563EB] dark:text-[#93C5FD]/80 dark:hover:text-[#38BDF8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <header className="mt-8 rounded-[2.5rem] border border-blue-200 bg-white/85 p-8 backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/75 sm:p-10">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#2563EB] dark:text-[#38BDF8]">
            {`${project.index} — ${project.category}`}
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-blue-100/80">
            {project.summary}
          </p>

          <div className="mt-6 rounded-2xl border border-[#38BDF8]/20 bg-[#071426] p-4 font-mono text-xs text-[#93C5FD]">
            {project.visualCode}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase text-[#2563EB] dark:border-[#38BDF8]/20 dark:bg-[#071426]/65 dark:text-[#93C5FD]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-blue-200/70 pt-6 dark:border-[#38BDF8]/15">
            <a
              href={SARANYA_PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#3B82F6]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Profile</span>
            </a>
          </div>
        </header>

        <section className="mt-8 rounded-[2.5rem] border border-blue-200 bg-white/85 p-8 backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/75">
          <h2 className="text-xl font-black uppercase tracking-wide">Key Highlights</h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-700 dark:text-blue-100/85">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>

        <nav className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="rounded-[2rem] border border-blue-200 bg-white/85 p-6 transition hover:border-[#3B82F6]/50 dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/75 dark:hover:border-[#38BDF8]/50"
          >
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-[#93C5FD]/75">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </div>
            <div className="mt-2 text-lg font-black">{prevProject.title}</div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="rounded-[2rem] border border-blue-200 bg-white/85 p-6 text-right transition hover:border-[#3B82F6]/50 dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/75 dark:hover:border-[#38BDF8]/50"
          >
            <div className="flex items-center justify-end gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-[#93C5FD]/75">
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
            <div className="mt-2 text-lg font-black">{nextProject.title}</div>
          </Link>
        </nav>
      </article>
    </div>
  );
}

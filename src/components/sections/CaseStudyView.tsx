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
    <div className="min-h-screen bg-[#fafafa] px-4 py-16 text-neutral-900 dark:bg-[#0a0a0a] dark:text-white sm:px-6">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-neutral-500 transition hover:text-emerald-500 dark:text-gray-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <header className="mt-8 rounded-[2.5rem] border border-black/10 bg-white/80 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/70 sm:p-10">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500 dark:text-emerald-400">
            {`${project.index} — ${project.category}`}
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-gray-300">
            {project.summary}
          </p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-[#070908] p-4 font-mono text-xs text-emerald-300">
            {project.visualCode}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-black/10 bg-black/5 px-3 py-1 text-[10px] font-bold uppercase text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-black/10 pt-6 dark:border-white/10">
            <a
              href={SARANYA_PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black transition hover:bg-emerald-400"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Profile</span>
            </a>
          </div>
        </header>

        <section className="mt-8 rounded-[2.5rem] border border-black/10 bg-white/80 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/70">
          <h2 className="text-xl font-black uppercase tracking-wide">Key Highlights</h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-neutral-700 dark:text-gray-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>

        <nav className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="rounded-[2rem] border border-black/10 bg-white/80 p-6 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#111111]/70"
          >
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-500 dark:text-gray-400">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </div>
            <div className="mt-2 text-lg font-black">{prevProject.title}</div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="rounded-[2rem] border border-black/10 bg-white/80 p-6 text-right transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#111111]/70"
          >
            <div className="flex items-center justify-end gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-500 dark:text-gray-400">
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

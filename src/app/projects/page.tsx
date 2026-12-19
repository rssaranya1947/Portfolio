import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS, SARANYA_PROFILE } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] px-4 py-16 text-neutral-900 dark:bg-[#0a0a0a] dark:text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-neutral-500 transition hover:text-emerald-500 dark:text-gray-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-8 mb-12">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-500 dark:text-gray-400">
            PORTFOLIO
          </p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">
            {SARANYA_PROFILE.fullName}&apos;s <span className="text-emerald-500">Projects</span>
          </h1>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((proj) => (
            <Link
              key={proj.slug}
              href={`/projects/${proj.slug}`}
              className="group relative flex flex-col justify-between rounded-[2rem] border border-black/10 bg-white/80 p-6 backdrop-blur-xl transition-all hover:-translate-y-1 dark:border-white/10 dark:bg-[#111111]/70"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.25em] text-emerald-500 dark:text-emerald-400">
                  <span>
                    {proj.index} — {proj.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
                <h2 className="mt-3 text-xl font-black">{proj.title}</h2>
                <p className="mt-2 text-sm text-neutral-600 dark:text-gray-400">{proj.summary}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {proj.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-black/10 bg-black/5 px-2.5 py-1 text-[10px] font-bold uppercase dark:border-white/10 dark:bg-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

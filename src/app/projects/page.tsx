import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS, SARANYA_PROFILE } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-transparent px-4 py-16 text-slate-900 dark:text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-slate-500 transition hover:text-[#2563EB] dark:text-[#93C5FD]/80 dark:hover:text-[#38BDF8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-8 mb-12">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 dark:text-[#93C5FD]/70">
            PORTFOLIO
          </p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">
            {SARANYA_PROFILE.fullName}&apos;s{" "}
            <span className="text-[#2563EB] dark:text-[#38BDF8]">Projects</span>
          </h1>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((proj) => (
            <Link
              key={proj.slug}
              href={`/projects/${proj.slug}`}
              className="group relative flex flex-col justify-between rounded-[2rem] border border-blue-200 bg-white/85 p-6 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-[#3B82F6]/45 dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/75 dark:hover:border-[#38BDF8]/45"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.25em] text-[#2563EB] dark:text-[#38BDF8]">
                  <span>
                    {proj.index} — {proj.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
                <h2 className="mt-3 text-xl font-black">{proj.title}</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-blue-100/75">
                  {proj.summary}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {proj.techStack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase text-[#2563EB] dark:border-[#38BDF8]/20 dark:bg-[#071426]/65 dark:text-[#93C5FD]"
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

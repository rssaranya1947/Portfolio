import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EXPERIENCE_LIST, SARANYA_PROFILE } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-transparent px-4 py-16 text-slate-900 dark:text-white sm:px-6">
      <div className="mx-auto max-w-4xl space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-slate-500 transition hover:text-[#2563EB] dark:text-[#93C5FD]/80 dark:hover:text-[#38BDF8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <div className="rounded-[2.5rem] border border-blue-200 bg-white/85 p-8 backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/75">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#2563EB] dark:text-[#38BDF8]">
            {SARANYA_PROFILE.professionalTitle}
          </p>
          <h1 className="mt-3 text-4xl font-black uppercase">{SARANYA_PROFILE.fullName}</h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-blue-100/80">
            {SARANYA_PROFILE.craftSummary}
          </p>
        </div>

        <div className="space-y-4">
          {EXPERIENCE_LIST.map((e) => (
            <div
              key={e.title}
              className="rounded-[2rem] border border-blue-200 bg-white/85 p-6 dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/75"
            >
              <h2 className="text-xl font-bold">{e.title}</h2>
              <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-[#93C5FD]/75">
                {e.organization} • {e.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

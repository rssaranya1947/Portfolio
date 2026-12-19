import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EXPERIENCE_LIST, SARANYA_PROFILE } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] px-4 py-16 text-neutral-900 dark:bg-[#0a0a0a] dark:text-white sm:px-6">
      <div className="mx-auto max-w-4xl space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-neutral-500 transition hover:text-emerald-500 dark:text-gray-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <div className="rounded-[2.5rem] border border-black/10 bg-white/80 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/70">
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-500 dark:text-emerald-400">
            {SARANYA_PROFILE.professionalTitle}
          </p>
          <h1 className="mt-3 text-4xl font-black uppercase">{SARANYA_PROFILE.fullName}</h1>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-gray-300">
            {SARANYA_PROFILE.craftSummary}
          </p>
        </div>

        <div className="space-y-4">
          {EXPERIENCE_LIST.map((e) => (
            <div
              key={e.title}
              className="rounded-[2rem] border border-black/10 bg-white/80 p-6 dark:border-white/10 dark:bg-[#111111]/70"
            >
              <h2 className="text-xl font-bold">{e.title}</h2>
              <p className="text-xs uppercase tracking-wider text-neutral-500 dark:text-gray-400">
                {e.organization} • {e.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

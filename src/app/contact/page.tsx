import Link from "next/link";
import { ArrowLeft, Github, Linkedin, Mail } from "lucide-react";
import { SARANYA_PROFILE } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-transparent px-4 py-16 text-slate-900 dark:text-white sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-slate-500 transition hover:text-[#2563EB] dark:text-[#93C5FD]/80 dark:hover:text-[#38BDF8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-8 rounded-[2.5rem] border border-blue-200 bg-white/85 p-10 text-center backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/75">
          <h1 className="text-3xl font-black uppercase sm:text-4xl">Let&apos;s Work Together</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-slate-600 dark:text-blue-100/80">
            {SARANYA_PROFILE.fullName} — {SARANYA_PROFILE.professionalTitle} ({SARANYA_PROFILE.department}, {SARANYA_PROFILE.college}).
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={SARANYA_PROFILE.socials.email}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 font-bold text-white transition hover:bg-[#3B82F6]"
            >
              <Mail className="h-4 w-4" />
              <span>{SARANYA_PROFILE.email}</span>
            </a>
            <ResumeButton
              label="Download Resume"
              className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/25 bg-[#071426] px-6 py-3 font-bold text-white transition hover:bg-[#0E2748]"
            />
            <a
              href={SARANYA_PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 font-bold text-slate-900 dark:border-[#38BDF8]/20 dark:bg-[#071426]/70 dark:text-[#93C5FD]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={SARANYA_PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 font-bold text-slate-900 dark:border-[#38BDF8]/20 dark:bg-[#071426]/70 dark:text-[#93C5FD]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowLeft, Github, Linkedin, Mail } from "lucide-react";
import { SARANYA_PROFILE } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-transparent px-4 py-16 text-neutral-900 dark:text-white sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-neutral-500 transition hover:text-emerald-500 dark:text-gray-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-8 rounded-[2.5rem] border border-black/10 bg-white/80 p-10 text-center backdrop-blur-xl dark:border-white/10 dark:bg-[#161616]/70">
          <h1 className="text-3xl font-black uppercase sm:text-4xl">Let&apos;s Work Together</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-neutral-600 dark:text-gray-300">
            {SARANYA_PROFILE.fullName} — {SARANYA_PROFILE.professionalTitle} ({SARANYA_PROFILE.department}, {SARANYA_PROFILE.college}).
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={SARANYA_PROFILE.socials.email}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-bold text-black transition hover:bg-emerald-400"
            >
              <Mail className="h-4 w-4" />
              <span>{SARANYA_PROFILE.email}</span>
            </a>
            <ResumeButton
              label="Download Resume"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-neutral-900 px-6 py-3 font-bold text-white transition hover:bg-neutral-800"
            />
            <a
              href={SARANYA_PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-black/5 px-5 py-3 font-bold dark:border-white/10 dark:bg-white/10"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={SARANYA_PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-black/5 px-5 py-3 font-bold dark:border-white/10 dark:bg-white/10"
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

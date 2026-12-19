"use client";

import { ChevronRight, Github, Linkedin, Mail } from "lucide-react";
import { EXPERIENCE_LIST, SARANYA_PROFILE } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";

export function ReferenceExperienceAndContact() {
  return (
    <>
      {/* SECTION 8: EDUCATION & ACHIEVEMENTS */}
      <section id="experience" className="py-9 sm:py-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-blue-200 bg-white/85 p-4 text-slate-900 shadow-[0_10px_45px_rgba(37,99,235,0.08)] backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/60 dark:text-white sm:rounded-[2.5rem] sm:p-10">
          <h2 className="mb-8 text-2xl font-black uppercase tracking-wide sm:text-3xl md:mb-12 md:text-4xl">
            Education &amp; Achievements
          </h2>

          <div className="space-y-8">
            {EXPERIENCE_LIST.map((item) => (
              <div
                key={item.title}
                className="rounded-[2rem] border border-blue-200 bg-blue-50/75 p-6 backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#071426]/65"
              >
                <h3 className="mb-1 text-2xl font-bold">{item.title}</h3>
                <p className="mb-4 text-sm uppercase tracking-wider text-slate-500 dark:text-[#93C5FD]/80">
                  {item.organization} • {item.period}
                </p>
                <ul className="space-y-2">
                  {item.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-blue-100/85"
                    >
                      <ChevronRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CONTACT CTA + RESUME */}
      <section id="contact" className="py-9 sm:py-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-blue-200 bg-white/85 p-4 text-center text-slate-900 shadow-[0_10px_45px_rgba(37,99,235,0.08)] backdrop-blur-xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/60 dark:text-white sm:rounded-[2.5rem] sm:p-10">
          <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide sm:text-3xl md:text-4xl">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-600 dark:text-blue-100/80">
            Looking for opportunities to gain practical industry experience in Java programming,
            software development, and emerging technologies.
          </p>

          <div className="flex flex-col flex-wrap items-center justify-center gap-4 sm:flex-row">
            <a
              href={SARANYA_PROFILE.socials.email}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#3B82F6] px-8 py-3 font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:from-[#3B82F6] hover:to-[#38BDF8]"
            >
              <Mail className="h-5 w-5" />
              <span>Get In Touch</span>
            </a>

            <ResumeButton
              label="Download Resume"
              className="flex items-center gap-2 rounded-xl border border-[#38BDF8]/25 bg-[#071426] px-8 py-3 font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-[#0B1F3A] dark:bg-[#071426]/90 dark:hover:bg-[#0E2748]"
            />

            <a
              href={SARANYA_PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-6 py-3 font-bold text-slate-900 transition-all hover:bg-blue-100 dark:border-[#38BDF8]/20 dark:bg-[#071426]/70 dark:text-[#93C5FD] dark:hover:bg-[#3B82F6]/20 dark:hover:text-white"
            >
              <Github className="h-5 w-5" />
              <span>GitHub</span>
            </a>

            <a
              href={SARANYA_PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-6 py-3 font-bold text-slate-900 transition-all hover:bg-blue-100 dark:border-[#38BDF8]/20 dark:bg-[#071426]/70 dark:text-[#93C5FD] dark:hover:bg-[#3B82F6]/20 dark:hover:text-white"
            >
              <Linkedin className="h-5 w-5" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="mt-16 border-t border-blue-200/70 pt-8 text-xs uppercase tracking-widest text-slate-500 dark:border-[#38BDF8]/15 dark:text-[#93C5FD]/60">
            <a
              href={SARANYA_PROFILE.socials.email}
              className="mb-2 inline-block text-sm lowercase tracking-normal transition hover:text-[#38BDF8]"
            >
              {SARANYA_PROFILE.email}
            </a>
            <p>© 2026 {SARANYA_PROFILE.fullName}.</p>
          </div>
        </div>
      </section>

      {/* Reference Footer */}
      <footer className="relative z-10 border-t border-blue-200/70 bg-[#f4f8ff]/75 px-6 py-16 text-center backdrop-blur-md dark:border-[#38BDF8]/15 dark:bg-[#071426]/75">
        <div className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 dark:text-[#93C5FD]/65">
          © 2026 {SARANYA_PROFILE.fullName}
        </div>
      </footer>
    </>
  );
}

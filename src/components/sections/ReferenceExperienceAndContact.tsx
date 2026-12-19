"use client";

import { ChevronRight, Github, Linkedin, Mail } from "lucide-react";
import { EXPERIENCE_LIST, SARANYA_PROFILE } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";

export function ReferenceExperienceAndContact() {
  return (
    <>
      {/* SECTION 8: ACHIEVEMENTS & TRAINING */}
      <section id="experience" className="py-9 sm:py-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-black/10 bg-white/80 p-4 text-neutral-900 backdrop-blur-xl dark:border-white/5 dark:bg-[#161616]/60 dark:text-white sm:rounded-[2.5rem] sm:p-10">
          <h2 className="mb-8 text-2xl font-black uppercase tracking-wide sm:text-3xl md:mb-12 md:text-4xl">
            Education &amp; Achievements
          </h2>

          <div className="space-y-8">
            {EXPERIENCE_LIST.map((item) => (
              <div
                key={item.title}
                className="rounded-[2rem] border border-black/10 bg-neutral-50/90 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/60"
              >
                <h3 className="mb-1 text-2xl font-bold">{item.title}</h3>
                <p className="mb-4 text-sm uppercase tracking-wider text-neutral-500 dark:text-gray-400">
                  {item.organization} • {item.period}
                </p>
                <ul className="space-y-2">
                  {item.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-neutral-700 dark:text-gray-300"
                    >
                      <ChevronRight className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-500" />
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
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-black/10 bg-white/80 p-4 text-center text-neutral-900 backdrop-blur-xl dark:border-white/5 dark:bg-[#161616]/60 dark:text-white sm:rounded-[2.5rem] sm:p-10">
          <h2 className="mb-4 text-2xl font-bold uppercase tracking-wide sm:text-3xl md:text-4xl">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-neutral-600 dark:text-gray-300">
            Looking for opportunities to gain practical industry experience in Java programming,
            software development, and emerging technologies.
          </p>

          <div className="flex flex-col flex-wrap items-center justify-center gap-4 sm:flex-row">
            <a
              href={SARANYA_PROFILE.socials.email}
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-8 py-3 font-bold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600"
            >
              <Mail className="h-5 w-5" />
              <span>Get In Touch</span>
            </a>

            <ResumeButton
              label="Download Resume"
              className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-neutral-900 px-8 py-3 font-bold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-neutral-800 dark:bg-neutral-800 dark:hover:bg-neutral-700"
            />

            <a
              href={SARANYA_PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-black/10 bg-black/5 px-6 py-3 font-bold text-neutral-900 transition-all hover:bg-black/10 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            >
              <Github className="h-5 w-5" />
              <span>GitHub</span>
            </a>

            <a
              href={SARANYA_PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-black/10 bg-black/5 px-6 py-3 font-bold text-neutral-900 transition-all hover:bg-black/10 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            >
              <Linkedin className="h-5 w-5" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="mt-16 border-t border-black/10 pt-8 text-xs uppercase tracking-widest text-neutral-500 dark:border-white/5 dark:text-gray-500">
            <a
              href={SARANYA_PROFILE.socials.email}
              className="mb-2 inline-block text-sm lowercase tracking-normal transition hover:text-emerald-500"
            >
              {SARANYA_PROFILE.email}
            </a>
            <p>© 2026 {SARANYA_PROFILE.fullName}.</p>
          </div>
        </div>
      </section>

      {/* Reference Footer */}
      <footer className="relative z-10 border-t border-black/10 bg-[#fafafa]/70 px-6 py-16 text-center backdrop-blur-md dark:border-white/5 dark:bg-[#0a0a0a]/60">
        <div className="text-xs font-black uppercase tracking-[0.2em] text-neutral-500 dark:text-gray-500">
          © 2026 {SARANYA_PROFILE.fullName}
        </div>
      </footer>
    </>
  );
}

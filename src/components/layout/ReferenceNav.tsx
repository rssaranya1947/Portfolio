"use client";

import { useEffect, useState } from "react";
import { Github, Link as LinkIcon, Linkedin, Mail, Moon, Sun } from "lucide-react";
import { SARANYA_PROFILE } from "@/data/portfolio";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "systems", label: "Systems" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "availability", label: "Availability" },
  { id: "certificates", label: "Certificates" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function ReferenceNav() {
  const { theme, toggleTheme } = useTheme();
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    for (const sec of SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="relative z-10 flex h-16 items-center justify-between px-4 pt-3 md:hidden">
        <a
          href="#home"
          className="text-lg font-black uppercase tracking-tighter text-slate-900 dark:text-white"
        >
          {SARANYA_PROFILE.firstName}{" "}
          <span className="text-[#2563EB] dark:text-[#38BDF8]">{SARANYA_PROFILE.lastName}</span>
        </a>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blue-950/10 text-slate-900 transition hover:bg-blue-950/15 dark:bg-[#0B1F3A]/80 dark:text-[#93C5FD] dark:hover:bg-[#2563EB]/30"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      {/* Desktop Top Centered Floating Pill Navbar */}
      <nav
        aria-label="Primary navigation"
        className="fixed left-1/2 top-8 z-50 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-blue-200 bg-white/85 p-1.5 text-slate-900 shadow-[0_12px_40px_rgba(37,99,235,0.16)] backdrop-blur-2xl dark:border-[#38BDF8]/15 dark:bg-[#0B1F3A]/80 dark:text-white dark:shadow-[0_12px_40px_rgba(7,20,38,0.75)] md:flex"
      >
        {SECTIONS.map((sec) => {
          const active = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className={cn(
                "whitespace-nowrap rounded-full px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all lg:px-5",
                active
                  ? "bg-[#2563EB] text-white shadow-[0_0_20px_rgba(59,130,246,0.45)] dark:bg-[#2563EB]/85 dark:text-white"
                  : "text-slate-500 hover:text-[#2563EB] dark:text-[#93C5FD]/65 dark:hover:text-[#38BDF8]"
              )}
            >
              {sec.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="inline-flex items-center justify-center rounded-full bg-blue-500/10 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#2563EB] transition hover:bg-blue-500/20 dark:bg-[#3B82F6]/15 dark:text-[#93C5FD] dark:hover:bg-[#3B82F6]/30"
        >
          {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>
      </nav>

      {/* Desktop Left Vertical Floating Social Dock */}
      <div className="fixed left-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-white/85 p-2 text-slate-700 shadow-[0_12px_36px_rgba(37,99,235,0.16)] backdrop-blur-2xl dark:bg-[#0B1F3A]/80 dark:text-[#93C5FD] dark:shadow-[0_12px_36px_rgba(7,20,38,0.8)] sm:left-6 md:flex">
        <a
          href={SARANYA_PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-600 transition hover:bg-[#2563EB]/10 hover:text-[#2563EB] dark:text-[#93C5FD] dark:hover:bg-[#3B82F6]/20 dark:hover:text-[#38BDF8]"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href={SARANYA_PROFILE.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-600 transition hover:bg-[#2563EB]/10 hover:text-[#2563EB] dark:text-[#93C5FD] dark:hover:bg-[#3B82F6]/20 dark:hover:text-[#38BDF8]"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <button
          type="button"
          onClick={() => scrollToSection("contact")}
          aria-label="Quick links & contact"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-600 transition hover:bg-[#2563EB]/10 hover:text-[#2563EB] dark:text-[#93C5FD] dark:hover:bg-[#3B82F6]/20 dark:hover:text-[#38BDF8]"
        >
          <LinkIcon className="h-5 w-5" />
        </button>
        <a
          href={SARANYA_PROFILE.socials.email}
          aria-label="Send email"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-600 transition hover:bg-[#2563EB]/10 hover:text-[#2563EB] dark:text-[#93C5FD] dark:hover:bg-[#3B82F6]/20 dark:hover:text-[#38BDF8]"
        >
          <Mail className="h-5 w-5" />
        </a>
      </div>
    </>
  );
}

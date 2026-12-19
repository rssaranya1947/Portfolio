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
          className="text-lg font-black uppercase tracking-tighter text-neutral-900 dark:text-white"
        >
          {SARANYA_PROFILE.firstName}{" "}
          <span className="text-emerald-500">{SARANYA_PROFILE.lastName}</span>
        </a>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-neutral-900/10 text-neutral-900 transition hover:bg-neutral-900/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      {/* Desktop Top Centered Floating Pill Navbar */}
      <nav
        aria-label="Primary navigation"
        className="fixed left-1/2 top-8 z-50 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-black/10 bg-white/80 p-1.5 text-neutral-900 shadow-2xl backdrop-blur-2xl dark:border-white/5 dark:bg-[#121212]/70 dark:text-white md:flex"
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
                  ? "bg-neutral-900 text-white shadow-inner dark:bg-white/10 dark:text-white"
                  : "text-neutral-500 hover:text-neutral-900 dark:text-gray-500 dark:hover:text-gray-300"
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
          className="inline-flex items-center justify-center rounded-full bg-neutral-900/10 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-900 transition hover:bg-neutral-900/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
        >
          {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>
      </nav>

      {/* Desktop Left Vertical Floating Social Dock */}
      <div className="fixed left-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-emerald-500/20 bg-white/80 p-2 text-neutral-800 shadow-2xl backdrop-blur-2xl dark:bg-[#121212]/70 dark:text-white sm:left-6 md:flex">
        <a
          href={SARANYA_PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-600 transition hover:bg-black/5 hover:text-neutral-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href={SARANYA_PROFILE.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-600 transition hover:bg-black/5 hover:text-neutral-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <button
          type="button"
          onClick={() => scrollToSection("contact")}
          aria-label="Quick links & contact"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-600 transition hover:bg-black/5 hover:text-neutral-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <LinkIcon className="h-5 w-5" />
        </button>
        <a
          href={SARANYA_PROFILE.socials.email}
          aria-label="Send email"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-600 transition hover:bg-black/5 hover:text-neutral-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <Mail className="h-5 w-5" />
        </a>
      </div>
    </>
  );
}

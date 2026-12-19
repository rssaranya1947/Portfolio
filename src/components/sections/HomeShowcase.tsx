"use client";

import { useState } from "react";
import { ReferenceNav } from "@/components/layout/ReferenceNav";
import { ReferenceHeroBento } from "@/components/sections/ReferenceHeroBento";
import { ReferenceProjectsAndSystems } from "@/components/sections/ReferenceProjectsAndSystems";
import { ReferenceSkillsAndServices } from "@/components/sections/ReferenceSkillsAndServices";
import { ReferenceAvailabilityAndCerts } from "@/components/sections/ReferenceAvailabilityAndCerts";
import { ReferenceExperienceAndContact } from "@/components/sections/ReferenceExperienceAndContact";
import { FloatingAiOrb } from "@/components/ui/FloatingAiOrb";

export function HomeShowcase() {
  const [aiOpen, setAiOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fafafa] font-sans text-neutral-900 transition-colors duration-300 selection:bg-emerald-500/30 dark:bg-[#0a0a0a] dark:text-white">
      <ReferenceNav />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-4 sm:px-6 sm:pb-20 md:pt-32">
        <ReferenceHeroBento onOpenAi={() => setAiOpen(true)} onScrollTo={scrollTo} />
        <ReferenceProjectsAndSystems />
        <ReferenceSkillsAndServices />
        <ReferenceAvailabilityAndCerts />
        <ReferenceExperienceAndContact />
      </main>

      <FloatingAiOrb open={aiOpen} onOpenChange={setAiOpen} />
    </div>
  );
}

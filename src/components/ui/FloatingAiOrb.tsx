"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";
import {
  ASSISTANT_QUICK_PROMPTS,
  SARANYA_PROFILE,
  replyAsSaranyaAssistant,
} from "@/data/portfolio";

interface Message {
  role: "assistant" | "user";
  text: string;
}

export function FloatingAiOrb({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: `Hi! I'm ${SARANYA_PROFILE.fullName}'s portfolio assistant. Ask about her ${SARANYA_PROFILE.department} studies at ${SARANYA_PROFILE.college}, Java & MySQL skills, projects, or achievements.`,
    },
  ]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const answer = replyAsSaranyaAssistant(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "assistant", text: answer },
    ]);
    setInput("");
  };

  return (
    <>
      {/* Floating Glowing Emerald Orb (Desktop / Tablet) */}
      <div className="fixed bottom-6 right-6 z-[60] hidden flex-col items-end gap-3 animate-gentle-float sm:flex">
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open chat assistant"
          className="ai-orb relative inline-flex h-14 w-14 items-center justify-center rounded-full text-white transition-transform hover:scale-105 sm:h-16 sm:w-16"
        >
          <span className="ai-orb-shine" aria-hidden="true" />
          <Sparkles className="relative z-10 h-5 w-5" />
        </button>
      </div>

      {/* Assistant Chat Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 z-[90] flex items-end justify-end bg-black/50 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Portfolio AI Assistant"
              className="flex max-h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-[#111111]"
            >
              <div className="flex items-center justify-between border-b border-black/10 px-5 py-4 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <span className="ai-orb relative inline-flex h-9 w-9 items-center justify-center rounded-full text-white">
                    <span className="ai-orb-shine" aria-hidden="true" />
                    <Sparkles className="relative z-10 h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-black text-neutral-900 dark:text-white">
                      Ask about {SARANYA_PROFILE.fullName}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">
                      Instant Portfolio Assistant
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="rounded-full p-2 text-neutral-500 hover:bg-black/5 dark:text-gray-400 dark:hover:bg-white/10"
                  aria-label="Close assistant"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-5">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                      m.role === "user"
                        ? "ml-auto bg-emerald-500 font-medium text-black"
                        : "bg-neutral-100 text-neutral-800 dark:bg-white/5 dark:text-gray-200"
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              <div className="border-t border-black/10 p-4 dark:border-white/10">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {ASSISTANT_QUICK_PROMPTS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => ask(p.query)}
                      className="rounded-full border border-black/10 bg-neutral-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-neutral-700 transition hover:border-emerald-500/40 hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:text-emerald-400"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    ask(input);
                  }}
                  className="flex items-center gap-2 rounded-2xl border border-black/10 bg-neutral-50 p-1.5 dark:border-white/10 dark:bg-black/40"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Java, CGPA, projects..."
                    className="w-full bg-transparent px-3 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none dark:text-white dark:placeholder:text-gray-500"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-black transition hover:bg-emerald-400"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

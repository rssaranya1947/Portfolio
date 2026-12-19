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
      {/* Floating Glowing Blue Orb (Desktop / Tablet) */}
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
            className="fixed inset-0 z-[90] flex items-end justify-end bg-[#071426]/70 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Portfolio AI Assistant"
              className="flex max-h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-[2rem] border border-blue-200 bg-white shadow-2xl dark:border-[#38BDF8]/20 dark:bg-[#0B1F3A]"
            >
              <div className="flex items-center justify-between border-b border-blue-100 px-5 py-4 dark:border-[#38BDF8]/15">
                <div className="flex items-center gap-3">
                  <span className="ai-orb relative inline-flex h-9 w-9 items-center justify-center rounded-full text-white">
                    <span className="ai-orb-shine" aria-hidden="true" />
                    <Sparkles className="relative z-10 h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-black text-slate-900 dark:text-white">
                      Ask about {SARANYA_PROFILE.fullName}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8]">
                      Instant Portfolio Assistant
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="rounded-full p-2 text-slate-500 hover:bg-blue-50 dark:text-[#93C5FD] dark:hover:bg-white/10"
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
                        ? "ml-auto bg-[#2563EB] font-medium text-white shadow-md shadow-blue-500/20"
                        : "bg-blue-50 text-slate-800 dark:bg-[#071426]/80 dark:text-slate-100"
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              <div className="border-t border-blue-100 p-4 dark:border-[#38BDF8]/15">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {ASSISTANT_QUICK_PROMPTS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => ask(p.query)}
                      className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-700 transition hover:border-[#38BDF8]/60 hover:text-[#2563EB] dark:border-[#38BDF8]/20 dark:bg-[#071426]/70 dark:text-[#93C5FD] dark:hover:text-[#38BDF8]"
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
                  className="flex items-center gap-2 rounded-2xl border border-blue-200 bg-blue-50/60 p-1.5 dark:border-[#38BDF8]/20 dark:bg-[#071426]/80"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Java, skills, projects..."
                    className="w-full bg-transparent px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-[#93C5FD]/50"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white transition hover:bg-[#3B82F6]"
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

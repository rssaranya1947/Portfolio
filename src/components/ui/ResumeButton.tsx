"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, X } from "lucide-react";
import { SARANYA_PROFILE } from "@/data/portfolio";

export function ResumeButton({
  className,
  label = "Download Resume",
}: {
  className?: string;
  label?: string;
}) {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [showMissingNotice, setShowMissingNotice] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(SARANYA_PROFILE.resumePath, { method: "HEAD" })
      .then((res) => {
        if (active) setAvailable(res.ok);
      })
      .catch(() => {
        if (active) setAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (available) {
    return (
      <a
        href={SARANYA_PROFILE.resumePath}
        download="Saranya-RS-Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <FileText className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowMissingNotice(true)}
        className={className}
      >
        <FileText className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </button>

      <AnimatePresence>
        {showMissingNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMissingNotice(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#071426]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Resume Upload Instructions"
              className="w-full max-w-md rounded-[2rem] border border-[#38BDF8]/25 bg-[#0B1F3A] p-6 text-left text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#38BDF8]">
                    Resume PDF
                  </p>
                  <h3 className="mt-2 text-xl font-black">Resume File Not Uploaded Yet</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMissingNotice(false)}
                  className="rounded-full bg-white/10 p-2 text-gray-300 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-gray-300">
                To enable direct PDF download without creating a placeholder file, upload your actual
                resume PDF to:
              </p>
              <div className="mt-4 rounded-xl border border-[#38BDF8]/20 bg-[#071426] p-3 font-mono text-xs text-[#93C5FD]">
                public{SARANYA_PROFILE.resumePath}
              </div>
              <p className="mt-3 text-xs text-gray-400">
                Or update <span className="font-mono text-white">RESUME_PDF_PATH</span> in{" "}
                <span className="font-mono text-white">src/data/portfolio.ts</span> whenever you
                upload a new version.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

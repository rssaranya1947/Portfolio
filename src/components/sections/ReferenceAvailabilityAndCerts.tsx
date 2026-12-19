"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import {
  CERTIFICATES_LIST,
  SARANYA_PROFILE,
  type CertificateItem,
} from "@/data/portfolio";

const MONTHS = [
  { name: "December 2026", days: 31, startOffset: 2, openDays: [3, 5, 8, 10, 14, 17, 21, 22, 24, 28, 29] },
  { name: "January 2027", days: 31, startOffset: 5, openDays: [4, 6, 8, 11, 13, 15, 19, 21, 25, 27, 29] },
  { name: "February 2027", days: 28, startOffset: 1, openDays: [2, 4, 9, 11, 16, 18, 23, 25] },
];

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export function ReferenceAvailabilityAndCerts() {
  const [monthIdx, setMonthIdx] = useState(0);
  const [bookingDay, setBookingDay] = useState<number | null>(null);
  const [bookingSent, setBookingSent] = useState(false);
  const [visitorEmail, setVisitorEmail] = useState("");
  const [visitorNote, setVisitorNote] = useState("");
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const month = MONTHS[monthIdx];
  const cells = Array.from({ length: month.startOffset + month.days }, (_, i) =>
    i < month.startOffset ? null : i - month.startOffset + 1
  );

  const openBooking = (day: number) => {
    setBookingDay(day);
    setBookingSent(false);
  };

  return (
    <>
      {/* SECTION 6: AVAILABILITY CALENDAR */}
      <section id="availability" className="py-9 sm:py-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-black/10 bg-white/80 p-4 text-neutral-900 backdrop-blur-xl dark:border-white/5 dark:bg-[#161616]/60 dark:text-white sm:rounded-[2.5rem] sm:p-10">
          <div className="mb-8">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-500 dark:text-gray-400">
              SCHEDULE
            </p>
            <h2 className="mt-4 text-4xl font-black">Availability</h2>
          </div>

          <div>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black">Any questions about a project or role?</h3>
                <p className="text-sm text-neutral-500 dark:text-gray-400">
                  Feel free to reach out — pick an open day for an intro call or internship chat.
                </p>
              </div>
              <div className="hidden items-center gap-2 text-[11px] font-bold uppercase tracking-wider sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="text-neutral-500 dark:text-gray-400">Open for meetings</span>
              </div>
            </div>

            <div className="relative rounded-[1.75rem] border border-black/10 bg-neutral-50/90 p-6 dark:border-white/10 dark:bg-black/20 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-baseline gap-3">
                  <h4 className="text-lg font-black">{month.name}</h4>
                  <span className="text-xs font-bold text-neutral-500 dark:text-gray-400">
                    30 min call
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous month"
                    onClick={() =>
                      setMonthIdx((prev) => (prev - 1 + MONTHS.length) % MONTHS.length)
                    }
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-neutral-600 hover:bg-black/5 dark:border-white/10 dark:text-gray-300 dark:hover:bg-white/5 sm:h-8 sm:w-8"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next month"
                    onClick={() => setMonthIdx((prev) => (prev + 1) % MONTHS.length)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-neutral-600 hover:bg-black/5 dark:border-white/10 dark:text-gray-300 dark:hover:bg-white/5 sm:h-8 sm:w-8"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mb-2 grid grid-cols-7 gap-1.5">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day}
                    className="text-center text-[10px] font-black uppercase tracking-wider text-neutral-500 dark:text-gray-400"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {cells.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} className="py-1" />;
                  }
                  const isOpen = month.openDays.includes(day);
                  return (
                    <div key={day} className="flex items-center justify-center py-1">
                      <button
                        type="button"
                        disabled={!isOpen}
                        onClick={() => isOpen && openBooking(day)}
                        title={isOpen ? "Open for meetings" : undefined}
                        className={
                          isOpen
                            ? "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-white shadow-[0_0_16px_rgba(16,185,129,0.35)] transition-all hover:bg-emerald-600 sm:h-11 sm:w-11"
                            : "flex h-9 w-9 cursor-default items-center justify-center rounded-full text-sm font-bold text-neutral-400 dark:text-gray-500 sm:h-11 sm:w-11"
                        }
                      >
                        {day}
                      </button>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => openBooking(month.openDays[0])}
                aria-label="Request the next open slot"
                title={`Request ${month.name} Day ${month.openDays[0]}`}
                className="absolute -bottom-5 -right-5 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition-transform hover:scale-105 hover:bg-emerald-600"
              >
                <ArrowUpRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CERTIFICATES */}
      <section id="certificates" className="py-9 sm:py-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-black/10 bg-white/80 p-4 text-neutral-900 backdrop-blur-xl dark:border-white/5 dark:bg-[#161616]/60 dark:text-white sm:rounded-[2.5rem] sm:p-10">
          <div className="mb-7 text-center sm:mb-12">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-500 dark:text-gray-400">
              RECOGNITION &amp; CREDENTIALS
            </p>
            <h2 className="mt-3 text-[2.6rem] font-black leading-[0.95] sm:mt-4 sm:text-4xl md:text-5xl">
              Achievements &amp; Certificates
            </h2>
          </div>

          <p className="mx-auto mb-10 max-w-3xl text-center text-neutral-600 dark:text-gray-300">
            Verified innovation achievements and training completed by {SARANYA_PROFILE.fullName},
            with editable slots to attach certificate files in{" "}
            <span className="font-semibold text-neutral-900 dark:text-white">
              /public/certificates
            </span>
            .
          </p>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {CERTIFICATES_LIST.map((cert) => (
              <div
                key={cert.id}
                className="overflow-hidden rounded-2xl border border-black/10 bg-neutral-50/90 text-neutral-900 shadow-[0_20px_60px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/60 dark:text-white dark:shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:rounded-[2rem]"
              >
                <div className="flex h-28 w-full flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-[#06070d] to-neutral-800 p-3 text-center sm:h-64 sm:p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 sm:h-16 sm:w-16">
                    <Award className="h-6 w-6 sm:h-8 sm:w-8" />
                  </div>
                  <span className="mt-3 hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[9px] font-black uppercase tracking-widest text-gray-300 sm:inline-block">
                    {cert.status}
                  </span>
                </div>

                <div className="p-3 sm:p-5">
                  <p className="text-xs font-semibold leading-snug sm:text-sm">{cert.title}</p>
                  <p className="mt-2 hidden text-xs text-neutral-500 dark:text-gray-400 sm:block">
                    {cert.issuer}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.15em] text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300 sm:mt-4 sm:gap-2 sm:text-xs sm:tracking-[0.2em]"
                  >
                    <span>View</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <AnimatePresence>
        {bookingDay !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBookingDay(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Request Call Slot"
              className="w-full max-w-md rounded-[2rem] border border-white/15 bg-[#111111] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">
                    Schedule Request
                  </p>
                  <h3 className="mt-1 text-xl font-black">
                    {month.name} · Day {bookingDay}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingDay(null)}
                  className="rounded-full bg-white/10 p-2 text-gray-300 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {bookingSent ? (
                <div className="mt-6 space-y-4 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <p className="text-sm text-gray-200">
                    Request prepared for {SARANYA_PROFILE.fullName} ({month.name} {bookingDay}).
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingDay(null)}
                    className="rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-black uppercase text-black"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBookingSent(true);
                  }}
                  className="mt-5 space-y-4"
                >
                  <input
                    type="email"
                    required
                    value={visitorEmail}
                    onChange={(e) => setVisitorEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-xs text-white placeholder:text-gray-500 focus:border-emerald-400 focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    required
                    value={visitorNote}
                    onChange={(e) => setVisitorNote(e.target.value)}
                    placeholder="Topic (e.g., Java Internship Interview, Project Collaboration)..."
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-xs text-white placeholder:text-gray-500 focus:border-emerald-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-emerald-500 py-3 text-xs font-black uppercase tracking-wider text-black transition hover:bg-emerald-400"
                  >
                    Request 30 Min Call
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Certificate Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label={activeCert.title}
              className="w-full max-w-md rounded-[2rem] border border-white/15 bg-[#111111] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-400">
                    {activeCert.status}
                  </span>
                  <h3 className="mt-3 text-xl font-black">{activeCert.title}</h3>
                  <p className="mt-1 text-xs text-gray-400">
                    {activeCert.issuer} · {activeCert.detail}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="rounded-full bg-white/10 p-2 text-gray-300 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-300">
                {activeCert.description}
              </p>
              <div className="mt-5 rounded-xl border border-white/10 bg-black/40 p-3 font-mono text-[11px] text-gray-400">
                File path: {activeCert.credentialPlaceholder}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

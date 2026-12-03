"use client";

import { useEffect, useState } from "react";

type GetInvolvedModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const INTEREST_OPTIONS = [
  "Join Pilot Field Trials",
  "Hardware / R&D Collaboration",
  "Accessibility Community Partner",
  "General Updates",
];

export default function GetInvolvedModal({
  isOpen,
  onClose,
}: GetInvolvedModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setNotes("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="get-involved-title"
      onClick={resetAndClose}
    >
      <div
        className="animate-modal relative w-full max-w-[600px] overflow-hidden rounded-[24px] border border-white/20 bg-[#111111] p-10 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close Get Involved dialog"
          className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-lg text-white/80 transition hover:border-[#fffab7] hover:bg-[#fffab7] hover:text-[#111111] cursor-pointer"
        >
          ✕
        </button>

        <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-[#fffab7]">
          [ GET INVOLVED ]
        </p>

        {submitted ? (
          <div className="mt-6 space-y-5">
            <h2
              id="get-involved-title"
              className="font-display text-[42px] font-medium leading-[1.1] text-white"
            >
              Thank you, {name.split(" ")[0]}.
            </h2>
            <p className="text-[18px] leading-relaxed text-white/80">
              We have noted your interest in{" "}
              <span className="font-semibold text-[#fffab7]">{interest}</span>.
              Our team will reach out at{" "}
              <span className="underline underline-offset-4">{email}</span>.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-[10px] bg-[#fffab7] px-7 py-3.5 text-[16px] font-bold text-[#111111] transition hover:bg-white cursor-pointer"
              >
                Back to BLINC
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2
              id="get-involved-title"
              className="mt-3 font-display text-[40px] font-medium leading-[1.1] text-white"
            >
              Shape assistive tech with us
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-white/75">
              Help us refine BLINC through field testing, engineering feedback,
              or community outreach across India.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div>
                <label
                  htmlFor="blinc-name"
                  className="mb-1.5 block text-[13px] font-medium tracking-wide text-white/70"
                >
                  Full Name
                </label>
                <input
                  id="blinc-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-[10px] border border-white/20 bg-black/60 px-4 py-3 text-[16px] text-white placeholder:text-white/35 focus:border-[#3d5afe] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="blinc-email"
                  className="mb-1.5 block text-[13px] font-medium tracking-wide text-white/70"
                >
                  Email Address
                </label>
                <input
                  id="blinc-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-[10px] border border-white/20 bg-black/60 px-4 py-3 text-[16px] text-white placeholder:text-white/35 focus:border-[#3d5afe] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="blinc-interest"
                  className="mb-1.5 block text-[13px] font-medium tracking-wide text-white/70"
                >
                  How would you like to collaborate?
                </label>
                <select
                  id="blinc-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full rounded-[10px] border border-white/20 bg-black/80 px-4 py-3 text-[16px] text-white focus:border-[#3d5afe] focus:outline-none"
                >
                  {INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#111111]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="blinc-notes"
                  className="mb-1.5 block text-[13px] font-medium tracking-wide text-white/70"
                >
                  Message (optional)
                </label>
                <textarea
                  id="blinc-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your interest or feedback..."
                  className="w-full resize-none rounded-[10px] border border-white/20 bg-black/60 px-4 py-3 text-[16px] text-white placeholder:text-white/35 focus:border-[#3d5afe] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-4 pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-[10px] px-5 py-3 text-[15px] font-medium text-white/70 transition hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-[10px] border border-[#fffab7] bg-black px-7 py-3 text-[16px] font-bold text-white transition duration-200 ease-out hover:bg-[#fffab7] hover:text-[#111111] cursor-pointer"
                >
                  GET INVOLVED →
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import GetInvolvedModal from "./GetInvolvedModal";

type TechTopic = {
  title: string;
  summary: string;
  detail: string;
};

const TECH_TOPICS: TechTopic[] = [
  {
    title: "Obstacle Detection",
    summary: "Above-waist & peripheral awareness",
    detail:
      "Detects overhanging branches, poles, steps, and side obstacles beyond a traditional cane’s ground sweep before you reach them.",
  },
  {
    title: "Sensory System",
    summary: "Head-worn multi-angle sensing",
    detail:
      "Lightweight head-mounted sensors continuously scan the path ahead and beside you to track proximity in real time.",
  },
  {
    title: "Haptic Feedback",
    summary: "Quiet, intuitive vibration patterns",
    detail:
      "Delivers distinct, non-intrusive vibration cues without blocking natural hearing so you stay aware of ambient sound.",
  },
  {
    title: "Intelligent Processing",
    summary: "Low-latency edge filtering",
    detail:
      "On-device firmware filters noise in crowded, dynamic streets to alert only on meaningful obstacles along your heading.",
  },
];

export default function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeTopic, setActiveTopic] = useState<TechTopic | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setMegaOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <>
      <header
        ref={wrapperRef}
        className="sticky top-0 z-40 w-full bg-[#f2efe8]"
      >
        <div className="mx-auto flex h-[102px] w-full max-w-[1422px] items-center justify-between px-[38px]">
          {/* Left: BLINC Logo */}
          <Link
            href="/"
            aria-label="BLINC Home"
            className="relative block h-[61px] w-[156px] shrink-0 overflow-hidden transition-opacity hover:opacity-85"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/blinc-logo-dark.webp"
              alt="BLINC logo"
              className="absolute left-0 top-[-0.07%] h-[100.13%] w-full max-w-none object-contain"
            />
          </Link>

          {/* Center Navigation Links matching Home-Desktop */}
          <nav
            aria-label="Primary"
            className="flex items-center gap-[96px] text-[20px] font-extrabold leading-normal text-black"
          >
            <Link
              href="/about"
              onClick={() => setMegaOpen(false)}
              className="whitespace-nowrap transition-colors duration-150 hover:text-[#3d5afe]"
            >
              [ ABOUT ]
            </Link>

            <button
              type="button"
              aria-expanded={megaOpen}
              onClick={() => {
                setMegaOpen((prev) => !prev);
                if (megaOpen) setActiveTopic(null);
              }}
              className={`whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                megaOpen ? "text-[#3d5afe]" : "hover:text-[#3d5afe]"
              }`}
            >
              [ DEVICE ]
            </button>

            <Link
              href="/#why-blinc"
              onClick={() => setMegaOpen(false)}
              className="whitespace-nowrap transition-colors duration-150 hover:text-[#3d5afe]"
            >
              [ VISION ]
            </Link>
          </nav>

          {/* Right CTA Button (with Button-get-involved hover accent) */}
          <div className="flex w-[224px] justify-end">
            <button
              type="button"
              onClick={() => {
                setMegaOpen(false);
                setModalOpen(true);
              }}
              className="flex h-[59px] w-[191px] items-center justify-center rounded-[10px] border border-black bg-black text-[20px] font-bold tracking-normal text-white transition-all duration-200 ease-out hover:border-[#111111] hover:bg-[#fffab7] hover:text-[#111111] cursor-pointer"
            >
              GET INVOLVED
            </button>
          </div>
        </div>

        {/* Full-bleed crisp 1px bottom line from Figma Navbar line (555:5) */}
        <div className="w-full border-b border-black" />

        {/* MegaMenu-Technology (156:38) integrated cleanly under [ DEVICE ] */}
        {megaOpen && (
          <div className="absolute left-0 right-0 top-full z-40 px-4 pt-0">
            <div className="animate-megamenu relative mx-auto flex min-h-[344px] w-full max-w-[1422px] items-center justify-between overflow-hidden rounded-b-[20px] border border-white/30 bg-black px-[92px] py-[44px] text-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              {/* Left Column */}
              <div className="w-[549px] pr-8">
                <p className="text-[16px] font-normal uppercase tracking-[3.2px] text-white/85">
                  TECHNOLOGY
                </p>
                {activeTopic ? (
                  <div className="mt-4">
                    <h3 className="text-[44px] font-normal leading-[1.12] text-white">
                      {activeTopic.title}
                    </h3>
                    <p className="mt-3 text-[15px] font-medium uppercase tracking-[1.6px] text-[#fffab7]">
                      {activeTopic.summary}
                    </p>
                    <p className="mt-3 max-w-[490px] text-[19px] font-normal leading-[1.5] text-white/80">
                      {activeTopic.detail}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTopic(null)}
                      className="mt-5 text-[14px] tracking-[1px] text-white/60 underline underline-offset-4 transition hover:text-white cursor-pointer"
                    >
                      ← Overview
                    </button>
                  </div>
                ) : (
                  <p className="mt-2 text-[64px] font-normal leading-[1.14] text-white">
                    The technology behind BLINC
                  </p>
                )}
              </div>

              {/* Vertical Separator Line from Figma (147:19) */}
              <div
                aria-hidden="true"
                className="h-[219px] w-px shrink-0 bg-white/25"
              />

              {/* Right Column: 4 Interactive Tech Pillars */}
              <div className="w-[468px]">
                {TECH_TOPICS.map((topic, idx) => {
                  const isSelected = activeTopic?.title === topic.title;
                  return (
                    <button
                      key={topic.title}
                      type="button"
                      onClick={() => setActiveTopic(topic)}
                      className={`group flex w-full items-center justify-between py-[16px] text-left text-[24px] font-normal tracking-[0.48px] transition-colors cursor-pointer ${
                        idx < TECH_TOPICS.length - 1
                          ? "border-b border-white/25"
                          : ""
                      } ${
                        isSelected
                          ? "text-[#fffab7]"
                          : "text-white hover:text-[#fffab7]"
                      }`}
                    >
                      <span>{topic.title}</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-1.5">
                        →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>

      <GetInvolvedModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import GetInvolvedModal from "./GetInvolvedModal";

type FooterProps = {
  variant?: "cream" | "dark";
};

export default function Footer({ variant = "cream" }: FooterProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const isDark = variant === "dark";

  return (
    <>
      <footer
        className={`w-full ${
          isDark
            ? "bg-[#111111] text-white border-t border-white/15"
            : "bg-[#f2efe8] text-black border-t border-black/15"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1422px] items-center justify-between px-[60px] py-[40px]">
          <div className="flex items-center gap-6">
            <Link href="/" className="block h-[42px] w-[108px] shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  isDark
                    ? "/images/blinc-logo-white.webp"
                    : "/images/blinc-logo-dark.webp"
                }
                alt="BLINC"
                className="h-full w-full object-contain"
              />
            </Link>
            <p
              className={`text-[14px] ${
                isDark ? "text-white/60" : "text-black/65"
              }`}
            >
              Head-worn assistive technology designed in India.
            </p>
          </div>

          <div className="flex items-center gap-10 text-[15px] font-medium">
            <Link
              href="/"
              className="transition-colors hover:text-[#3d5afe]"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-[#3d5afe]"
            >
              About Us
            </Link>
            <Link
              href="/about#our-journey"
              className="transition-colors hover:text-[#3d5afe]"
            >
              Our Journey
            </Link>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`rounded-[8px] px-4 py-2 text-[14px] font-bold transition duration-200 cursor-pointer ${
                isDark
                  ? "border border-[#fffab7] bg-black text-white hover:bg-[#fffab7] hover:text-[#111111]"
                  : "border border-black bg-black text-white hover:border-[#111111] hover:bg-[#fffab7] hover:text-[#111111]"
              }`}
            >
              GET INVOLVED
            </button>
          </div>
        </div>
      </footer>

      <GetInvolvedModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

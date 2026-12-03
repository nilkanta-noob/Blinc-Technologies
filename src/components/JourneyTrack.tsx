"use client";

import { useRef, useState } from "react";

type Milestone = {
  step: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
  left: number;
  top: number;
  width: number;
  height: number;
  imgClass: string;
  zIndex: number;
};

const MILESTONES: Milestone[] = [
  {
    step: "01",
    label: "1st Prototype Headwear",
    caption: "Initial head-mounted sensor rig & wiring architecture",
    image: "/images/journey-first-prototype.webp",
    alt: "First BLINC prototype headwear unit on workbench",
    left: 60,
    top: 290,
    width: 338,
    height: 269,
    imgClass:
      "absolute left-0 top-[-0.07%] h-[125.85%] w-full max-w-none object-cover object-bottom",
    zIndex: 10,
  },
  {
    step: "02",
    label: "Hardware Design",
    caption: "Breadboard integration & sensor-haptic circuit assembly",
    image: "/images/journey-hardware-design.webp",
    alt: "Hardware assembly and sensor testing",
    left: 398,
    top: 315,
    width: 345,
    height: 244,
    imgClass: "size-full object-cover",
    zIndex: 11,
  },
  {
    step: "03",
    label: "Iteration & Correction",
    caption: "Soldering, calibration, and mechanical refinements",
    image: "/images/journey-correction.webp",
    alt: "Hardware calibration and soldering refinements",
    left: 676,
    top: 340,
    width: 345,
    height: 194,
    imgClass:
      "absolute left-0 top-[-9.56%] h-[133.3%] w-full max-w-none",
    zIndex: 12,
  },
  {
    step: "04",
    label: "Field Testing",
    caption: "Real-world testing outside the lab environment",
    image: "/images/journey-field-testing.webp",
    alt: "BLINC team during field testing outdoors",
    left: 1049,
    top: 369,
    width: 376,
    height: 282,
    imgClass:
      "absolute left-[-0.05%] top-0 h-full w-[100.1%] max-w-none",
    zIndex: 13,
  },
  {
    step: "05",
    label: "CAD Design",
    caption: "Ergonomic modular housing engineered in CAD",
    image: "/images/journey-cad-design.webp",
    alt: "3D CAD model of the BLINC wearable frame",
    left: 1425,
    top: 118,
    width: 403,
    height: 273,
    imgClass: "size-full object-cover",
    zIndex: 14,
  },
];

export default function JourneyTrack() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  const scrollToMilestone = (index: number) => {
    setActiveIndex(index);
    const el = scrollRef.current;
    if (!el) return;
    const item = MILESTONES[index];
    const targetX = Math.max(0, item.left - 120);
    el.scrollTo({ left: targetX, behavior: "smooth" });
  };

  const scrollByAmount = (delta: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsDragging(true);
    dragStart.current = { x: e.pageX - el.offsetLeft, scrollLeft: el.scrollLeft };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const el = scrollRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    el.scrollLeft = dragStart.current.scrollLeft - (x - dragStart.current.x);
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <section
      id="our-journey"
      className="mx-auto mt-[80px] w-full max-w-[1422px] scroll-mt-[40px] overflow-hidden rounded-[30px] border-2 border-[#f2efe8] bg-[#f2efe8] pb-[64px] pt-[36px] text-black"
    >
      {/* Heading matching Figma node 437:12 */}
      <h2 className="text-center font-display text-[64px] font-medium leading-normal tracking-[1.28px] text-black">
        Our Journey
      </h2>

      {/* Interactive Milestone Selector + Track Navigation */}
      <div className="mt-[26px] flex items-center justify-between px-[60px]">
        <div className="flex flex-wrap items-center gap-2.5">
          {MILESTONES.map((m, i) => {
            const active = activeIndex === i;
            return (
              <button
                key={m.step}
                type="button"
                onClick={() => scrollToMilestone(i)}
                className={`rounded-full border px-4 py-1.5 text-[14px] font-medium transition-all cursor-pointer ${
                  active
                    ? "border-black bg-black text-[#fffab7]"
                    : "border-black/20 bg-white/55 text-black/80 hover:border-black hover:bg-white"
                }`}
              >
                <span className="mr-1.5 opacity-60">{m.step}</span>
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="mr-2 text-[13px] font-medium uppercase tracking-[0.14em] text-black/50">
            Drag or scroll track
          </span>
          <button
            type="button"
            aria-label="Scroll journey left"
            onClick={() => scrollByAmount(-380)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/25 bg-white/70 text-[18px] text-black transition hover:border-black hover:bg-black hover:text-white cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Scroll journey right"
            onClick={() => scrollByAmount(380)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/25 bg-white/70 text-[18px] text-black transition hover:border-black hover:bg-black hover:text-white cursor-pointer"
          >
            →
          </button>
        </div>
      </div>

      {/* Horizontal Staggered Journey Track integrated from Figma 423:12 */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`journey-scrollbar mt-[18px] w-full overflow-x-auto pb-[22px] select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div className="relative h-[710px] w-[1920px]">
          {/* Subtle connecting timeline SVG matching staggered elevation path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1920 710"
            fill="none"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <path
              d="M 80 420 C 260 420, 340 435, 560 435 C 740 435, 760 438, 850 438 C 1020 438, 1080 510, 1235 510 C 1390 510, 1380 255, 1625 255"
              stroke="rgba(17,17,17,0.22)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </svg>

          {MILESTONES.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={item.step}
                onClick={() => setActiveIndex(idx)}
                style={{
                  left: `${item.left}px`,
                  top: `${item.top}px`,
                  width: `${item.width}px`,
                  zIndex: isActive ? 30 : item.zIndex,
                }}
                className="group absolute transition-transform duration-300 hover:z-30 hover:-translate-y-1.5"
              >
                {/* Milestone Header Pill */}
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-semibold tracking-wide transition-colors ${
                      isActive
                        ? "bg-[#3d5afe] text-white"
                        : "bg-black/85 text-white group-hover:bg-[#3d5afe]"
                    }`}
                  >
                    <span>{item.step}</span>
                    <span>•</span>
                    <span>{item.label}</span>
                  </span>
                </div>

                {/* Image Container matching exact Figma proportions & crop */}
                <div
                  style={{
                    width: `${item.width}px`,
                    height: `${item.height}px`,
                  }}
                  className={`relative overflow-hidden rounded-[12px] bg-[#1a1a1a] shadow-[0_14px_34px_rgba(0,0,0,0.14)] ring-1 transition-all duration-300 ${
                    isActive
                      ? "ring-2 ring-[#3d5afe]"
                      : "ring-black/15 group-hover:ring-black/45"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.alt}
                    draggable={false}
                    className={`${item.imgClass} transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                </div>

                {/* Caption below frame */}
                <p className="mt-2.5 px-1 text-[14px] font-normal leading-snug text-black/75">
                  {item.caption}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

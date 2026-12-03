import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f2efe8] text-black">
      <Navbar />

      <main className="mx-auto w-full max-w-[1422px] pb-[64px]">
        {/* Hero Section (Figma node 621:54) */}
        <section className="relative h-[680px] w-full overflow-hidden pt-[24px]">
          {/* Top-Left Title + Subtitle */}
          <div className="relative z-10 pl-[38px]">
            <h1 className="font-display text-[68px] font-medium leading-[1.08] text-[#3d5afe]">
              Wearable
            </h1>
            <p className="mt-[16px] max-w-[430px] pl-[11px] text-[26px] font-medium leading-[1.28] text-black">
              Designed for visually impaired people. Warns you before you reach
              obstacles.
            </p>
          </div>

          {/* Center Prototype Render (Figma node 621:35) */}
          <div className="pointer-events-none absolute left-[435px] top-[112px] h-[400px] w-[500px] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/prototype-wearable.webp"
              alt="BLINC head-worn obstacle detection prototype"
              loading="eager"
              className="absolute left-[-0.04%] top-[-34.7%] size-[179%] max-w-none object-contain"
            />
          </div>

          {/* Bottom-Right Headline (Figma node 621:48) */}
          <div className="absolute bottom-[32px] right-[56px] z-10 w-[512px] text-right">
            <h2 className="font-display text-[68px] font-medium leading-[1.15] text-black">
              That <span className="text-[#3d5afe]">Senses</span>
              <br />
              What’s Ahead
            </h2>
          </div>
        </section>

        {/* The Why ? Section (Figma node 555:3) */}
        <section
          id="why-blinc"
          className="relative min-h-[811px] w-full scroll-mt-[116px] overflow-hidden rounded-[30px] bg-black px-[65px] pb-[84px] pt-[51px] text-white"
        >
          <h2 className="text-center font-display text-[64px] font-medium leading-normal text-white">
            The Why ?
          </h2>

          <div className="mt-[34px] flex items-start justify-between gap-[56px]">
            {/* Left Copy Column (Figma node 634:12) */}
            <div className="max-w-[649px] pt-[12px]">
              <div className="text-[26px] leading-[1.32] tracking-[0.52px] text-white">
                <p className="font-bold">
                  The cane finds it when you reach it. BLINC tells you before.
                </p>
                <p>Your cane reads the ground by touch.</p>
                <p className="mt-[28px]">
                  A step, a drop or a pothole announces itself only when the tip
                  arrives, and anything above your waist can slip past.
                </p>
                <p className="mt-[28px]">
                  BLINC is a head-worn wearable for people who are visually
                  impaired. It&apos;s designed to give you a quiet heads-up
                  about both, and about what&apos;s beside you, through distinct
                  vibration patterns.
                </p>
              </div>

              <div className="mt-[58px]">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 text-[32px] font-medium tracking-[0.64px] text-white"
                >
                  <span className="underline decoration-solid underline-offset-[6px] transition-colors duration-150 group-hover:text-[#fffab7]">
                    About Us
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#fffab7]"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Field Trial Photos (Figma nodes 575:3 & 575:5) */}
            <div className="flex shrink-0 items-start gap-[49px] pr-[16px] pt-[46px]">
              <div className="group relative h-[240px] w-[180px] overflow-hidden bg-neutral-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/prototype-trial.webp"
                  alt="Early BLINC headwear prototype testing"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="group relative mt-[153px] h-[239px] w-[290px] overflow-hidden bg-neutral-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/field-trial-1.webp"
                  alt="BLINC field trial testing"
                  className="absolute left-[-27.39%] top-[-0.06%] h-[100.12%] w-[144.96%] max-w-none transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="cream" />
    </div>
  );
}

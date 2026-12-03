import Link from "next/link";
import Footer from "@/components/Footer";
import JourneyTrack from "@/components/JourneyTrack";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      {/* Top Bar matching Figma node 634:10 */}
      <header className="mx-auto flex w-full max-w-[1422px] items-center justify-between px-[27px] pt-[32px]">
        <Link
          href="/"
          className="group inline-flex items-center text-[20px] leading-normal text-white transition-colors hover:text-[#fffab7]"
        >
          <span className="font-display transition-transform duration-200 group-hover:-translate-x-1">
            &lt;-&nbsp;
          </span>
          <span className="font-sans">Home</span>
        </Link>

        <nav
          aria-label="About sections"
          className="flex items-center gap-8 text-[14px] font-medium tracking-[0.12em] text-white/55"
        >
          <a
            href="#our-story"
            className="transition-colors hover:text-white"
          >
            [ OUR STORY ]
          </a>
          <a
            href="#why-blinc"
            className="transition-colors hover:text-white"
          >
            [ WHY BLINC ]
          </a>
          <a href="#team" className="transition-colors hover:text-white">
            [ TEAM ]
          </a>
          <a
            href="#our-journey"
            className="transition-colors hover:text-[#fffab7]"
          >
            [ OUR JOURNEY ]
          </a>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[1422px] pb-[84px]">
        {/* Photo Strip (Figma node 326:20: pics-scroll) */}
        <section
          aria-label="BLINC field and hardware gallery"
          className="mx-auto mt-[116px] grid h-[220px] w-full max-w-[1422px] grid-cols-[353fr_353fr_345fr_371fr] overflow-hidden bg-[rgba(226,199,146,0.2)]"
        >
          <div className="relative h-[220px] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-strip-1.webp"
              alt="BLINC hardware presentation"
              className="absolute left-0 top-[-6.86%] h-[106.9%] w-full max-w-none object-cover"
            />
          </div>
          <div className="relative h-[220px] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-strip-2.webp"
              alt="BLINC wearable testing"
              className="absolute left-[-18.27%] top-[-13.18%] h-[113.16%] w-[123.35%] max-w-none object-cover"
            />
          </div>
          <div className="relative h-[220px] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-strip-3.webp"
              alt="BLINC team showcase"
              className="absolute left-[-0.06%] top-[-9.63%] h-[117.65%] w-[100.11%] max-w-none object-cover"
            />
          </div>
          <div className="relative h-[220px] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-strip-4.webp"
              alt="BLINC demonstration with wearable device"
              className="size-full object-cover"
            />
          </div>
        </section>

        {/* Main About Title (Figma node 266:12) */}
        <h1 className="mt-[152px] text-center font-display text-[150px] font-medium leading-[1.08] tracking-[3px] text-white">
          About &nbsp;Us
        </h1>

        {/* Our Story Section (Figma node 292:12) */}
        <section
          id="our-story"
          className="relative flex min-h-[497px] w-full scroll-mt-[40px] justify-between px-[65px] pt-[48px]"
        >
          <div className="max-w-[618px] font-display tracking-[1px] text-white">
            <p className="mb-[18px] leading-[1.15]">
              <span className="text-[60px] font-medium underline decoration-solid underline-offset-[8px]">
                Independence
              </span>
              <span className="text-[50px] font-medium">&nbsp;&nbsp;</span>
              <span className="text-[46px] font-normal">is Everything</span>
            </p>
            <p className="text-[46px] font-normal leading-[1.15]">
              It always has been
            </p>
          </div>

          <p className="mt-[196px] max-w-[593px] text-right text-[28px] font-light leading-[1.35] tracking-[1.4px] text-white">
            Independence shouldn&apos;t come at a price. BLINC is reimagining
            assistive technology for India, making innovative, practical
            solutions accessible and affordable for everyone.
          </p>
        </section>

        {/* Why BLINC Cream Card (Figma node 314:16) */}
        <section
          id="why-blinc"
          className="mt-[90px] min-h-[1042px] w-full scroll-mt-[40px] overflow-hidden rounded-[30px] bg-[#f2efe8] px-[60px] pb-[64px] pt-[55px] text-black"
        >
          <p className="text-[24px] font-normal tracking-[-0.48px] text-black">
            [ Why BLINC ]
          </p>

          {/* Pillar 1 */}
          <div className="mt-[42px] max-w-[702px]">
            <h2 className="text-[48px] font-medium leading-[1.15] tracking-[-0.96px] text-black">
              Beyond ground-level obstacles
            </h2>
            <p className="mt-[22px] max-w-[669px] text-justify text-[30px] font-normal leading-[1.32] tracking-[-0.6px] text-[#111111]">
              Overhanging objects and obstacles outside a cane&apos;s detection
              range can create unexpected challenges.
            </p>
          </div>

          {/* Pillar 2 (Right staggered) */}
          <div className="ml-auto mt-[34px] max-w-[677px]">
            <h2 className="text-[48px] font-medium leading-[1.15] tracking-[-0.96px] text-black">
              An ever-changing environment
            </h2>
            <p className="mt-[38px] max-w-[644px] text-justify text-[30px] font-normal leading-[1.32] tracking-[-0.6px] text-[#111111]">
              Crowded streets, unfamiliar spaces and unpredictable surroundings
              make independent navigation more demanding.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="mt-[56px] max-w-[717px]">
            <h2 className="text-[48px] font-medium leading-[1.15] tracking-[-0.96px] text-black">
              Technology should be accessible
            </h2>
            <p className="mt-[38px] max-w-[690px] text-justify text-[30px] font-normal leading-[1.32] tracking-[-0.6px] text-[#111111]">
              Assistive technology should not be a privilege. Cost and
              accessibility remain important barriers to wider adoption.
            </p>
          </div>
        </section>

        {/* Team Section (Figma node 314:17) */}
        <section
          id="team"
          className="relative mx-auto w-full max-w-[1420px] scroll-mt-[40px] pt-[90px]"
        >
          <h2 className="text-center font-display text-[64px] font-medium leading-[1.14] tracking-[1.28px] text-white">
            Different &nbsp;minds,
            <br />
            one &nbsp;vision
          </h2>

          {/* Group Photo (Figma node 332:16) */}
          <div className="mx-auto mt-[36px] h-[395px] w-[527px] overflow-hidden rounded-[10px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/team-group.webp"
              alt="The BLINC team together"
              className="size-full object-cover"
            />
          </div>

          <p className="mt-[190px] pl-[60px] text-[24px] font-medium tracking-[0.48px] text-white">
            [ Meet The Team ]
          </p>

          {/* Staggered 4-Card Team Grid matching Figma Frame 5 (555:7) */}
          <div className="mx-auto mt-[28px] w-full max-w-[1345px] px-[24px]">
            {/* Top-left staggered pair */}
            <div className="flex items-start gap-[43px]">
              {/* Avigyan Roy (Figma node 332:20) */}
              <article className="group w-[270px] pt-[19px]">
                <div className="relative h-[335px] w-[270px] overflow-hidden rounded-[10px] bg-neutral-900">
                  <div className="absolute inset-0 opacity-20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/team-avigyan-bg.webp"
                      alt=""
                      aria-hidden="true"
                      className="absolute left-[-9.52%] top-0 h-full w-[120.63%] max-w-none"
                    />
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/team-avigyan.webp"
                    alt="Avigyan Roy — Hardware Developer"
                    className="absolute left-[-14.59%] top-[-10.86%] h-[149%] w-[138.85%] max-w-none transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-[15px] flex items-baseline justify-between text-white">
                  <h3 className="text-[22px] font-semibold tracking-[-0.44px]">
                    Avigyan Roy
                  </h3>
                  <span className="text-[24px] font-semibold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fffab7]">
                    ↗︎
                  </span>
                </div>
                <p className="mt-[2px] text-[12px] font-light tracking-[0.24px] text-white/70">
                  Hardware Developer
                </p>
              </article>

              {/* Nilkanata Moni Dinda (Figma node 332:34) */}
              <article className="group w-[283px]">
                <div className="relative h-[335px] w-[283px] overflow-hidden rounded-[10px] bg-neutral-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/team-nil.webp"
                    alt="Nilkanata Moni Dinda — Firmware Engineer"
                    className="absolute left-[-0.08%] top-[-6.47%] h-[119.97%] w-[105.45%] max-w-none transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-[17px] flex items-baseline justify-between text-white">
                  <h3 className="text-[22px] font-semibold tracking-[-0.44px]">
                    Nilkanata Moni Dinda
                  </h3>
                  <span className="text-[24px] font-semibold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fffab7]">
                    ↗︎
                  </span>
                </div>
                <p className="mt-[2px] text-[12px] font-light tracking-[0.24px] text-white/70">
                  Firmware Engineer
                </p>
              </article>
            </div>

            {/* Bottom-right staggered pair */}
            <div className="mt-[48px] flex items-start justify-end gap-[50px] pr-[24px]">
              {/* Datyatreya Ray (Figma node 332:38) */}
              <article className="group w-[303px]">
                <div className="relative h-[335px] w-[303px] overflow-hidden rounded-[10px] bg-neutral-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/team-joy.webp"
                    alt="Datyatreya Ray — R&D Engineer"
                    className="absolute left-[-38.45%] top-[0.11%] h-full w-[165.81%] max-w-none transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-[12px] flex items-baseline justify-between text-white">
                  <h3 className="text-[22px] font-semibold tracking-[-0.44px]">
                    Datyatreya Ray
                  </h3>
                  <span className="text-[24px] font-semibold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fffab7]">
                    ↗︎
                  </span>
                </div>
                <p className="mt-[2px] text-[12px] font-light tracking-[0.24px] text-white/70">
                  R&amp;D Engineer
                </p>
              </article>

              {/* Snigdha Roy (Figma node 332:39) */}
              <article className="group w-[282px] pt-[12px]">
                <div className="relative h-[335px] w-[282px] overflow-hidden rounded-[10px] bg-neutral-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/team-snigdha.webp"
                    alt="Snigdha Roy — Creative Director"
                    className="absolute left-[-58.92%] top-[-12.22%] h-[140.59%] w-[212.4%] max-w-none transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-[15px] flex items-baseline justify-between text-white">
                  <h3 className="text-[22px] font-semibold tracking-[-0.44px]">
                    Snigdha Roy
                  </h3>
                  <span className="text-[24px] font-semibold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fffab7]">
                    ↗︎
                  </span>
                </div>
                <p className="mt-[2px] text-[12px] font-light tracking-[0.24px] text-white/70">
                  Creative Director
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Development Journey (Figma node 432:12 + integrated 423:12) */}
        <JourneyTrack />
      </main>

      <Footer variant="dark" />
    </div>
  );
}

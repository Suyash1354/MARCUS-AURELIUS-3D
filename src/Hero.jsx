import React from 'react'

/*
  Fonts: add to index.html <head>:
  <link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
*/

const GOLD = '#C9A04E'
const BONE = '#ECE8DF'

/*
  Layout
  - Below md (phones): one column. Headline on top, 3D slot in the middle,
    then a 2x2 grid that mirrors the desktop corners.
  - md and up: headline and 3D slot are centered on the screen, and the four
    corner items are pinned 32px from the edges.
*/

const Hero = () => {
  return (
    <section
      className="relative z-10 flex min-h-[100svh] flex-col overflow-hidden bg-black p-5 font-['Inter',sans-serif] sm:p-6 md:min-h-[max(100svh,640px)] md:p-8"
      style={{ color: BONE }}
    >
      {/* ---------- Headline block ---------- */}
      <div className="relative z-0 order-1 pt-1 md:absolute md:left-1/2 md:top-1/2 md:w-max md:-translate-x-1/2 md:-translate-y-1/2 md:pt-0">
        {/* Label sits above "Marcus", starting at its left edge */}
        <a
          href="#legacy"
          className="mb-2 block text-[11px] font-bold uppercase tracking-wide transition hover:text-[#C9A04E] md:absolute md:bottom-full md:left-0 md:mb-3 md:text-sm"
        >
          The Stoic Emperor
        </a>

        <h1
          className="flex select-none flex-col font-['Anton',sans-serif] font-normal uppercase leading-[0.88] tracking-[0.005em]
          text-[clamp(60px,22vw,140px)]
          md:flex-row md:justify-center md:gap-[22vw] md:whitespace-nowrap md:text-[clamp(56px,9.2vw,200px)]"
        >
          <span>Marcus</span>
          <span>Aurelius</span>
        </h1>
      </div>

      {/* ---------- Center: empty slot reserved for the 3D model ---------- */}
      <div
        className="relative z-10 order-2 my-4 min-h-[340px] w-full flex-1 sm:min-h-[400px]
        md:absolute md:left-1/2 md:top-1/2 md:my-0 md:h-[520px] md:min-h-0 md:max-w-[560px] md:flex-none md:-translate-x-1/2 md:-translate-y-1/2"
      />

      {/* ---------- Corner items: 2x2 grid on phones, pinned corners on md+ ---------- */}
      <div className="order-3 grid grid-cols-2 gap-x-4 gap-y-8 md:contents">
        {/* Top left: 121 */}
        <div className="relative z-10 md:absolute md:left-8 md:top-8 md:w-40 lg:w-44">
          <p className="font-['Anton',sans-serif] text-5xl leading-none sm:text-6xl lg:text-7xl">121</p>
          <p className="mt-2 max-w-[200px] text-xs font-semibold leading-snug text-[#a8a8a8]">
            Born in Rome, into the family that would raise him to power.
          </p>
        </div>

        {/* Top right: quote */}
        <p className="relative z-10 max-w-[240px] justify-self-end text-right text-sm font-semibold leading-snug md:absolute md:right-8 md:top-8 md:text-[15px]">
          “What stands in the way becomes the way.”
          <span className="mt-1 block font-bold" style={{ color: GOLD }}>
            — Marcus Aurelius
          </span>
        </p>

        {/* Bottom left: quote */}
        <p className="relative z-10 max-w-[240px] self-end text-sm font-semibold leading-snug md:absolute md:bottom-8 md:left-8 md:text-[15px]">
          “Our life is what our thoughts make it.”
          <span className="mt-1 block font-bold" style={{ color: GOLD }}>
            — Marcus Aurelius
          </span>
        </p>

        {/* Bottom right: 12 */}
        <div className="relative z-10 justify-self-end text-right md:absolute md:bottom-8 md:right-8 md:w-40 lg:w-44">
          <p className="font-['Anton',sans-serif] text-5xl leading-none sm:text-6xl lg:text-7xl">12</p>
          <p className="ml-auto mt-2 max-w-[200px] text-xs font-semibold leading-snug text-[#a8a8a8]">
            Books of the Meditations, written as notes to himself.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
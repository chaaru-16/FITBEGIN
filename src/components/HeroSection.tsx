"use client";

import React from "react";

interface HeroSectionProps {
  onJoinClick?: () => void;
}

export default function HeroSection({}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[linear-gradient(120deg,#fdf2ea_0%,#f7f2fb_45%,#e8f0fc_90%,#ffffff_100%)] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Faint Outlined Background Watermark Text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden whitespace-nowrap text-[110px] sm:text-[150px] lg:text-[185px] font-black tracking-wider uppercase leading-none opacity-45"
        style={{
          color: "transparent",
          WebkitTextStroke: "1.5px rgba(96, 125, 210, 0.22)",
        }}
      >
        FITNESS &nbsp; HEALTH
      </div>

      {/* Soft decorative ambient blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#f9dcc8]/50 blur-3xl" />
      <div className="pointer-events-none absolute top-10 right-0 h-96 w-96 rounded-full bg-[#d8e7fc]/60 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-6 text-left">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#3b5998]" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#3b5998] uppercase">
                UNLEASH YOUR POTENTIAL
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-[#5b4d96] sm:text-5xl lg:text-[54px]">
              <span className="block">Once you start</span>
              <span
                className="my-1 block text-[42px] font-extrabold tracking-wide uppercase sm:text-[52px] lg:text-[60px]"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1.8px #5b4d96",
                }}
              >
                EXERCISING
              </span>
              <span className="block">Never Stop</span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#4f5464] sm:text-[15px]">
              As soon as you start using our advanced training methodologies,
              you will see how effective and transformative they are. Start your
              journey to a healthier you today.
            </p>

            {/* Stats Row */}
            <div className="mt-9 flex items-center gap-8 sm:gap-10">
              <div>
                <p className="text-2xl font-extrabold text-[#1f2229] sm:text-3xl">
                  500+
                </p>
                <p className="mt-1 text-[11px] font-semibold tracking-wider text-[#5c6070] uppercase">
                  MEMBERS
                </p>
              </div>

              <div className="h-11 w-px bg-[#c4c1e4]" />

              <div>
                <p className="text-2xl font-extrabold text-[#1f2229] sm:text-3xl">
                  50+
                </p>
                <p className="mt-1 text-[11px] font-semibold tracking-wider text-[#5c6070] uppercase">
                  TRAINERS
                </p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-6 lg:pt-0">
            {/* Dashed circular decorative ring */}
            <div className="pointer-events-none absolute -top-3 right-6 sm:right-14 h-64 w-64 sm:h-72 sm:w-72 rounded-full border-2 border-dashed border-[#8d94b8]/45" />

            {/* Soft geometric top backdrop behind shield */}
            <div className="pointer-events-none absolute top-4 h-36 w-56 rounded-t-3xl bg-[#d5e4fa]/75" />

            {/* Purple Shield Container */}
            <div className="relative flex w-full max-w-[350px] sm:max-w-[390px] items-end justify-center pt-10">
              <div className="relative h-[300px] w-[275px] sm:h-[345px] sm:w-[320px] rounded-t-sm rounded-b-[160px] bg-gradient-to-b from-[#968ad1] via-[#7567b7] to-[#534491] shadow-2xl shadow-[#534491]/25 ring-2 ring-[#b7aee5]/70" />

              {/* Athletic Woman Image */}
              <img
                src="/images/hero-athlete.png"
                alt="Athletic woman jumping mid-air in fitness pose"
                className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 h-[355px] sm:h-[410px] w-auto max-w-none object-contain drop-shadow-[0_18px_24px_rgba(38,29,77,0.28)]"
              />

              {/* Floating Pill Card */}
              <div className="absolute -bottom-3 left-0 sm:left-2 z-10 flex items-center gap-3.5 rounded-2xl bg-white px-5 py-3.5 shadow-xl shadow-slate-900/10 border border-slate-100">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fff5db] text-lg">
                  <span role="img" aria-label="strong arm">
                    💪
                  </span>
                </div>
                <div>
                  <p className="text-sm font-extrabold leading-none text-[#14151a]">
                    100%
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-500">
                    Guaranteed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

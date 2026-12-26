"use client";

import React from "react";
import { ArrowRight, Users, Award } from "lucide-react";

interface PromoBannerSectionProps {
  onJoinClick: () => void;
}

export default function PromoBannerSection({
  onJoinClick,
}: PromoBannerSectionProps) {
  return (
    <section className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b0f1d] via-[#101833] to-[#090d18] px-6 py-10 text-white shadow-2xl sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* Subtle Ambient Glows */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#38bdf8]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-[#6366f1]/20 blur-3xl" />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-slate-300 uppercase">
                JOIN OUR COMMUNITY
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[40px]">
                Build your best body at our{" "}
                <span className="text-[#38bdf8]">fitness club</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300/90">
                Experience high-energy training environments, Olympic-grade
                strength zones, and supportive coaches dedicated to helping you
                break past every plateau.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onJoinClick}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-xs font-semibold tracking-wide text-white transition hover:bg-white hover:text-[#0b0f1d] cursor-pointer"
                >
                  Explore More
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right 2x2 Photo Collage + Floating Badges */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-md border border-white/20 p-2.5 rounded-xl bg-white/[0.02]">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src="/images/promo-1.jpg"
                      alt="Gym equipment floor"
                      className="h-32 sm:h-36 w-full object-cover brightness-90"
                    />
                  </div>
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src="/images/promo-2.jpg"
                      alt="Modern strength training zone"
                      className="h-32 sm:h-36 w-full object-cover brightness-90"
                    />
                  </div>
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src="/images/promo-3.jpg"
                      alt="Athlete dumbbell workout"
                      className="h-32 sm:h-36 w-full object-cover brightness-90"
                    />
                  </div>
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src="/images/promo-4.jpg"
                      alt="Fitness club training session"
                      className="h-32 sm:h-36 w-full object-cover brightness-90"
                    />
                  </div>
                </div>

                {/* Floating Stat Badge 1 (Middle Left) */}
                <div className="absolute top-1/2 -left-4 sm:-left-7 -translate-y-1/2 flex items-center gap-3 rounded-xl border border-white/15 bg-[#151c33]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6366f1]/25 text-[#a5b4fc]">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold leading-none text-white">
                      850+
                    </p>
                    <p className="mt-1 text-[10px] text-slate-300">Members</p>
                  </div>
                </div>

                {/* Floating Stat Badge 2 (Bottom Right) */}
                <div className="absolute -bottom-4 right-2 sm:-right-4 flex items-center gap-3 rounded-xl border border-white/15 bg-[#151c33]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#38bdf8]/20 text-[#38bdf8]">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold leading-none text-white">
                      45+
                    </p>
                    <p className="mt-1 text-[10px] text-slate-300">
                      Expert Trainers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

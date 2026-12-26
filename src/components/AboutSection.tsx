import React from "react";
import { ArrowRight, ThumbsUp, TrendingUp } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-[#e3e1ee] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* Decorative soft circle top-left */}
          <div className="pointer-events-none absolute -top-7 -left-7 h-24 w-24 rounded-full bg-[#e3e1ee]/75" />
          {/* Decorative soft circle bottom-right */}
          <div className="pointer-events-none absolute -bottom-7 right-6 h-28 w-28 rounded-full bg-[#efe4dc]/75" />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-md bg-gradient-to-r from-[#5b4d96] to-[#9fb6d8] px-3.5 py-1 text-[11px] font-semibold tracking-wide text-white">
                About Company
              </span>

              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#1f2229] sm:text-4xl">
                We believe in doing the right thing
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#5c5f6e]">
                Foster a supportive and inclusive environment where our team can
                thrive. We believe in doing the right thing, always.
              </p>

              {/* Two White Feature Cards */}
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#fde068] text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#1f2229]">
                    Growth
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    Our mission&apos;s to drive grow &amp; improve progress.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#89c4a7] text-white">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#1f2229]">
                    Revenue
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    Our mission&apos;s to drive grow &amp; improve progress.
                  </p>
                </div>
              </div>

              {/* Learn More Pill Button */}
              <div className="mt-8">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#5b4d96] px-6 py-2.5 text-xs font-semibold text-[#5b4d96] transition hover:bg-[#5b4d96] hover:text-white"
                >
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Image (overlapping top & bottom edges on desktop) */}
            <div className="lg:col-span-6">
              <div className="relative lg:-mt-24 lg:-mb-6 overflow-hidden rounded-2xl shadow-2xl shadow-[#322959]/20">
                <img
                  src="/images/service-3.jpg"
                  alt="Group fitness athletes training inside FITBEGIN studio"
                  className="h-[380px] w-full object-cover sm:h-[460px] lg:h-[530px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

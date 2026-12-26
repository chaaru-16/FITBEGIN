"use client";

import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { BLOG_TOPICS } from "@/data/fitbeginData";

interface BlogSectionProps {
  onReadBlog?: (title: string) => void;
}

export default function BlogSection({ onReadBlog }: BlogSectionProps) {
  return (
    <section id="blog" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: BLOG + Read All Blogs */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#14151a] uppercase sm:text-4xl">
            BLOG
          </h2>
          <button
            type="button"
            onClick={() => onReadBlog?.("FITBEGIN Fitness & Wellness Journal")}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-[#14151a] transition hover:border-[#52428c] hover:bg-[#52428c] hover:text-white cursor-pointer"
          >
            Read All Blogs
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bento Grid */}
        <div className="mt-8 space-y-6">
          {/* Featured Full-Width Card */}
          <div
            onClick={() => onReadBlog?.("Best Full-Body Home Gym Machines")}
            className="group relative h-[280px] sm:h-[340px] w-full overflow-hidden rounded-3xl bg-[#ebe6dc] cursor-pointer"
          >
            <img
              src="/images/blog-featured.jpg"
              alt="Best Full-Body Home Gym Machines"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

            {/* Bottom-Left White Notched Box */}
            <div className="absolute bottom-0 left-0 max-w-sm rounded-tr-3xl bg-white px-6 pt-5 pb-5 sm:px-8 sm:pt-6 sm:pb-6">
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#6e61b3] uppercase">
                FITNESS &bull; FEATURED GUIDE
              </p>
              <h3 className="mt-1.5 text-base font-extrabold leading-snug text-[#14151a] uppercase sm:text-lg">
                BEST FULL-BODY HOME GYM MACHINES
              </h3>
            </div>
          </div>

          {/* Middle Row: 2 Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Lime Green Card */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#dff2a8] p-7 sm:p-8">
              <div>
                <h3 className="text-xl font-extrabold leading-tight text-[#14151a] uppercase sm:text-2xl">
                  READY, SET, GO! HOW TO START RUNNING TO STAY FIT
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#3d4426] sm:text-[13px]">
                  Discover beginner-friendly pacing tips, breathing drills, and
                  weekly mileage plans designed to build endurance without
                  burnout.
                </p>
              </div>

              <div className="mt-6 divide-y divide-[#c6db8c] border-t border-[#c6db8c]">
                <button
                  type="button"
                  onClick={() =>
                    onReadBlog?.("How to Run to Stay in Shape at Home")
                  }
                  className="flex w-full items-center justify-between py-3 text-left text-[11px] font-bold tracking-wide text-[#14151a] uppercase transition hover:opacity-70 cursor-pointer"
                >
                  <span>HOW TO RUN TO STAY IN SHAPE AT HOME</span>
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onReadBlog?.("Warm-Up Routines Before Your Morning Run")
                  }
                  className="flex w-full items-center justify-between py-3 text-left text-[11px] font-bold tracking-wide text-[#14151a] uppercase transition hover:opacity-70 cursor-pointer"
                >
                  <span>WARM-UP ROUTINES BEFORE YOUR MORNING RUN</span>
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* Sky Blue Runner Card */}
            <div
              onClick={() => onReadBlog?.("Overcoming Laziness in Sports")}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-[#c5dfee] pt-7 sm:pt-8 cursor-pointer"
            >
              <div className="px-7 sm:px-8">
                <h3 className="text-xl font-extrabold leading-tight text-[#14151a] uppercase sm:text-2xl">
                  OVERCOMING LAZINESS IN SPORTS
                </h3>
              </div>
              <div className="mt-4 h-56 sm:h-64 w-full overflow-hidden">
                <img
                  src="/images/blog-runner.jpg"
                  alt="Overcoming laziness in sports"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Bottom Row: 2 Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Dark Yoga/Pilates Card */}
            <div
              onClick={() =>
                onReadBlog?.("Athletic Training in Yoga and Pilates for Tennis")
              }
              className="group relative h-[270px] sm:h-[300px] overflow-hidden rounded-3xl cursor-pointer"
            >
              <img
                src="/images/blog-yoga.jpg"
                alt="Athletic training in yoga and pilates"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
                <h3 className="text-base font-extrabold leading-snug text-white uppercase sm:text-lg">
                  ATHLETIC TRAINING IN YOGA AND PILATES FOR TENNIS
                </h3>
              </div>
            </div>

            {/* Lavender Topics Card */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#d9b6f7] p-7 sm:p-8">
              <div className="flex flex-wrap gap-2.5">
                {BLOG_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => onReadBlog?.(`Topic: ${topic}`)}
                    className="rounded-full bg-[#fef6d8] px-4 py-2 text-xs font-bold text-[#14151a] shadow-sm transition hover:bg-white cursor-pointer"
                  >
                    {topic}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between pt-4">
                <span className="text-sm font-bold text-[#14151a]">
                  View All Topics
                </span>
                <button
                  type="button"
                  aria-label="View all blog topics"
                  onClick={() => onReadBlog?.("All Fitness Topics")}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#14151a] shadow-sm transition hover:translate-x-0.5 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

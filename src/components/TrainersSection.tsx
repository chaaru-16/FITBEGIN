import React from "react";
import { TRAINERS } from "@/data/fitbeginData";

export default function TrainersSection() {
  return (
    <section id="trainers" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#14151a] sm:text-4xl">
            Our Trainers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Meet our certified coaches who bring years of athletic, strength,
            and mobility expertise to every session.
          </p>
        </div>

        {/* 2x2 Trainer Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:gap-12">
          {TRAINERS.map((trainer) => (
            <div
              key={trainer.id}
              className="group relative flex flex-col items-center"
            >
              {/* Arched Frame */}
              <div className="relative flex h-[280px] w-[260px] sm:h-[300px] sm:w-[280px] items-end justify-center overflow-hidden rounded-t-full border border-slate-200/75 bg-white pt-6">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Overlapping Purple Nameplate */}
              <div className="relative -mt-6 z-10 w-[210px] sm:w-[225px] rounded-xl bg-gradient-to-r from-[#786bb8] to-[#5e509e] px-5 py-3 text-center text-white shadow-lg shadow-[#5e509e]/25">
                <h3 className="text-sm font-bold tracking-wide">
                  {trainer.name}
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-purple-100/90">
                  {trainer.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

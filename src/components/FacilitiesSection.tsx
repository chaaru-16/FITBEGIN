import React from "react";
import {
  User,
  Utensils,
  Dumbbell,
  ShowerHead,
  Lock,
  Users,
} from "lucide-react";
import { FACILITIES, FacilityItem } from "@/data/fitbeginData";

const ICON_MAP: Record<FacilityItem["iconName"], React.ElementType> = {
  person: User,
  nutrition: Utensils,
  instruments: Dumbbell,
  shower: ShowerHead,
  locker: Lock,
  community: Users,
};

const COLUMN_STAGGER = [
  "lg:mt-0",
  "lg:mt-5",
  "lg:mt-10",
  "lg:mt-0",
  "lg:mt-5",
  "lg:mt-10",
];

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#5b4d96] uppercase">
            WHY CHOOSE US
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1c1d24] sm:text-4xl">
            Top Facilities
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Discover a wide range of premium amenities designed to enhance your
            workout experience and support your fitness goals perfectly.
          </p>
        </div>

        {/* 3x2 Staggered Grid */}
        <div className="mt-12 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_12px_34px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(82,66,140,0.09)] ${COLUMN_STAGGER[idx]}`}
              >
                {/* Top-left Icon Box with Tilted Pastel Backing */}
                <div className="relative inline-flex h-12 w-12 items-center justify-center">
                  <div
                    style={{ backgroundColor: item.tintColor }}
                    className="absolute inset-0 rounded-xl -rotate-6 transition-transform duration-200 group-hover:rotate-0"
                  />
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#23252f] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                {/* Text */}
                <h3 className="mt-6 text-base font-bold text-[#14151a]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                  {item.description}
                </p>

                {/* Faint bottom-right watermark icon */}
                <Icon
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -bottom-2 h-24 w-24 text-slate-100/90 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

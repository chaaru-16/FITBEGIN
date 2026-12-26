"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/fitbeginData";

interface ServicesSectionProps {
  onSelectService?: (service: ServiceItem) => void;
}

export default function ServicesSection({
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section id="services" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#14151a] sm:text-4xl">
            Services
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Tailored programs and smart tracking tools built to help every
            member train smarter and achieve measurable results.
          </p>
        </div>

        {/* 4 Pastel Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              onClick={() => onSelectService?.(service)}
              style={{ backgroundColor: service.bgColor }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer shadow-sm hover:shadow-lg"
            >
              {/* Top Circular / Arched Image */}
              <div
                style={{ backgroundColor: service.archColor }}
                className="relative px-3 pt-3 pb-5 rounded-b-[50%]"
              >
                <div className="aspect-[4/3.6] w-full overflow-hidden rounded-t-2xl rounded-b-[45%] bg-white/40">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Bottom Title + Arrow Button */}
              <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-6">
                <h3 className="text-[15px] font-bold leading-snug text-[#14151a]">
                  {service.title}
                </h3>
                <button
                  type="button"
                  aria-label={`Learn more about ${service.title}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#14151a] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

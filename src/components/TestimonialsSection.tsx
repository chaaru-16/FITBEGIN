import React from "react";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/fitbeginData";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#14151a] sm:text-4xl">
            Testimonial
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Real stories from members who built strength, confidence, and
            lasting habits at FITBEGIN.
          </p>
        </div>

        {/* 3 Pastel Gradient Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col items-center justify-between rounded-2xl bg-gradient-to-b ${item.gradientClass} px-7 py-9 text-center shadow-sm transition-transform duration-200 hover:-translate-y-1`}
            >
              {/* Avatar */}
              <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-white shadow-md">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Quote */}
              <p className="mt-6 text-xs leading-relaxed text-[#373a47] sm:text-[13px]">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Stars + Name */}
              <div className="mt-6 flex flex-col items-center">
                <div className="flex items-center gap-1 text-[#f59e0b]">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-[#14151a]">
                  {item.name}
                </h3>
                <p className="text-[11px] text-slate-600">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

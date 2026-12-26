"use client";

import React, { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";

interface JoinModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
}

export default function JoinModal({
  open,
  onClose,
  title = "Join FITBEGIN Today",
  subtitle = "Claim your free 7-day club pass and personalized fitness assessment.",
}: JoinModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("Strength & Muscle");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={handleClose}
          className="absolute top-5 right-5 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-[#14151a]">
              Welcome to FITBEGIN!
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Thanks, {name || "Athlete"}! Your 7-day pass details have been
              sent to <span className="font-semibold">{email}</span>.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 w-full rounded-full bg-[#52428c] py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#433575] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="inline-block rounded-full bg-[#efecf9] px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#52428c] uppercase">
              MEMBERSHIP
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-[#14151a]">
              {title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              {subtitle}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#14151a] focus:border-[#52428c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#14151a] focus:border-[#52428c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Primary Fitness Goal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#14151a] focus:border-[#52428c] focus:outline-none"
                >
                  <option>Strength &amp; Muscle</option>
                  <option>Cardio &amp; Endurance</option>
                  <option>Yoga &amp; Mobility</option>
                  <option>Nutrition &amp; Weight Loss</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#52428c] py-3 text-xs font-bold tracking-wider text-white uppercase shadow-md shadow-[#52428c]/20 transition hover:bg-[#433575] cursor-pointer"
              >
                Claim Free Pass
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

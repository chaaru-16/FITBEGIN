"use client";

import React, { useState } from "react";
import { Phone, Mail, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0c0e16] pt-16 pb-8 text-white"
    >
      {/* Subtle right-side purple ambient glow */}
      <div className="pointer-events-none absolute -top-10 right-0 h-72 w-72 rounded-full bg-[#a855f7]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand + Contact Box + Socials */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="text-xl font-extrabold tracking-[0.14em] text-white uppercase"
            >
              FITBEGIN
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-400">
              Your everyday destination for strength, conditioning, and guided
              wellness. Start strong and never stop moving.
            </p>

            {/* Dark Contact Info Box */}
            <div className="mt-6 space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 max-w-xs">
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <Phone className="h-3.5 w-3.5 text-[#a78bfa]" />
                <span>+1 (234) 567-890</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <Mail className="h-3.5 w-3.5 text-[#a78bfa]" />
                <span>hello@fitbegin.com</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="#home"
                aria-label="FITBEGIN Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 9H16l.5-3h-3V4.5c0-.9.3-1.5 1.5-1.5h1.5V.2C16.1.1 15 0 13.8 0 11.1 0 9.5 1.6 9.5 4.6V6H7v3h2.5v9h4V9z" />
                </svg>
              </a>
              <a
                href="#home"
                aria-label="FITBEGIN Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#home"
                aria-label="FITBEGIN Twitter"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#facilities" className="hover:text-white transition">
                  Our Facilities
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition">
                  Personal Training
                </a>
              </li>
              <li>
                <a href="#trainers" className="hover:text-white transition">
                  Our Trainers
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition">
                  Success Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#about" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-white transition">
                  Fitness Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition">
                  Help &amp; Support
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Join Our Newsletter
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Get weekly workout plans, nutrition tips, and exclusive club
              offers straight to your inbox.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex items-center rounded-xl border border-white/10 bg-white/[0.04] p-1.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email"
                className="w-full bg-transparent px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-gradient-to-r from-[#c026d3] to-[#ec4899] px-4 py-2 text-[11px] font-bold tracking-wider text-white uppercase shadow-md transition hover:opacity-90 cursor-pointer"
              >
                {subscribed ? (
                  <span className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5" /> Joined
                  </span>
                ) : (
                  "JOIN"
                )}
              </button>
            </form>
            <p className="mt-2 text-[11px] text-slate-500">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-slate-500 sm:flex-row">
          <p>Copyright &copy; 2025 FITBEGIN. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#contact" className="hover:text-slate-300 transition">
              Terms &amp; Conditions
            </a>
            <span>|</span>
            <a href="#contact" className="hover:text-slate-300 transition">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

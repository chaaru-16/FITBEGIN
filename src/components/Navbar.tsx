"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/fitbeginData";

interface NavbarProps {
  onJoinClick: () => void;
}

export default function Navbar({ onJoinClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#1a1a22] text-white border-b border-white/5">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          className="text-lg font-extrabold tracking-[0.16em] text-white uppercase select-none"
        >
          FITBEGIN
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-xs font-medium tracking-wide transition-colors hover:text-white ${
                index === 0
                  ? "text-white border-b border-[#8b7cc8] pb-1"
                  : "text-zinc-300"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={onJoinClick}
            className="rounded-lg border border-white/25 bg-white/[0.04] px-5 py-2.5 text-[11px] font-bold tracking-[0.1em] text-white uppercase transition-all hover:bg-white hover:text-[#1a1a22] cursor-pointer"
          >
            BESPOKE CALL
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center rounded-md p-2 text-zinc-300 hover:bg-white/10 hover:text-white"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#1a1a22] px-4 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJoinClick();
            }}
            className="w-full rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-white hover:text-[#1a1a22]"
          >
            BESPOKE CALL
          </button>
        </div>
      )}
    </header>
  );
}

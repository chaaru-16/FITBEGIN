"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PromoBannerSection from "@/components/PromoBannerSection";
import TrainersSection from "@/components/TrainersSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import JoinModal from "@/components/JoinModal";
import { ServiceItem } from "@/data/fitbeginData";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("Join FITBEGIN Today");
  const [modalSubtitle, setModalSubtitle] = useState(
    "Claim your free 7-day club pass and personalized fitness assessment."
  );

  const openJoinModal = (title?: string, subtitle?: string) => {
    setModalTitle(title ?? "Join FITBEGIN Today");
    setModalSubtitle(
      subtitle ??
        "Claim your free 7-day club pass and personalized fitness assessment."
    );
    setModalOpen(true);
  };

  const handleSelectService = (service: ServiceItem) => {
    openJoinModal(
      service.title,
      `${service.description} Book a complimentary trial session with our team.`
    );
  };

  const handleReadBlog = (title: string) => {
    openJoinModal(
      title,
      "Want full access to our member training guides, weekly workout plans, and nutrition blueprints? Join FITBEGIN today."
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#14151a]">
      <Navbar onJoinClick={() => openJoinModal()} />

      <main className="flex-1">
        <HeroSection onJoinClick={() => openJoinModal()} />
        <FacilitiesSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <PromoBannerSection onJoinClick={() => openJoinModal()} />
        <TrainersSection />
        <TestimonialsSection />
        <BlogSection onReadBlog={handleReadBlog} />
      </main>

      <Footer />

      <JoinModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        subtitle={modalSubtitle}
      />
    </div>
  );
}

"use client";

import React from "react";
import { usePortfolio } from "@/components/providers/PortfolioProviders";
import CursorDitherTrail from "@/components/21st/cursor-dither-trail";
import AsciiPreloader from "@/components/ascii/AsciiPreloader";
import NadiaNavbar from "@/components/layout/NadiaNavbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutBentoSection from "@/components/sections/AboutBentoSection";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactFooter from "@/components/sections/ContactFooter";

export default function HomePage() {
  const { ditherEnabled } = usePortfolio();

  return (
    <>
      <AsciiPreloader />
      <CursorDitherTrail
        enabled={ditherEnabled}
        trailColor="#C1FE00"
        dotSize={4}
        fadeDuration={520}
      />

      <div className="relative z-10 flex min-h-screen flex-col bg-[#1B1918] text-[#F7F2EB]">
        <NadiaNavbar />
        <main className="flex-1">
          <HeroSection />
          <AboutBentoSection />
          <ExperienceTimeline />
          <ProjectsSection />
        </main>
        <ContactFooter />
      </div>
    </>
  );
}

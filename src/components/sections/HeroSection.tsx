"use client";

import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProviders";
import { AsciiScrambleText } from "@/components/ascii/AsciiScrambleText";
import {
  LimeStarburst,
  PinkAsciiCloud,
} from "@/components/ascii/NadiaOrnaments";
import HeroCollage from "@/components/sections/HeroCollage";

/**
 * HeroSection — Nadia-inspired dark editorial collage hero leading directly
 * with Joice's name on the left and her playful WhatsInMyBag collage on the right.
 */
export function HeroSection() {
  const { scrollToSection } = usePortfolio();

  return (
    <section
      id="home"
      className="relative min-h-[82vh] pt-28 pb-16 sm:pt-32 sm:pb-20 flex flex-col justify-center overflow-x-clip bg-[#1B1918]"
    >
      {/* Top-right dotted pink ASCII cloud */}
      <div className="pointer-events-none absolute top-14 right-0 sm:right-8 opacity-65 overflow-hidden max-w-[90vw]">
        <PinkAsciiCloud />
      </div>

      {/* Bottom-right neon lime starburst */}
      <LimeStarburst className="absolute -bottom-12 right-2 sm:right-12 w-40 h-40 sm:w-56 sm:h-56 opacity-85" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Typographic Name & CTAs */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-editorial italic text-3xl sm:text-4xl text-stroke-pink tracking-tight select-none">
                Welcome to
              </span>
              <span className="px-2.5 py-0.5 bg-[#304598] text-[#F7F2EB] font-editorial text-sm sm:text-base tracking-[-0.03em]">
                Joice&apos;s Portfolio
              </span>
            </div>

            <h1 className="font-editorial text-[clamp(2.9rem,6.8vw,5.6rem)] leading-[0.92] tracking-[-0.03em] text-[#F7F2EB]">
              <span className="block italic text-[#FF1F9F]">
                <AsciiScrambleText text="Joice Anastasya" />
              </span>
              <span className="block">
                <AsciiScrambleText text="Napitupulu" />
              </span>
            </h1>

            <p className="mt-6 max-w-xl font-sans-clean text-base sm:text-lg text-[#F7F2EB]/90 leading-snug">
              Information Systems Undergraduate at{" "}
              <span className="text-[#C1FE00] font-semibold">
                Institut Teknologi Del
              </span>{" "}
              — bridging{" "}
              <span className="italic">Fullstack Engineering</span>,{" "}
              <span className="italic">Database &amp; BPMN Systems</span>, and{" "}
              <span className="italic">UI/UX Design</span>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("project")}
                className="inline-flex items-center gap-2 bg-[#C1FE00] text-[#1B1918] px-5 py-2.5 font-sans-clean text-sm font-bold tracking-tight hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("about")}
                className="inline-flex items-center gap-2 bg-[#304598] text-[#F7F2EB] px-5 py-2.5 font-sans-clean text-sm font-semibold tracking-tight hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>About Me</span>
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#F7F2EB]/25 px-4 py-2.5 font-sans-clean text-sm text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: WhatsInMyBag Collage (tools, keychain, who's this, iPod) */}
          <div className="lg:col-span-5">
            <HeroCollage />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

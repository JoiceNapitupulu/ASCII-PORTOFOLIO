"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProviders";
import { cn } from "@/lib/utils";

/**
 * HeroCollage — Playful right-side Hero collage featuring Joice's MS Paint
 * toolbar, leather photo keychain, "Who's this?" bubble, and clickable iPod
 * audio player from WhatsInMyBagPortofolio.
 */
export function HeroCollage() {
  const { scrollToSection } = usePortfolio();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[430px] h-[320px] sm:h-[370px] select-none">
      <audio ref={audioRef} src="/hero/steeeam.m4a" loop preload="none" />

      {/* 1. Retro MS Paint Toolbar (left) */}
      <div className="absolute left-1 sm:left-2 top-8 sm:top-10 z-10 w-[56px] sm:w-[64px] transition-transform duration-300 hover:-translate-y-1.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero/tools.png"
          alt="Retro pixel design toolbar"
          className="w-full h-auto drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
          draggable={false}
        />
      </div>

      {/* 2. Black Leather Keychain Photo Card (center) */}
      <button
        type="button"
        onClick={() => scrollToSection("about")}
        aria-label="About Joice — jump to About section"
        className="group absolute left-[22%] sm:left-[23%] top-0 z-20 w-[165px] sm:w-[195px] transition-transform duration-300 hover:-rotate-2 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#C1FE00] cursor-pointer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero/about-me.png"
          alt="Joice keychain portrait"
          className="w-full h-auto drop-shadow-[0_20px_34px_rgba(0,0,0,0.55)]"
          draggable={false}
        />
      </button>

      {/* 3. "Who's this?" Speech Bubble (inverted for crisp contrast on dark bg) */}
      <button
        type="button"
        onClick={() => scrollToSection("about")}
        aria-label="Who's this? Jump to About me"
        className="absolute right-1 sm:right-2 top-[34%] z-20 w-[112px] sm:w-[130px] transition-transform duration-300 hover:scale-105 cursor-pointer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero/whoisthis.png"
          alt="Who's this?"
          className="w-full h-auto invert drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
          draggable={false}
        />
      </button>

      {/* 4. Silver iPod Overlapping Bottom-Right with Play/Pause Pill */}
      <div className="absolute left-1/2 -translate-x-[38%] sm:left-auto sm:translate-x-0 sm:right-3 bottom-1 z-30 w-[210px] sm:w-[248px] rotate-[4deg] transition-transform duration-300 hover:rotate-[2deg]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero/ipod.png"
          alt="iPod Nano music player"
          className={cn(
            "w-full h-auto drop-shadow-[0_22px_36px_rgba(0,0,0,0.65)] transition-all",
            playing ? "drop-shadow-[0_0_24px_rgba(193,254,0,0.35)]" : ""
          )}
          draggable={false}
        />

        <button
          type="button"
          onClick={togglePlay}
          aria-pressed={playing}
          aria-label={playing ? "Pause Steeeam track" : "Play Steeeam track"}
          className={cn(
            "absolute left-[46%] top-[68%] -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-sans-clean font-semibold shadow-lg backdrop-blur-md transition-all cursor-pointer",
            playing
              ? "bg-[#C1FE00] text-[#1B1918] ring-2 ring-[#C1FE00]/60"
              : "bg-[#1B1918]/85 text-[#F7F2EB] border border-white/25 hover:bg-[#1B1918]"
          )}
        >
          {playing ? (
            <>
              <Pause className="h-3 w-3 fill-current" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3 w-3 fill-current" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default HeroCollage;

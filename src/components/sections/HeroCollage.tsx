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
    <div className="relative mx-auto w-full max-w-[460px] aspect-[702/579] select-none">
      <audio ref={audioRef} src="/hero/steeeam.m4a" loop preload="none" />

      {/* 1. Retro MS Paint Toolbar (left) */}
      <div className="absolute left-[-4.5%] top-[8%] z-20 w-[24%] transition-transform duration-300 hover:-translate-y-1.5">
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
        className="group absolute left-[0%] top-[-10%] z-10 w-[84%] transition-transform duration-300 hover:-rotate-2 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#C1FE00] cursor-pointer"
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
        className="absolute left-[67%] top-[37%] z-20 w-[34%] transition-transform duration-300 hover:scale-105 cursor-pointer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero/whoisthis.png"
          alt="Who's this?"
          className="w-full h-auto invert drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
          draggable={false}
        />
      </button>

      {/* 3b. Spotify Profile Sticker */}
      <a
        href="https://open.spotify.com/user/31kurcqmsz63m4vneyvglboktpyy?si=807064e200f24115"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Joice's Spotify profile"
        title="Joice on Spotify"
        className="group absolute left-[84%] top-[55%] z-40 flex h-10 w-10 sm:h-11 sm:w-11 -rotate-[10deg] items-center justify-center rounded-full bg-[#1DB954] ring-2 ring-[#F7F2EB]/90 shadow-[0_12px_24px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-110 hover:-rotate-3 focus-visible:outline-2 focus-visible:outline-[#C1FE00]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="#191414"
          aria-hidden="true"
          className="h-6 w-6 sm:h-7 sm:w-7"
        >
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.563.387-.857.207-2.348-1.435-5.304-1.76-8.785-.964-.335.077-.67-.133-.746-.469-.077-.335.132-.67.469-.746 3.809-.871 7.077-.496 9.713 1.115.293.18.386.563.206.857zm1.224-2.723c-.226.367-.706.482-1.073.257-2.687-1.652-6.785-2.131-9.965-1.166-.413.125-.849-.106-.973-.517-.125-.413.106-.849.518-.973 3.632-1.102 8.147-.568 11.234 1.328.366.226.482.707.259 1.071zm.105-2.835C14.692 8.95 9.375 8.775 6.297 9.71c-.493.15-1.016-.128-1.166-.622-.149-.493.129-1.016.623-1.166 3.532-1.073 9.404-.865 13.115 1.338.445.264.59.838.327 1.282-.264.443-.838.59-1.281.324z" />
        </svg>
      </a>

      {/* 4. Silver iPod Overlapping Bottom-Right with Play/Pause Pill */}
      <div className="absolute left-[38%] top-[65%] z-30 w-[60%] rotate-[4deg] transition-transform duration-300 hover:rotate-[2deg]">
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
            "absolute left-[51%] top-[64%] -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-sans-clean font-semibold shadow-lg backdrop-blur-md transition-all cursor-pointer",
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

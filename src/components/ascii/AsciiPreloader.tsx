"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * AsciiPreloader — ultra-fast (<750ms) ASCII boot sequence styled in Nadia's
 * #1B1918 charcoal, #C1FE00 lime, and #FF1F9F pink palette.
 */
export function AsciiPreloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("jn_nadia_ascii_seen");
    if (reduced || seen) return;

    sessionStorage.setItem("jn_nadia_ascii_seen", "1");

    const start = performance.now();
    const duration = 640;
    let rafId = 0;
    let closeTimeout = 0;

    const tick = (now: number) => {
      setVisible(true);
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimeout = window.setTimeout(() => setVisible(false), 120);
      }
    };
    rafId = requestAnimationFrame(tick);

    const dismiss = () => setVisible(false);
    window.addEventListener("keydown", dismiss, { once: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimeout);
      window.removeEventListener("keydown", dismiss);
    };
  }, []);

  const filledBlocks = Math.round((progress / 100) * 16);
  const bar = "█".repeat(filledBlocks) + "░".repeat(16 - filledBlocks);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1B1918] text-[#F7F2EB] px-6 cursor-pointer select-none"
          aria-live="polite"
        >
          <div className="w-full max-w-md border border-[#C1FE00]/70 bg-[#242120] p-6">
            <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] text-[#FF1F9F] mb-4">
              <span>JOICE.PORTFOLIO</span>
              <span>ASCII // 2026</span>
            </div>
            <p className="font-editorial italic text-2xl sm:text-3xl tracking-tight text-[#F7F2EB] mb-3">
              Loading archive...
            </p>
            <div className="font-mono-tech text-xs sm:text-sm tracking-widest flex items-center justify-between gap-3 text-[#C1FE00]">
              <span>[{bar}]</span>
              <span className="tabular-nums font-bold">{progress}%</span>
            </div>
            <p className="mt-4 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#B8B2A9]">
              Click or press any key to skip →
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AsciiPreloader;

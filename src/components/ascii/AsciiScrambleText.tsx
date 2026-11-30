"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";

interface AsciiScrambleTextProps {
  text: string;
  className?: string;
}

/**
 * AsciiScrambleText — subtly scrambles characters through ASCII glyphs on hover
 * while respecting prefers-reduced-motion.
 */
export function AsciiScrambleText({
  text,
  className = "",
}: AsciiScrambleTextProps) {
  const [scrambled, setScrambled] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setScrambled(null);
      return;
    }

    if (timerRef.current) {
      window.clearInterval(timerRef.current);
    }

    let iteration = 0;
    timerRef.current = window.setInterval(() => {
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < iteration) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      setScrambled(next);
      iteration += 0.55;
      if (iteration >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setScrambled(null);
      }
    }, 24);
  }, [text]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  return (
    <span onMouseEnter={runScramble} className={className}>
      {scrambled ?? text}
    </span>
  );
}

export default AsciiScrambleText;

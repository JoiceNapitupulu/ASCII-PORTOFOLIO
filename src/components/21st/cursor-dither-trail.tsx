"use client";

import React, { useEffect, useRef } from "react";

interface CursorDitherTrailProps {
  /** Hex colour of the dither pixel blocks. */
  trailColor?: string;
  /** Size of each dither square in CSS pixels (2-4 recommended). */
  dotSize?: number;
  /** Milliseconds for a painted dot to fade away. */
  fadeDuration?: number;
  /** Toggle effect on/off without unmounting layout. */
  enabled?: boolean;
  className?: string;
}

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/**
 * CursorDitherTrail — 21st.dev (@heyquincy/cursor-dither-trail) adapted with
 * Bayer 4x4 dither matrix, DPR scaling, RAF cleanup, and reduced-motion guard.
 */
export function CursorDitherTrail({
  trailColor = "#1A1A18",
  dotSize = 4,
  fadeDuration = 580,
  enabled = true,
  className = "fixed inset-0 pointer-events-none z-40 w-full h-full",
}: CursorDitherTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();
    window.addEventListener("resize", syncSize);

    const normalizedHex = trailColor.replace("#", "").trim();
    const parsed = parseInt(
      normalizedHex.length === 3
        ? normalizedHex.replace(/./g, (c) => c + c)
        : normalizedHex,
      16
    );
    const r = Number.isNaN(parsed) ? 26 : (parsed >> 16) & 255;
    const g = Number.isNaN(parsed) ? 26 : (parsed >> 8) & 255;
    const b = Number.isNaN(parsed) ? 24 : parsed & 255;

    const paintDitherCluster = (cx: number, cy: number) => {
      const gridX = Math.floor(cx / dotSize) * dotSize;
      const gridY = Math.floor(cy / dotSize) * dotSize;

      // Paint a crisp 3x3 Bayer-filtered pixel cluster for authentic retro dithering
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          const px = gridX + ox * dotSize;
          const py = gridY + oy * dotSize;
          const bx = Math.abs(Math.floor(px / dotSize)) % 4;
          const by = Math.abs(Math.floor(py / dotSize)) % 4;
          const threshold = BAYER_4X4[by][bx] / 16;
          const dist = Math.hypot(ox, oy);

          if (dist === 0 || threshold > dist * 0.42) {
            const alpha = dist === 0 ? 0.72 : 0.42;
            ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
            ctx.fillRect(px, py, dotSize, dotSize);
          }
        }
      }
    };

    let lastPos: { x: number; y: number } | null = null;
    const onMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      if (lastPos) {
        const dx = x - lastPos.x;
        const dy = y - lastPos.y;
        const dist = Math.hypot(dx, dy);
        const steps = Math.min(10, Math.max(1, Math.floor(dist / (dotSize * 2))));
        for (let i = 1; i <= steps; i++) {
          paintDitherCluster(lastPos.x + (dx * i) / steps, lastPos.y + (dy * i) / steps);
        }
      } else {
        paintDitherCluster(x, y);
      }
      lastPos = { x, y };
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    let lastTime = performance.now();
    const fadeStep = (now: number) => {
      const delta = Math.min(64, now - lastTime);
      lastTime = now;
      const fadeAlpha = Math.min(0.35, Math.max(0.015, delta / fadeDuration));
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = `rgba(0,0,0,${fadeAlpha})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
      rafId = requestAnimationFrame(fadeStep);
    };
    rafId = requestAnimationFrame(fadeStep);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", syncSize);
    };
  }, [trailColor, dotSize, fadeDuration, enabled]);

  if (!enabled) return null;
  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

export default CursorDitherTrail;

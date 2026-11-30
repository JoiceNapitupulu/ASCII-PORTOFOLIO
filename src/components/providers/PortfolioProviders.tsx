"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";

interface PortfolioContextValue {
  ditherEnabled: boolean;
  toggleDither: () => void;
  scrollLocked: boolean;
  setScrollLocked: (locked: boolean) => void;
  scrollToSection: (id: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProviders({ children }: { children: React.ReactNode }) {
  const [ditherEnabled, setDitherEnabled] = useState<boolean>(true);
  const [scrollLocked, setScrollLocked] = useState<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);

  const toggleDither = useCallback(() => {
    setDitherEnabled((prev) => !prev);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
      prevent: (node) => Boolean(node.closest("[data-lenis-prevent]")),
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (scrollLocked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [scrollLocked]);

  const scrollToSection = useCallback((id: string) => {
    if (typeof document === "undefined") return;
    if (id === "top" || id === "home") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        ditherEnabled,
        toggleDither,
        scrollLocked,
        setScrollLocked,
        scrollToSection,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProviders");
  }
  return ctx;
}

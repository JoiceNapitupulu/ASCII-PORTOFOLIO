"use client";

import React, { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProviders";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About me" },
  { id: "project", label: "Project" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * NadiaNavbar — Fixed top editorial navigation matching Nadia's gradient fade,
 * serif typography, centered links, and subtle active underline.
 */
export function NadiaNavbar() {
  const { ditherEnabled, toggleDither, scrollToSection } = usePortfolio();
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background:
          "linear-gradient(180deg, rgb(27, 25, 24) 72%, rgba(27, 25, 24, 0) 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-center px-4 sm:px-8 pt-3 pb-5 relative">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-5 sm:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className={cn(
                  "font-editorial text-[19px] sm:text-[22px] tracking-[-0.04em] text-[#F7F2EB] transition-opacity hover:opacity-80 cursor-pointer",
                  isActive
                    ? "underline decoration-[#C1FE00] underline-offset-4"
                    : "opacity-85"
                )}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Subtle dither toggle pinned neatly to the right */}
        <button
          type="button"
          onClick={toggleDither}
          aria-pressed={ditherEnabled}
          title="Toggle Cursor Dither Trail"
          className={cn(
            "hidden md:inline-flex items-center gap-1.5 absolute right-6 top-3.5 px-2.5 py-1 text-[10px] font-mono-tech uppercase tracking-[0.14em] border transition-colors cursor-pointer",
            ditherEnabled
              ? "border-[#C1FE00]/60 text-[#C1FE00] bg-[#242120]"
              : "border-[#F7F2EB]/20 text-[#B8B2A9] bg-transparent hover:text-[#F7F2EB]"
          )}
        >
          <Sparkles className="h-3 w-3" />
          <span>Dither: {ditherEnabled ? "ON" : "OFF"}</span>
        </button>
      </div>
    </header>
  );
}

export default NadiaNavbar;

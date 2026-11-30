"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface TiltedGridGalleryProps {
  items: ProjectItem[];
  onSelect: (project: ProjectItem) => void;
}

function CardAsciiGraphic({ project }: { project: ProjectItem }) {
  const [bg, fg, accent] = project.discPalette;
  return (
    <div
      className="relative h-44 w-full overflow-hidden border-b border-[#F7F2EB]/15 p-4 flex flex-col justify-between"
      style={{ backgroundColor: bg, color: fg }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(to bottom, ${fg} 0px, ${fg} 1px, transparent 1px, transparent 5px)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.16em] uppercase font-mono-tech">
        <span className="px-2 py-0.5 border border-current/40 bg-black/25 backdrop-blur-xs">
          {project.visualTag}
        </span>
        <span className="opacity-85">{project.year}</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center">
        <div
          className="w-full max-w-[210px] border border-current/35 p-2.5 backdrop-blur-xs"
          style={{ backgroundColor: "rgba(0,0,0,0.22)" }}
        >
          <div className="flex items-center justify-between text-[8px] tracking-widest opacity-80 mb-2">
            <span>UI.CASE_STUDY</span>
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: accent }}
            />
          </div>
          <div className="space-y-1.5">
            <div
              className="h-2 w-3/4 opacity-90"
              style={{ backgroundColor: accent }}
            />
            <div className="h-1.5 w-full bg-current/35" />
            <div className="h-1.5 w-2/3 bg-current/25" />
            <div className="grid grid-cols-3 gap-1 pt-1">
              <div className="h-5 border border-current/30 bg-current/10" />
              <div className="h-5 border border-current/30 bg-current/10" />
              <div className="h-5 border border-current/30 bg-current/15" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-tech opacity-85">
        <span>{project.role}</span>
        <span>0px</span>
      </div>
    </div>
  );
}

/**
 * TiltedGridGallery — Curved, endlessly streaming 3D-tilted card ribbon
 * styled in Nadia's #242120 charcoal, #F7F2EB cream, and #C1FE00 lime accents.
 */
export function TiltedGridGallery({ items, onSelect }: TiltedGridGalleryProps) {
  const streamItems = [...items, ...items];

  return (
    <div className="relative w-full overflow-x-clip py-6 group">
      <div
        className="relative mx-auto w-full"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          perspective: "1200px",
        }}
      >
        <div
          className="animate-tilt-stream flex gap-5 py-4"
          style={{
            transform: "rotateX(8deg) rotateZ(-1.2deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {streamItems.map((project, idx) => (
            <button
              key={`${project.id}-${idx}`}
              type="button"
              onClick={() => onSelect(project)}
              className="group/card relative flex w-[290px] sm:w-[320px] shrink-0 flex-col text-left border border-[#F7F2EB]/18 bg-[#242120] transition-all duration-300 hover:-translate-y-2 hover:border-[#C1FE00] hover:shadow-[6px_6px_0px_#C1FE00] focus-visible:outline-2 focus-visible:outline-[#C1FE00] cursor-pointer"
            >
              <CardAsciiGraphic project={project} />

              <div className="flex flex-1 flex-col justify-between p-4 gap-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-sans-clean text-lg font-bold tracking-tight text-[#F7F2EB] group-hover/card:text-[#C1FE00] transition-colors">
                      {project.title}
                    </h4>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B8B2A9] transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-[#C1FE00]" />
                  </div>
                  <p className="mt-1.5 font-sans-clean text-xs italic leading-relaxed text-[#F7F2EB]/80 line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F7F2EB]/12">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 text-[10px] border border-[#F7F2EB]/15 bg-[#1B1918] text-[#B8B2A9]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] font-sans-clean font-bold tracking-wider uppercase text-[#C1FE00]">
                    Detail →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TiltedGridGallery;

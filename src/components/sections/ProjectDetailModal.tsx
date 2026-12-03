"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, GitBranch, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { usePortfolio } from "@/components/providers/PortfolioProviders";
import { cn } from "@/lib/utils";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * ProjectDetailModal — Accessible case study modal styled in Nadia's #1B1918
 * charcoal, #F7F2EB cream, #C1FE00 lime, and #304598 cobalt blue palette.
 */
export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const { setScrollLocked } = usePortfolio();
  const [activePlate, setActivePlate] = useState<{ slug: string; idx: number }>({
    slug: "",
    idx: 0,
  });

  const plateIndex =
    project && activePlate.slug === project.slug ? activePlate.idx : 0;

  useEffect(() => {
    setScrollLocked(Boolean(project));
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      setScrollLocked(false);
      document.body.style.overflow = "";
    };
  }, [project, setScrollLocked]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          data-lenis-prevent=""
          data-lenis-prevent-wheel=""
          data-lenis-prevent-touch=""
          onWheel={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 sm:p-6 overscroll-contain"
        >
          <motion.div
            data-lenis-prevent=""
            data-lenis-prevent-wheel=""
            data-lenis-prevent-touch=""
            onWheel={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto overscroll-contain border border-[#C1FE00]/75 bg-[#1B1918] text-[#F7F2EB]"
          >
            {/* Top sticky bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#F7F2EB]/15 bg-[#242120] px-5 py-3.5">
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#C1FE00]">
                {project.visualTag} · {project.year}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center gap-1 border border-[#F7F2EB]/25 bg-[#1B1918] px-2.5 py-1 text-[10px] font-mono-tech uppercase text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors cursor-pointer"
              >
                <span>ESC</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 bg-[#304598] text-[#F7F2EB] text-[11px] font-sans-clean font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="px-2.5 py-0.5 border border-[#F7F2EB]/20 bg-[#242120] text-[11px] font-sans-clean text-[#F7F2EB]/85">
                    {project.organization}
                  </span>
                </div>
                <h3
                  id="modal-project-title"
                  className="font-editorial text-3xl sm:text-4xl tracking-tight text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-1 font-sans-clean text-xs text-[#C1FE00] font-semibold uppercase tracking-wider">
                  Role: {project.role}
                </p>
                <p className="mt-4 font-sans-clean text-base sm:text-lg leading-relaxed text-[#F7F2EB]/90">
                  {project.summary}
                </p>
              </div>

              {/* Optional App Mockup Gallery (for UI/UX Case Studies) */}
              {project.galleryImages && project.galleryImages.length > 0 && (
                <div className="border border-[#F7F2EB]/15 bg-[#141211] p-4 space-y-3">
                  <div className="flex items-center justify-center bg-[#1B1918] border border-[#F7F2EB]/10 p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        project.galleryImages[plateIndex] ??
                        project.galleryImages[0]
                      }
                      alt={
                        project.galleryCaptions?.[plateIndex] ||
                        `${project.title} screen preview ${plateIndex + 1}`
                      }
                      className="max-h-[380px] w-auto max-w-full object-contain"
                    />
                  </div>
                  {project.galleryImages.length > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F7F2EB]/10">
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#B8B2A9]">
                        Screen 0{plateIndex + 1} / 0
                        {project.galleryImages.length}
                        {project.galleryCaptions?.[plateIndex]
                          ? ` · ${project.galleryCaptions[plateIndex]}`
                          : ""}
                      </span>
                      <div className="flex gap-2">
                        {project.galleryImages.map((src, i) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() =>
                              setActivePlate({ slug: project.slug, idx: i })
                            }
                            aria-label={`View screen ${i + 1}`}
                            className={cn(
                              "h-11 w-11 overflow-hidden border transition-colors cursor-pointer",
                              plateIndex === i
                                ? "border-[#C1FE00]"
                                : "border-[#F7F2EB]/20 opacity-65 hover:opacity-100"
                            )}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={src}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Metrics Grid */}
              {project.metrics.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="border border-[#F7F2EB]/15 bg-[#242120] p-3.5"
                    >
                      <span className="block font-sans-clean text-[11px] uppercase tracking-wider text-[#B8B2A9]">
                        {m.label}
                      </span>
                      <span className="mt-1 block font-sans-clean text-sm sm:text-base font-bold text-[#C1FE00]">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-[#F7F2EB]/15 bg-[#242120]/70 p-4">
                  <h4 className="font-sans-clean text-xs font-bold tracking-[0.14em] uppercase text-[#FF1F9F] mb-2">
                    Problem
                  </h4>
                  <p className="font-sans-clean text-sm leading-relaxed text-[#F7F2EB]/85">
                    {project.problem}
                  </p>
                </div>
                <div className="border border-[#F7F2EB]/15 bg-[#242120]/70 p-4">
                  <h4 className="font-sans-clean text-xs font-bold tracking-[0.14em] uppercase text-[#C1FE00] mb-2">
                    Solution &amp; Architecture
                  </h4>
                  <p className="font-sans-clean text-sm leading-relaxed text-[#F7F2EB]/85">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Highlights */}
              <div>
                <h4 className="font-sans-clean text-xs font-bold tracking-[0.14em] uppercase text-[#F7F2EB] mb-3">
                  Key Deliverables &amp; Impact
                </h4>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-sans-clean text-sm leading-relaxed text-[#F7F2EB]/85"
                    >
                      <span className="text-[#C1FE00] font-bold shrink-0">
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="pt-4 border-t border-[#F7F2EB]/14">
                <p className="font-sans-clean text-[11px] tracking-[0.14em] uppercase text-[#B8B2A9] mb-2.5">
                  Stack &amp; Tools
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-[#F7F2EB]/20 bg-[#242120] px-2.5 py-1 text-xs font-sans-clean text-[#F7F2EB]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              {(project.liveUrl || project.githubUrl) && (
                <div className="pt-4 border-t border-[#F7F2EB]/14 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#C1FE00] text-[#1B1918] px-4 py-2 text-xs font-sans-clean font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                    >
                      <span>Open Live Project</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#304598] text-[#F7F2EB] px-4 py-2 text-xs font-sans-clean font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      <span>View Repository</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectDetailModal;

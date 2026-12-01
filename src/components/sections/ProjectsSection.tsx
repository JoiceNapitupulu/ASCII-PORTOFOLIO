"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Disc3, ExternalLink, GitBranch } from "lucide-react";
import DiscCascadeCarousel, {
  type DiscCascadeItem,
} from "@/components/21st/disc-cascade-carousel";
import BookCarouselReadingMode from "@/components/21st/book-carousel-reading-mode";
import CardFanCarousel from "@/components/21st/card-fan-carousel";
import { FLAGSHIP_PROJECTS, type ProjectItem } from "@/data/projects";
import { GRAPHIC_DESIGN_CARDS, UIUX_BOOKS } from "@/data/designBooks";
import { ProjectDetailModal } from "@/components/sections/ProjectDetailModal";
import { PinkAsciiCloud } from "@/components/ascii/NadiaOrnaments";
import { cn } from "@/lib/utils";

const FILTER_TABS = ["ALL", "Fullstack", "AI & Mobile", "Systems & DB"] as const;
type FilterTab = (typeof FILTER_TABS)[number];

/**
 * ProjectsSection — Houses the 3D CD Disc Carousel for Engineering & Systems
 * projects under "some of", and the 3D Book Carousel with Reading Mode for
 * Joice's UI/UX & Graphic Design works under "my works".
 */
export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterTab>("ALL");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleFlagship = useMemo(() => {
    if (filter === "ALL") return FLAGSHIP_PROJECTS;
    return FLAGSHIP_PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const safeIndex = Math.min(activeIndex, Math.max(visibleFlagship.length - 1, 0));
  const activeProject = visibleFlagship[safeIndex] ?? visibleFlagship[0];

  const discItems: DiscCascadeItem[] = useMemo(
    () =>
      visibleFlagship.map((p) => ({
        title: p.title,
        label: p.shortLabel,
        pattern: p.discPattern,
        palette: p.discPalette,
        labelStyle: p.discLabelStyle ?? "arc",
        credits: [
          { label: "Role", value: p.role },
          { label: "Year", value: p.year },
          { label: "Stack", value: p.tech.slice(0, 3).join(" · ") },
        ],
        reviews: p.discReviews,
      })),
    [visibleFlagship]
  );

  const handleFilterChange = (tab: FilterTab) => {
    setFilter(tab);
    setActiveIndex(0);
  };

  return (
    <section
      id="project"
      className="relative bg-[#1B1918] py-16 sm:py-24 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Nadia "some of" Header + Cobalt "click to more detail" Badge */}
        <div className="relative flex flex-col items-center text-center mb-8">
          <div className="relative inline-flex items-start">
            <h2 className="font-editorial text-6xl sm:text-7xl lg:text-[90px] leading-none tracking-[-0.03em] text-white">
              some of
            </h2>
            <span className="ml-2 sm:ml-4 mt-1 sm:mt-2 bg-[#304598] px-2.5 py-1 font-editorial text-xs sm:text-[15px] tracking-[-0.04em] text-[#F7F2EB] shrink-0">
              click to more detail
            </span>
          </div>

          {/* Filter Pills */}
          <div
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
            role="tablist"
            aria-label="Filter flagship projects"
          >
            {FILTER_TABS.map((tab) => {
              const count =
                tab === "ALL"
                  ? FLAGSHIP_PROJECTS.length
                  : FLAGSHIP_PROJECTS.filter((p) => p.category === tab).length;
              const isSelected = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(tab)}
                  className={cn(
                    "px-3.5 py-1.5 text-xs font-sans-clean tracking-wide uppercase border transition-colors cursor-pointer",
                    isSelected
                      ? "border-[#C1FE00] bg-[#C1FE00] text-[#1B1918] font-bold"
                      : "border-[#F7F2EB]/20 bg-[#242120] text-[#B8B2A9] hover:text-[#F7F2EB] hover:border-[#F7F2EB]/45"
                  )}
                >
                  {tab} [{String(count).padStart(2, "0")}]
                </button>
              );
            })}
          </div>
        </div>

        {/* 21st.dev 3D CD Disc Carousel Stage */}
        <div className="border border-[#F7F2EB]/15 bg-[#242120]/60">
          <DiscCascadeCarousel
            key={filter}
            items={discItems}
            height="clamp(520px, 70vh, 660px)"
            discSize="clamp(195px, 27cqw, 315px)"
            defaultIndex={0}
            index={safeIndex}
            loop={visibleFlagship.length > 2}
            spin={22}
            frame
            brand="JOICE//WORKS"
            indexLabel={`Catalogue [${String(visibleFlagship.length).padStart(2, "0")}]`}
            serif="var(--font-serif), serif"
            sans="var(--font-sans), sans-serif"
            display="var(--font-mono), monospace"
            fontHref={null}
            background="transparent"
            color="#F7F2EB"
            hint="DRAG · SWIPE · ← → · CLICK ACTIVE DISC FOR DETAILS"
            onIndexChange={(idx) => setActiveIndex(idx)}
            onSelect={(_, idx) => {
              const chosen = visibleFlagship[idx];
              if (chosen) setSelectedProject(chosen);
            }}
            ariaLabel="Flagship engineering projects disc carousel"
          />

          {/* Explicit Active Project Action Strip */}
          {activeProject && (
            <div className="border-t border-[#F7F2EB]/15 bg-[#1B1918]/90 px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-sans-clean uppercase tracking-[0.12em] text-[#C1FE00] font-semibold">
                  <Disc3 className="h-3.5 w-3.5" />
                  <span>{activeProject.visualTag}</span>
                  <span className="text-[#F7F2EB]/40">·</span>
                  <span className="text-[#F7F2EB]/80">
                    {activeProject.organization}
                  </span>
                </div>
                <p className="font-sans-clean text-sm text-[#F7F2EB]/90 leading-relaxed">
                  {activeProject.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeProject)}
                  className="inline-flex items-center gap-1.5 bg-[#C1FE00] text-[#1B1918] px-4 py-2 text-xs font-sans-clean font-bold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>Open Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#304598] px-3 py-2 text-xs font-sans-clean font-semibold uppercase text-[#F7F2EB] hover:opacity-90 transition-opacity"
                  >
                    <span>Live</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#F7F2EB]/25 px-3 py-2 text-xs font-sans-clean uppercase text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>Repo</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Nadia Purple Italic "my works" over Pink Dotted ASCII Clouds */}
        <div className="relative mt-20 mb-8 flex flex-col items-center justify-center text-center">
          <div className="pointer-events-none opacity-80 overflow-hidden max-w-full">
            <PinkAsciiCloud />
          </div>
          <h3 className="-mt-12 sm:-mt-16 font-editorial italic text-6xl sm:text-7xl lg:text-[90px] leading-none tracking-[-0.03em] text-[#990DCE]">
            my works
          </h3>
          <p className="mt-3 font-sans-clean text-xs sm:text-sm italic text-[#B8B2A9]">
            UI/UX Case Studies in 3D Reading Mode &amp; Graphic Design Posters
          </p>
        </div>

        {/* 1. UI/UX Case Studies — 3D Book Carousel Reading Mode */}
        <BookCarouselReadingMode books={UIUX_BOOKS} />

        {/* 2. Graphic Design Archive — 21st.dev Card Fan Carousel */}
        <div className="mt-20">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="inline-flex items-center gap-3">
              <h4 className="font-editorial text-4xl sm:text-5xl text-white tracking-[-0.02em]">
                Graphic Design
              </h4>
              <span className="bg-[#304598] px-2.5 py-1 font-editorial text-xs sm:text-sm tracking-[-0.03em] text-[#F7F2EB]">
                hover to fan · click to inspect
              </span>
            </div>
          </div>

          <CardFanCarousel
            cards={GRAPHIC_DESIGN_CARDS.map((w) => ({
              imgUrl: w.imgUrl,
              alt: w.title,
              title: w.title,
              subtitle: `${w.organization} · ${w.year}`,
            }))}
            works={GRAPHIC_DESIGN_CARDS}
          />
        </div>
      </div>

      {/* Case Study Drawer / Modal for Engineering Discs */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default ProjectsSection;

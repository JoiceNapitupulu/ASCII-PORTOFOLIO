"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  GitBranch,
  X,
} from "lucide-react";
import type { DesignBook } from "@/data/designBooks";
import { usePortfolio } from "@/components/providers/PortfolioProviders";
import { cn } from "@/lib/utils";

interface BookCarouselReadingModeProps {
  books: DesignBook[];
}

const BOOK_FILTERS = ["ALL", "UI/UX", "Graphic Design"] as const;
type BookFilter = (typeof BOOK_FILTERS)[number];

/**
 * BookCarouselReadingMode — Perspective-driven CSS 3D bookshelf inspired by
 * 21st.dev's `@aloksivastava1025/cue-3d-book-carousel-reading-mode`, styled in
 * Nadia's #1B1918 / #F7F2EB / #C1FE00 / #304598 palette.
 *
 * Books morph from edge-on printed spines on the flanks to full covers in the
 * center and open into a two-phase rise-and-swing reading spread.
 */
export function BookCarouselReadingMode({
  books,
}: BookCarouselReadingModeProps) {
  const { setScrollLocked } = usePortfolio();
  const [filter, setFilter] = useState<BookFilter>("ALL");
  const [activeIndex, setActiveIndex] = useState(0);
  const [readingOpen, setReadingOpen] = useState(false);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const dragStartRef = useRef<{ x: number; moved: boolean } | null>(null);

  const hasMultipleCategories = useMemo(
    () => new Set(books.map((b) => b.category)).size > 1,
    [books]
  );

  const visibleBooks = useMemo(() => {
    if (!hasMultipleCategories || filter === "ALL") return books;
    return books.filter((b) => b.category === filter);
  }, [books, filter, hasMultipleCategories]);

  const safeIdx = Math.min(activeIndex, Math.max(visibleBooks.length - 1, 0));
  const activeBook = visibleBooks[safeIdx] ?? visibleBooks[0];

  const handleFilterChange = (next: BookFilter) => {
    setFilter(next);
    setActiveIndex(0);
    setGalleryIdx(0);
  };

  const stepBook = (delta: number) => {
    const len = visibleBooks.length;
    if (len === 0) return;
    setActiveIndex((prev) => (prev + delta + len) % len);
    setGalleryIdx(0);
  };

  const openBook = (idx?: number) => {
    if (typeof idx === "number") setActiveIndex(idx);
    setGalleryIdx(0);
    setReadingOpen(true);
  };

  // Lock page & Lenis scrolling while Reading Mode spread is open
  useEffect(() => {
    setScrollLocked(readingOpen);
    if (readingOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      setScrollLocked(false);
      document.body.style.overflow = "";
    };
  }, [readingOpen, setScrollLocked]);

  // Keyboard navigation inside shelf & Reading Mode
  useEffect(() => {
    if (!readingOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setReadingOpen(false);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % visibleBooks.length);
        setGalleryIdx(0);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + visibleBooks.length) % visibleBooks.length
        );
        setGalleryIdx(0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [readingOpen, visibleBooks.length]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    dragStartRef.current = { x: e.clientX, moved: false };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragStartRef.current;
    if (!d || d.moved) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 36) {
      d.moved = true;
      stepBook(dx < 0 ? 1 : -1);
    }
  };

  const onPointerUp = () => {
    dragStartRef.current = null;
  };

  return (
    <div className="w-full">
      {/* Filter Pills (when multiple categories) or Category Header + Shelf Counter */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        {hasMultipleCategories ? (
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter design books"
          >
            {BOOK_FILTERS.map((tab) => {
              const count =
                tab === "ALL"
                  ? books.length
                  : books.filter((b) => b.category === tab).length;
              const selected = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleFilterChange(tab)}
                  className={cn(
                    "px-3.5 py-1.5 text-xs font-sans-clean uppercase tracking-wider border transition-colors cursor-pointer",
                    selected
                      ? "border-[#C1FE00] bg-[#C1FE00] text-[#1B1918] font-bold"
                      : "border-[#F7F2EB]/20 bg-[#242120] text-[#B8B2A9] hover:text-[#F7F2EB] hover:border-[#F7F2EB]/45"
                  )}
                >
                  {tab} [{String(count).padStart(2, "0")}]
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="bg-[#304598] px-3 py-1 font-editorial text-sm sm:text-base tracking-[-0.03em] text-[#F7F2EB]">
              UI/UX Case Studies [{String(books.length).padStart(2, "0")}]
            </span>
            <span className="hidden sm:inline font-sans-clean text-xs italic text-[#B8B2A9]">
              click centered book for reading mode
            </span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepBook(-1)}
            aria-label="Previous design book"
            className="grid h-9 w-9 place-items-center border border-[#F7F2EB]/25 bg-[#242120] text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[64px] text-center font-mono-tech text-xs text-[#F7F2EB]">
            {String(safeIdx + 1).padStart(2, "0")} /{" "}
            {String(visibleBooks.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => stepBook(1)}
            aria-label="Next design book"
            className="grid h-9 w-9 place-items-center border border-[#F7F2EB]/25 bg-[#242120] text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Perspective-Driven CSS 3D Bookshelf */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            stepBook(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            stepBook(-1);
          } else if (e.key === "Enter") {
            e.preventDefault();
            openBook(safeIdx);
          }
        }}
        tabIndex={0}
        role="region"
        aria-label="3D Design Bookshelf"
        className="relative w-full overflow-x-clip border border-[#F7F2EB]/15 bg-[#242120]/50 py-10 sm:py-14 px-4 select-none touch-pan-y outline-none focus-visible:border-[#C1FE00]"
      >
        <div
          className="relative mx-auto flex h-[320px] sm:h-[380px] w-full max-w-4xl items-center justify-center"
          style={{ perspective: "1450px" }}
        >
          {visibleBooks.map((book, idx) => {
            const len = visibleBooks.length;
            let offset = idx - safeIdx;
            if (len > 3) {
              if (offset > len / 2) offset -= len;
              if (offset < -len / 2) offset += len;
            }
            const absOffset = Math.abs(offset);
            const isHidden = absOffset > 3;
            const isCenter = offset === 0;

            // Morph spines on flanks into full cover at center
            const rotateY = isCenter
              ? -8
              : offset < 0
                ? Math.min(76, 58 + absOffset * 7)
                : Math.max(-76, -58 - absOffset * 7);

            const translateX = isCenter
              ? 0
              : offset * 108 + (offset > 0 ? 78 : -78);
            const translateZ = isCenter ? 75 : -absOffset * 48;
            const scale = isCenter ? 1 : Math.max(0.76, 0.92 - absOffset * 0.05);
            const zIndex = 40 - absOffset * 5;
            const opacity = isHidden ? 0 : Math.max(0.45, 1 - absOffset * 0.16);

            return (
              <button
                key={book.id}
                type="button"
                onClick={() => {
                  if (isCenter) openBook(idx);
                  else {
                    setActiveIndex(idx);
                    setGalleryIdx(0);
                  }
                }}
                aria-label={`${book.volume}: ${book.title}${
                  isCenter ? " — click to open reading mode" : ""
                }`}
                style={{
                  transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  transformStyle: "preserve-3d",
                  zIndex,
                  opacity,
                  visibility: isHidden ? "hidden" : "visible",
                }}
                className={cn(
                  "group absolute h-[280px] w-[200px] sm:h-[340px] sm:w-[242px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none",
                  isCenter ? "drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]" : ""
                )}
              >
                {/* 3D Left Spine Face */}
                <div
                  aria-hidden="true"
                  style={{
                    width: "44px",
                    transform: "rotateY(-90deg) translateZ(22px)",
                    backgroundColor: book.spineBg,
                    color: book.spineInk,
                  }}
                  className="absolute inset-y-0 -left-[22px] flex flex-col items-center justify-between border border-black/35 py-4 px-1"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: book.accentColor }}
                  />
                  <span
                    className="font-mono-tech text-[10px] font-bold tracking-[0.18em] uppercase whitespace-nowrap"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {book.title}
                  </span>
                  <span className="font-mono-tech text-[9px] opacity-80">
                    {book.volume.replace("VOL. ", "")}
                  </span>
                </div>

                {/* 3D Right Paper Page-Edge Face */}
                <div
                  aria-hidden="true"
                  style={{
                    width: "40px",
                    transform: "rotateY(90deg) translateZ(20px)",
                    backgroundImage:
                      "repeating-linear-gradient(to right, #f7f2eb 0px, #f7f2eb 2px, #d8d0c5 2px, #d8d0c5 4px)",
                  }}
                  className="absolute inset-y-1 -right-[20px] border-y border-r border-black/30"
                />

                {/* Front Book Cover Face */}
                <div
                  style={{
                    transform: "translateZ(22px)",
                    backgroundColor: book.spineBg,
                  }}
                  className={cn(
                    "relative h-full w-full overflow-hidden border-2 transition-colors",
                    isCenter
                      ? "border-[#C1FE00]"
                      : "border-[#F7F2EB]/25 group-hover:border-[#C1FE00]/75"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={book.coverImage}
                    alt={`${book.title} cover artwork`}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />

                  {/* Subtle spine crease & bottom editorial overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/45 to-transparent"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-3 text-left">
                    <span className="inline-block bg-[#304598] px-1.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-wider text-[#F7F2EB]">
                      {book.volume} · {book.category}
                    </span>
                    <p className="mt-1 font-sans-clean text-sm font-bold leading-tight text-white line-clamp-1">
                      {book.title}
                    </p>
                  </div>

                  {isCenter && (
                    <span className="absolute top-2.5 right-2.5 bg-[#C1FE00] px-2 py-0.5 font-mono-tech text-[9px] font-bold uppercase tracking-wider text-[#1B1918] opacity-95 group-hover:scale-105 transition-transform">
                      Read Book →
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Shelf Floor Shadow Line */}
        <div
          aria-hidden="true"
          className="mx-auto mt-2 h-px max-w-3xl bg-gradient-to-r from-transparent via-[#F7F2EB]/30 to-transparent"
        />

        {/* Active Book Quick Info & Open Reading Mode Strip */}
        {activeBook && (
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#F7F2EB]/12 pt-5">
            <div className="space-y-1 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tech uppercase tracking-wider text-[#C1FE00]">
                <span>{activeBook.volume}</span>
                <span className="text-[#F7F2EB]/35">·</span>
                <span>{activeBook.category}</span>
                <span className="text-[#F7F2EB]/35">·</span>
                <span className="text-[#F7F2EB]/80">
                  {activeBook.organization}
                </span>
              </div>
              <h4 className="font-editorial text-2xl sm:text-3xl text-white">
                {activeBook.title}
              </h4>
              <p className="font-sans-clean text-xs sm:text-sm italic text-[#F7F2EB]/80">
                {activeBook.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => openBook(safeIdx)}
              className="inline-flex items-center gap-2 bg-[#C1FE00] text-[#1B1918] px-4 py-2.5 text-xs font-sans-clean font-bold uppercase tracking-wider hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              <span>Open Reading Mode</span>
            </button>
          </div>
        )}
      </div>

      {/* Two-Phase Rise-and-Swing Reading Spread Mode */}
      <AnimatePresence>
        {readingOpen && activeBook && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-reading-title"
            data-lenis-prevent=""
            data-lenis-prevent-wheel=""
            data-lenis-prevent-touch=""
            onWheel={(e) => e.stopPropagation()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setReadingOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-xs p-3 sm:p-6 overscroll-contain"
          >
            <motion.div
              data-lenis-prevent=""
              data-lenis-prevent-wheel=""
              data-lenis-prevent-touch=""
              onWheel={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 40, rotateX: 16, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, rotateX: 8, scale: 0.96 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{ transformPerspective: 1400 }}
              className="relative flex w-full max-w-5xl max-h-[88vh] flex-col overflow-hidden border border-[#C1FE00]/80 bg-[#1B1918] shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
            >
              {/* Top Reading Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F7F2EB]/15 bg-[#242120] px-4 sm:px-6 py-3">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#C1FE00]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>
                    READING MODE // {activeBook.volume} — {activeBook.category}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepBook(-1)}
                    className="inline-flex items-center gap-1 border border-[#F7F2EB]/20 px-2.5 py-1 text-[10px] font-mono-tech uppercase text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepBook(1)}
                    className="inline-flex items-center gap-1 border border-[#F7F2EB]/20 px-2.5 py-1 text-[10px] font-mono-tech uppercase text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors cursor-pointer"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setReadingOpen(false)}
                    aria-label="Close reading mode"
                    className="inline-flex items-center gap-1 border border-[#F7F2EB]/30 bg-[#1B1918] px-2.5 py-1 text-[10px] font-mono-tech uppercase text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors cursor-pointer"
                  >
                    <span>ESC</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Two-Page Book Spread */}
              <div
                data-lenis-prevent=""
                data-lenis-prevent-wheel=""
                data-lenis-prevent-touch=""
                onWheel={(e) => e.stopPropagation()}
                className="grid flex-1 grid-cols-1 lg:grid-cols-12 overflow-y-auto overscroll-contain"
              >
                {/* Left Page: Artwork Folio */}
                <div className="lg:col-span-6 flex flex-col justify-between bg-[#141211] p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-[#F7F2EB]/15">
                  <div className="relative flex flex-1 items-center justify-center bg-[#1B1918] border border-[#F7F2EB]/10 p-3 min-h-[260px] sm:min-h-[360px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        activeBook.galleryImages[galleryIdx] ??
                        activeBook.coverImage
                      }
                      alt={`${activeBook.title} visual plate ${galleryIdx + 1}`}
                      className="max-h-[420px] w-auto max-w-full object-contain"
                    />
                  </div>

                  {/* Multi-screen thumbnail switcher when UI/UX book has multiple screens */}
                  {activeBook.galleryImages.length > 1 ? (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F7F2EB]/10">
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#B8B2A9]">
                        Plate 0{galleryIdx + 1} / 0
                        {activeBook.galleryImages.length}
                      </span>
                      <div className="flex gap-2">
                        {activeBook.galleryImages.map((src, i) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => setGalleryIdx(i)}
                            className={cn(
                              "h-12 w-12 overflow-hidden border transition-colors cursor-pointer",
                              galleryIdx === i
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
                  ) : (
                    <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#F7F2EB]/10 font-mono-tech text-[10px] uppercase tracking-wider text-[#B8B2A9]">
                      <span>FULL POSTER PLATE</span>
                      <span>{activeBook.year}</span>
                    </div>
                  )}
                </div>

                {/* Right Page: Cream Editorial Book Page */}
                <div className="lg:col-span-6 bg-[#F7F2EB] text-[#1B1918] p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-[#304598] px-2.5 py-0.5 text-[10px] font-sans-clean font-bold uppercase tracking-wider text-[#F7F2EB]">
                        {activeBook.category}
                      </span>
                      <span className="border border-[#1B1918]/25 px-2.5 py-0.5 text-[10px] font-mono-tech uppercase text-[#1B1918]/80">
                        {activeBook.organization}
                      </span>
                    </div>

                    <div>
                      <h3
                        id="book-reading-title"
                        className="font-editorial text-3xl sm:text-4xl leading-none tracking-tight text-[#1B1918]"
                      >
                        {activeBook.title}
                      </h3>
                      <p className="mt-1.5 font-sans-clean text-sm font-semibold text-[#304598]">
                        {activeBook.subtitle}
                      </p>
                      <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#1B1918]/65">
                        Role: {activeBook.role} · {activeBook.year}
                      </p>
                    </div>

                    <p className="font-sans-clean text-sm sm:text-[15px] leading-relaxed text-[#1B1918]/90 border-y border-[#1B1918]/15 py-4">
                      {activeBook.overview}
                    </p>

                    <div>
                      <h4 className="font-sans-clean text-xs font-bold uppercase tracking-[0.14em] text-[#FF1F9F] mb-3">
                        Key Highlights
                      </h4>
                      <ul className="space-y-2.5">
                        {activeBook.highlights.map((item) => (
                          <li
                            key={item.label}
                            className="font-sans-clean text-xs sm:text-sm leading-relaxed text-[#1B1918]/85"
                          >
                            <strong className="text-[#1B1918]">
                              {item.label}:
                            </strong>{" "}
                            {item.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#1B1918]/15 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {activeBook.tools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-[#1B1918]/25 bg-white/70 px-2.5 py-1 text-[11px] font-sans-clean font-medium text-[#1B1918]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {activeBook.githubUrl && (
                      <a
                        href={activeBook.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#1B1918] text-[#F7F2EB] px-3.5 py-2 text-xs font-sans-clean font-semibold uppercase tracking-wider hover:bg-[#304598] transition-colors"
                      >
                        <GitBranch className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default BookCarouselReadingMode;

"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Eye, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { GraphicDesignWork } from "@/data/designBooks";
import { usePortfolio } from "@/components/providers/PortfolioProviders";

export interface CardItem {
  imgUrl: string;
  alt?: string;
  title?: string;
  subtitle?: string;
  linkUrl?: string;
}

interface CardFanCarouselProps {
  cards: CardItem[];
  works?: GraphicDesignWork[];
}

const MAX_VISIBLE = 7;
const HALF = 3;

const FAN_POSITIONS = [
  { rot: -21, scale: 0.7756, x: -30, y: 7.3, zIndex: 1 },
  { rot: -14, scale: 0.8498, x: -22, y: 4.0, zIndex: 2 },
  { rot: -7, scale: 0.9346, x: -11, y: 1.3, zIndex: 3 },
  { rot: 0, scale: 1.0, x: 0, y: 0.0, zIndex: 10 },
  { rot: 7, scale: 0.9346, x: 11, y: 1.3, zIndex: 3 },
  { rot: 14, scale: 0.8498, x: 22, y: 4.0, zIndex: 2 },
  { rot: 21, scale: 0.7756, x: 30, y: 7.3, zIndex: 1 },
];

function getResponsiveMultiplier(width: number) {
  if (width < 480) return 0.21;
  if (width < 640) return 0.34;
  if (width < 768) return 0.5;
  if (width < 1024) return 0.75;
  return 1.0;
}

function getHeightMultiplier(width: number) {
  let idealPx: number;
  if (width < 480) idealPx = 22 * 16;
  else if (width < 640) idealPx = 26 * 16;
  else if (width < 768) idealPx = 28 * 16;
  else if (width < 1024) idealPx = 34 * 16;
  else idealPx = 38 * 16;

  const available = window.innerHeight * 0.7;
  if (available >= idealPx) return 1;
  return available / idealPx;
}

function getSlotConfig(totalCards: number, slot: number) {
  if (totalCards >= MAX_VISIBLE) return FAN_POSITIONS[slot];
  const mid = (totalCards - 1) / 2;
  const distance = mid > 0 ? (slot - mid) / mid : 0;
  const absDistance = Math.abs(distance);
  const maxSpreadX = Math.min(30, (totalCards - 1) * 7.2);
  const maxRot = Math.min(21, (totalCards - 1) * 5);
  return {
    rot: distance * maxRot,
    scale: 1.0 - 0.14 * absDistance * absDistance,
    x: distance * maxSpreadX,
    y: absDistance * absDistance * 5.2,
    zIndex: 10 - Math.round(Math.abs(slot - mid)),
  };
}

const ARROW_CLASSES =
  "relative flex items-center justify-center rounded-full border border-[#F7F2EB]/25 bg-[#242120]/90 text-[#F7F2EB] cursor-pointer shrink-0 z-30 outline-none shadow-[0_4px_20px_rgba(0,0,0,0.45)] hover:border-[#C1FE00] hover:text-[#C1FE00] active:opacity-75 transition-colors duration-200";

/**
 * CardFanCarousel — 21st.dev (@aayush-duhan/card-fan-carousel, ID 14896)
 * powered by GSAP with elastic arc entrance, interactive hover spread,
 * circular pagination, and a Graphic Design Lightbox viewer.
 */
export default function CardFanCarousel({
  cards,
  works,
}: CardFanCarouselProps) {
  const { setScrollLocked } = usePortfolio();
  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  const hasEntered = useRef(false);
  const directionRef = useRef<"left" | "right" | null>(null);
  const prevVisible = useRef<Set<number>>(new Set());

  const totalCards = cards.length;
  const needsPagination = totalCards > MAX_VISIBLE;
  const [centerIndex, setCenterIndex] = useState(
    needsPagination ? HALF : totalCards >> 1
  );
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const getVisibleMap = useCallback(
    (center: number) => {
      const map = new Map<number, number>();
      if (!needsPagination) {
        cards.forEach((_, i) => map.set(i, i));
        return map;
      }
      for (let slot = 0; slot < MAX_VISIBLE; slot++) {
        map.set(
          (((center + slot - HALF) % totalCards) + totalCards) % totalCards,
          slot
        );
      }
      return map;
    },
    [totalCards, needsPagination, cards]
  );

  const cycle = useCallback(
    (direction: "left" | "right") => {
      if (isAnimating.current || !needsPagination) return;
      isAnimating.current = true;
      directionRef.current = direction;
      setCenterIndex((prev) =>
        direction === "right"
          ? (prev + 1) % totalCards
          : (prev - 1 + totalCards) % totalCards
      );
    },
    [totalCards, needsPagination]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !totalCards) return;

    const cardElements = Array.from(
      container.querySelectorAll<HTMLElement>(".fan-card")
    );
    if (!cardElements.length) return;

    const visibleMap = getVisibleMap(centerIndex);
    const previouslyVisible = prevVisible.current;
    const direction = directionRef.current;
    const isFirstMount = !hasEntered.current;
    const multiplier = getResponsiveMultiplier(window.innerWidth);
    const hMult = getHeightMultiplier(window.innerWidth);
    const slotCount = needsPagination ? MAX_VISIBLE : totalCards;
    const config = (slot: number) => getSlotConfig(slotCount, slot);

    if (isFirstMount) isAnimating.current = true;

    let completedCount = 0;
    const visibleCount = visibleMap.size;
    const onCardDone = () => {
      if (++completedCount >= visibleCount) {
        isAnimating.current = false;
        if (isFirstMount) hasEntered.current = true;
      }
    };

    cardElements.forEach((card, cardIndex) => {
      const slot = visibleMap.get(cardIndex);
      const wasVisible = previouslyVisible.has(cardIndex);

      if (slot !== undefined) {
        const { x, y, rot, scale, zIndex } = config(slot);
        const target = {
          x: `${x * multiplier}rem`,
          y: `${y * hMult}rem`,
          rotation: rot,
          scale,
          opacity: 1,
          zIndex,
        };

        if (isFirstMount) {
          gsap.set(card, {
            x: 0,
            y: `${12 * hMult}rem`,
            rotation: 0,
            scale: 0.5,
            opacity: 0,
          });
          gsap.to(card, {
            ...target,
            duration: 1.1,
            ease: "elastic.out(1.05,.78)",
            delay: 0.12 + slot * 0.05,
            onComplete: onCardDone,
          });
        } else if (!wasVisible) {
          const enterX = direction === "right" ? 40 : -40;
          gsap.set(card, {
            x: `${enterX}rem`,
            y: `${y * hMult}rem`,
            rotation: direction === "right" ? 30 : -30,
            scale: 0.5,
            opacity: 0,
          });
          gsap.to(card, {
            ...target,
            duration: 0.55,
            ease: "power2.out",
            onComplete: onCardDone,
          });
        } else {
          gsap.to(card, {
            ...target,
            duration: 0.48,
            ease: "power2.out",
            onComplete: onCardDone,
          });
        }
      } else if (wasVisible) {
        const exitX = direction === "right" ? -40 : 40;
        gsap.to(card, {
          x: `${exitX}rem`,
          opacity: 0,
          scale: 0.5,
          rotation: direction === "right" ? -30 : 30,
          duration: 0.38,
          ease: "power2.in",
          zIndex: 0,
        });
      } else if (isFirstMount) {
        gsap.set(card, { opacity: 0, scale: 0.3, x: 0, y: 0, zIndex: 0 });
      }
    });

    prevVisible.current = new Set(visibleMap.keys());

    const visibleEntries: { el: HTMLElement; slot: number }[] = [];
    cardElements.forEach((el, i) => {
      const slot = visibleMap.get(i);
      if (slot !== undefined) visibleEntries.push({ el, slot });
    });
    visibleEntries.sort((a, b) => a.slot - b.slot);

    let activeSlot: number | null = null;
    let leaveTimer: ReturnType<typeof setTimeout> | null = null;
    const centerSlot = (visibleEntries.length - 1) / 2;

    const updateHoverLayout = (hoveredSlot: number | null) => {
      const mult = getResponsiveMultiplier(window.innerWidth);
      const hM = getHeightMultiplier(window.innerWidth);

      visibleEntries.forEach(({ el, slot }) => {
        const base = config(slot);
        let targetX = base.x * mult;
        let targetY = base.y * hM;
        let targetRot = base.rot;
        let targetScale = base.scale;
        let delay = 0;

        if (hoveredSlot !== null) {
          const distance = Math.abs(slot - hoveredSlot);
          delay = distance * 0.02;

          if (slot === hoveredSlot) {
            targetY -= 2.5 * hM;
            targetScale *= 1.08;
          } else {
            const normalized =
              centerSlot > 0 ? (slot - centerSlot) / centerSlot : 0;
            const pushStrength =
              (visibleEntries.length <= 4 ? 4.5 : 8) *
              (1 - Math.abs(normalized)) *
              (1 + 0.2 * Math.max(0, 3 - distance));

            if (slot < hoveredSlot) {
              targetX -= pushStrength * mult;
              targetRot -= 3 / (distance + 1);
            } else {
              targetX += pushStrength * mult;
              targetRot += 3 / (distance + 1);
            }

            if (slot === visibleEntries.length - 1 && hoveredSlot < centerSlot)
              targetY -= 1 * hM;
            if (slot === 0 && hoveredSlot > centerSlot) targetY -= 1 * hM;
          }
        } else {
          delay = Math.abs(slot - centerSlot) * 0.02;
        }

        gsap.to(el, {
          x: `${targetX}rem`,
          y: `${targetY}rem`,
          rotation: targetRot,
          scale: targetScale,
          duration: 0.48,
          delay,
          ease: "elastic.out(1,.75)",
          overwrite: "auto",
        });
        gsap.set(el, { zIndex: hoveredSlot === slot ? 20 : base.zIndex });
      });
    };

    const enterHandlers = visibleEntries.map(({ el, slot }) => {
      const handler = () => {
        if (isAnimating.current) return;
        if (leaveTimer) {
          clearTimeout(leaveTimer);
          leaveTimer = null;
        }
        if (activeSlot !== slot) {
          activeSlot = slot;
          updateHoverLayout(slot);
        }
      };
      el.addEventListener("mouseenter", handler);
      return { el, handler };
    });

    const onMouseLeave = () => {
      if (isAnimating.current) return;
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => {
        activeSlot = null;
        updateHoverLayout(null);
      }, 50);
    };
    container.addEventListener("mouseleave", onMouseLeave);

    const onResize = () => {
      if (!isAnimating.current) updateHoverLayout(activeSlot);
    };
    window.addEventListener("resize", onResize);

    return () => {
      enterHandlers.forEach(({ el, handler }) =>
        el.removeEventListener("mouseenter", handler)
      );
      container.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      if (leaveTimer) clearTimeout(leaveTimer);
    };
  }, [centerIndex, totalCards, getVisibleMap, needsPagination]);

  // Lock page & Lenis scroll while Lightbox is open
  useEffect(() => {
    const open = lightboxIndex !== null;
    setScrollLocked(open);
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      setScrollLocked(false);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, setScrollLocked]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % totalCards
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + totalCards) % totalCards
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, totalCards]);

  if (!totalCards) return null;

  const displayIndex = hoveredIndex ?? centerIndex;
  const activeWork = works?.[displayIndex];
  const activeCard = cards[displayIndex];
  const modalWork = lightboxIndex !== null ? works?.[lightboxIndex] : null;
  const modalCard = lightboxIndex !== null ? cards[lightboxIndex] : null;

  return (
    <div className="flex flex-col items-center w-full py-2 md:py-6 px-2 sm:px-6 relative z-20 overflow-x-clip">
      <div className="flex items-center justify-center w-full max-w-[90rem]">
        <div
          ref={containerRef}
          onMouseLeave={() => setHoveredIndex(null)}
          className="fan-layout flex relative justify-center items-center w-full max-w-[80rem]"
        >
          {cards.map((card, index) => (
            <button
              key={`${card.imgUrl}-${index}`}
              type="button"
              onClick={() => setLightboxIndex(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onFocus={() => setHoveredIndex(index)}
              aria-label={`Inspect ${card.title || card.alt || `Design ${index + 1}`}`}
              className="fan-card group block cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#C1FE00]"
            >
              <div className="relative w-full h-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.imgUrl}
                  loading="lazy"
                  alt={card.alt || card.title || `Graphic design ${index + 1}`}
                  className="absolute inset-0 w-full h-full object-cover z-10"
                  draggable={false}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-2.5 opacity-90 group-hover:opacity-100 transition-opacity">
                  {card.title && (
                    <p className="font-sans-clean text-[11px] sm:text-xs font-bold text-[#F7F2EB] line-clamp-1">
                      {card.title}
                    </p>
                  )}
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] uppercase tracking-wider text-[#C1FE00]">
                    <Eye className="h-2.5 w-2.5" />
                    <span>Inspect</span>
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Centered Poster Caption */}
      <div className="mt-6 sm:mt-4 text-center px-4 relative z-30">
        <p className="font-editorial text-2xl sm:text-3xl text-white">
          {activeWork?.title || activeCard?.title}
        </p>
        {(activeWork?.subtitle || activeCard?.subtitle) && (
          <p className="mt-0.5 font-sans-clean text-xs sm:text-sm italic text-[#B8B2A9]">
            {activeWork?.subtitle || activeCard?.subtitle} · Click any card to view full poster
          </p>
        )}
      </div>

      {/* Circular Single-Card Pagination Controls */}
      {needsPagination && (
        <div className="flex flex-wrap items-center justify-center gap-4 mt-5 z-30">
          <button
            type="button"
            className={`${ARROW_CLASSES} w-10 h-10 md:w-11 md:h-11`}
            onClick={() => cycle("left")}
            aria-label="Previous graphic design"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {cards.map((c, i) => (
              <span
                key={c.imgUrl + i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === centerIndex
                    ? "bg-[#C1FE00] scale-[1.35]"
                    : "bg-[#F7F2EB]/20"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            className={`${ARROW_CLASSES} w-10 h-10 md:w-11 md:h-11`}
            onClick={() => cycle("right")}
            aria-label="Next graphic design"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Graphic Design Full Poster Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && modalCard && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="graphic-lightbox-title"
            data-lenis-prevent=""
            data-lenis-prevent-wheel=""
            data-lenis-prevent-touch=""
            onWheel={(e) => e.stopPropagation()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/82 backdrop-blur-xs p-3 sm:p-6 overscroll-contain"
          >
            <motion.div
              data-lenis-prevent=""
              data-lenis-prevent-wheel=""
              data-lenis-prevent-touch=""
              onWheel={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl max-h-[88vh] flex-col overflow-hidden border border-[#C1FE00]/80 bg-[#1B1918] shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
            >
              {/* Top Toolbar */}
              <div className="flex items-center justify-between gap-2 border-b border-[#F7F2EB]/15 bg-[#242120] px-4 sm:px-6 py-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#C1FE00] whitespace-nowrap">
                  <span className="hidden sm:inline">GRAPHIC DESIGN // </span>
                  <span className="sm:hidden">POSTER // </span>
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(totalCards).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous poster"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + totalCards) % totalCards
                      )
                    }
                    className="inline-flex items-center gap-1 border border-[#F7F2EB]/20 px-2.5 py-1 text-[10px] font-mono-tech uppercase text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Next poster"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % totalCards)
                    }
                    className="inline-flex items-center gap-1 border border-[#F7F2EB]/20 px-2.5 py-1 text-[10px] font-mono-tech uppercase text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors cursor-pointer"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close graphic design viewer"
                    className="inline-flex items-center gap-1 border border-[#F7F2EB]/30 bg-[#1B1918] px-2.5 py-1 text-[10px] font-mono-tech uppercase text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors cursor-pointer"
                  >
                    <span>ESC</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Scrollable Split View */}
              <div
                data-lenis-prevent=""
                data-lenis-prevent-wheel=""
                data-lenis-prevent-touch=""
                onWheel={(e) => e.stopPropagation()}
                className="grid flex-1 grid-cols-1 lg:grid-cols-12 overflow-y-auto overscroll-contain"
              >
                <div className="lg:col-span-7 flex items-center justify-center bg-[#141211] p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#F7F2EB]/15">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={modalCard.imgUrl}
                    alt={modalWork?.title || modalCard.alt || "Poster"}
                    className="max-h-[68vh] w-auto max-w-full object-contain"
                  />
                </div>

                <div className="lg:col-span-5 bg-[#F7F2EB] text-[#1B1918] p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-[#304598] px-2.5 py-0.5 text-[10px] font-sans-clean font-bold uppercase tracking-wider text-[#F7F2EB]">
                        Graphic Design
                      </span>
                      {modalWork?.organization && (
                        <span className="border border-[#1B1918]/25 px-2.5 py-0.5 text-[10px] font-mono-tech uppercase text-[#1B1918]/80">
                          {modalWork.organization} · {modalWork.year}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3
                        id="graphic-lightbox-title"
                        className="font-editorial text-3xl sm:text-4xl leading-none tracking-tight text-[#1B1918]"
                      >
                        {modalWork?.title || modalCard.title}
                      </h3>
                      {(modalWork?.subtitle || modalCard.subtitle) && (
                        <p className="mt-1.5 font-sans-clean text-sm font-semibold text-[#304598]">
                          {modalWork?.subtitle || modalCard.subtitle}
                        </p>
                      )}
                    </div>

                    {modalWork?.overview && (
                      <p className="font-sans-clean text-sm leading-relaxed text-[#1B1918]/90 border-y border-[#1B1918]/15 py-4">
                        {modalWork.overview}
                      </p>
                    )}

                    {modalWork?.highlights && (
                      <div>
                        <h4 className="font-sans-clean text-xs font-bold uppercase tracking-[0.14em] text-[#FF1F9F] mb-2.5">
                          Key Highlights
                        </h4>
                        <ul className="space-y-2">
                          {modalWork.highlights.map((h) => (
                            <li
                              key={h.label}
                              className="font-sans-clean text-xs sm:text-sm leading-relaxed text-[#1B1918]/85"
                            >
                              <strong className="text-[#1B1918]">
                                {h.label}:
                              </strong>{" "}
                              {h.text}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {modalWork?.tools && (
                    <div className="pt-4 border-t border-[#1B1918]/15 flex flex-wrap gap-1.5">
                      {modalWork.tools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-[#1B1918]/25 bg-white/70 px-2.5 py-1 text-[11px] font-sans-clean font-medium text-[#1B1918]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

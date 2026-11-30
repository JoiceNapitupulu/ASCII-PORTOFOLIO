"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  BlueAsciiSwirl,
  LimeStarburst,
} from "@/components/ascii/NadiaOrnaments";

/**
 * ContactFooter — Faithfully mirrors Nadia's "#contact" finale: two neon-lime
 * (#C1FE00) starbursts flanking a rectangular "Let's Connect. click to see"
 * card with hot-pink (#FF1F9F) pixel typography & cobalt (#304598) ASCII swirl.
 */
export function ContactFooter() {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const links = [
    {
      label: "GitHub",
      value: PROFILE.handle,
      href: PROFILE.github,
    },
    {
      label: "LinkedIn",
      value: "Joice Anastasya Napitupulu",
      href: PROFILE.linkedin,
    },
    {
      label: "Website",
      value: "joicenapitupulu.my.id",
      href: PROFILE.website,
    },
    {
      label: "Phone / WhatsApp",
      value: PROFILE.phone,
      href: `tel:${PROFILE.phone.replace(/\s+/g, "")}`,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative bg-[#1B1918] pt-20 pb-28 sm:pt-28 sm:pb-36 overflow-x-clip"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Centered Starburst + "Let's Connect." Card */}
        <div className="relative mx-auto max-w-[460px] py-10 flex items-center justify-center">
          {/* Left Starburst */}
          <LimeStarburst className="absolute -left-12 sm:-left-28 -top-6 sm:-top-10 w-44 h-44 sm:w-64 sm:h-64" />
          {/* Right Starburst */}
          <LimeStarburst className="absolute -right-10 sm:-right-24 -bottom-10 sm:-bottom-14 w-44 h-44 sm:w-64 sm:h-64" />

          {/* Interactive Rectangular Card (0px radius matching Nadia) */}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="group relative z-10 w-full bg-[#F7F2EB] text-[#1B1918] p-6 sm:p-8 text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#C1FE00] cursor-pointer overflow-hidden"
          >
            {/* Subtle paper gradient & cobalt ASCII swirl */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                background:
                  "radial-gradient(circle at 20% 20%, rgba(255,31,159,0.22), transparent 52%), radial-gradient(circle at 80% 30%, rgba(48,69,152,0.16), transparent 60%)",
              }}
              aria-hidden="true"
            />
            <div className="pointer-events-none relative flex justify-end mb-2">
              <BlueAsciiSwirl />
            </div>

            <div className="relative z-10 flex items-end justify-between gap-4 pt-2">
              <span className="font-pixel text-2xl sm:text-4xl leading-[0.95] text-[#FF1F9F] tracking-tight">
                Let&apos;s
                <br />
                Connect.
              </span>
              <span className="font-sans-clean text-xs sm:text-sm font-medium text-[#1B1918] underline decoration-[#304598] underline-offset-4 group-hover:text-[#304598]">
                {expanded ? "hide details" : "click to see"}
              </span>
            </div>
          </button>
        </div>

        {/* Expandable Direct Contact Drawer */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 mx-auto mt-10 max-w-3xl border border-[#C1FE00]/70 bg-[#242120] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#F7F2EB]/14">
                <div>
                  <p className="font-sans-clean text-xs uppercase tracking-[0.16em] text-[#C1FE00] font-semibold">
                    Direct Transmission
                  </p>
                  <p className="mt-1 font-sans-clean text-sm text-[#F7F2EB]/85">
                    Open for software engineering, system analysis, and UI/UX
                    internships or collaborations.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 bg-[#C1FE00] text-[#1B1918] px-4 py-2 font-sans-clean text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email Joice</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 bg-[#304598] text-[#F7F2EB] px-4 py-2 font-sans-clean text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{PROFILE.email}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {links.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex flex-col justify-between border border-[#F7F2EB]/15 bg-[#1B1918] p-3.5 hover:border-[#C1FE00] transition-colors"
                  >
                    <div className="flex items-center justify-between text-[11px] font-sans-clean text-[#B8B2A9]">
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C1FE00] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <span className="mt-2 font-sans-clean text-sm font-semibold text-[#F7F2EB] break-words">
                      {item.value}
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </footer>
  );
}

export default ContactFooter;

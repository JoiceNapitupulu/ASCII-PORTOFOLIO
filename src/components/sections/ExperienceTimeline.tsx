"use client";

import React from "react";
import { PROFILE } from "@/data/profile";
import { WhiteAsciiScroll } from "@/components/ascii/NadiaOrnaments";

const ACTIVITY_GRID = [
  {
    period: "Jul 2026 – Aug 2026",
    title: "PPATK — HR Bureau (BERMAKNA)",
    roles: [
      "Fullstack Developer & Business Process Intern",
      "Laravel 14-Table PostgreSQL Portal",
      "27 BPMN Workflows (Bizagi)",
    ],
  },
  {
    period: "Sep 2025 – Feb 2026",
    title: "Google Student Ambassador",
    roles: [
      "Top 100 of 800 Nationwide",
      "2 Interactive AI Workshops (120+ Students)",
      "NotebookLM & Gemini Advocacy",
    ],
  },
  {
    period: "2026",
    title: "INVENTION Udayana University",
    roles: [
      "Finalist — Web Design Competition",
      "Project Leader & Frontend Dev (PartyUp!)",
      "99 Lighthouse · 90.7 SUS Grade A",
    ],
  },
  {
    period: "Oct 2026 – Present",
    title: "KPU IT Del 2026 (MPM KM)",
    roles: [
      "Head of Multimedia, PR & Publication",
      "Led 5 Cross-Disciplinary Members",
      "Visual Branding & Debate Publicity",
    ],
  },
  {
    period: "Jan 2026 – Present",
    title: "HIMSI IT Del",
    roles: [
      "Multimedia Division Member",
      "Digital Graphics & Promotional Video",
      "Brand Identity Consistency",
    ],
  },
  {
    period: "Dec 2025 – Present",
    title: "Del Programming Club",
    roles: [
      "Secretary",
      "Administrative Operations & Schedules",
      "Technical Workshop Documentation",
    ],
  },
] as const;

/**
 * ExperienceTimeline — Mirrors Nadia's centered "All Activity" 3-column × 2-row
 * borderless grid with #C1FE00 neon-lime titles and #F7F2EB cream roles.
 */
export function ExperienceTimeline() {
  return (
    <section
      id="activity"
      className="relative bg-[#1B1918] py-16 sm:py-24 overflow-x-clip"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="relative text-center mb-12 sm:mb-14">
          <h2 className="font-sans-clean text-2xl sm:text-[26px] font-bold text-[#F7F2EB]">
            All Activity
          </h2>
          <div className="hidden md:block absolute -top-6 right-0 opacity-65">
            <WhiteAsciiScroll />
          </div>
        </div>

        {/* 3-Column × 2-Row Borderless Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {ACTIVITY_GRID.map((entry) => (
            <article key={entry.title} className="space-y-1.5">
              <p className="font-sans-clean text-sm text-[#F7F2EB]/75">
                {entry.period}
              </p>
              <h3 className="font-sans-clean text-xl font-bold text-[#C1FE00] leading-snug">
                {entry.title}
              </h3>
              <ul className="space-y-0.5 pt-0.5">
                {entry.roles.map((role) => (
                  <li
                    key={role}
                    className="font-sans-clean text-base sm:text-[17px] leading-snug text-[#F7F2EB]"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Compact Certifications Row */}
        <div className="mt-16 pt-10 border-t border-[#F7F2EB]/12">
          <h3 className="text-center font-sans-clean text-lg font-bold text-[#F7F2EB] mb-6">
            Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROFILE.certifications.map((cert) => (
              <div
                key={cert.title}
                className="border border-[#F7F2EB]/14 bg-[#242120]/70 px-4 py-3"
              >
                <p className="font-sans-clean text-sm font-semibold text-[#F7F2EB] leading-snug">
                  {cert.title}
                </p>
                <p className="mt-1 font-sans-clean text-xs text-[#C1FE00]">
                  {cert.issuer} · {cert.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceTimeline;

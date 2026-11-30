"use client";

import React from "react";
import { WhiteAsciiScroll } from "@/components/ascii/NadiaOrnaments";

const SPEC_ROWS = [
  {
    label: "Language",
    value: "Indonesian (Native), English (Proficient)",
    italic: false,
  },
  {
    label: "Current Education",
    value: "Bachelor of Information Systems at Institut Teknologi Del (GPA 3.40 / 4.00)",
    italic: false,
  },
  {
    label: "Current Activity",
    value:
      "Head of Multimedia KPU IT Del 2026 · HIMSI Multimedia Division · Secretary at Del Programming Club",
    italic: false,
  },
  {
    label: "Tech Stack",
    value:
      "PHP, TypeScript, JavaScript, SQL (T-SQL, PostgreSQL), Java, Dart, Python, C, Laravel 11, Next.js 16, React 19, Tailwind CSS v4, Flutter",
    italic: true,
  },
  {
    label: "Core Skills",
    value:
      "Fullstack Web Development, 3NF Relational Database Design, System Analysis (SyRS, UML, DFD), BPMN Modeling, UI/UX Prototyping & Usability Testing",
    italic: false,
  },
] as const;

const SOFTWARE_TOOLS = [
  "Figma",
  "PostgreSQL",
  "SQL Server (SSMS)",
  "Bizagi BPMN",
  "Maze",
  "GitHub",
  "Vercel",
  "VS Code",
  "Canva",
];

/**
 * AboutBentoSection — Faithfully mirrors Nadia's `#profile` section:
 * Inter bio with #C1FE00 bold highlights, 5-row borderless two-column Spec Grid,
 * and centered #304598 Cobalt Blue Software container bordered in #C1FE00.
 */
export function AboutBentoSection() {
  return (
    <section
      id="about"
      className="relative bg-[#1B1918] py-16 sm:py-24 overflow-x-clip"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-16">
        {/* Highlighted Bio Statement (exact Nadia Inter + #C1FE00 highlight style) */}
        <div className="max-w-4xl">
          <p className="font-sans-clean text-xl sm:text-2xl lg:text-[26px] leading-[1.35] text-[#F7F2EB]">
            Hi, I&apos;m Joice! I&apos;m an Information Systems undergraduate at{" "}
            <span className="font-bold text-[#C1FE00]">
              Institut Teknologi Del
            </span>{" "}
            who bridges{" "}
            <span className="font-bold text-[#C1FE00]">
              Fullstack Web Development
            </span>
            ,{" "}
            <span className="font-bold text-[#C1FE00]">
              Database &amp; System Architecture
            </span>
            , and{" "}
            <span className="font-bold text-[#C1FE00]">UI/UX Design</span>. I
            modernize legacy workflows into scalable applications (
            <span className="italic">
              Laravel 11, Next.js 16, React 19, PostgreSQL &amp; MS SQL Server
            </span>
            ) and validate interfaces in{" "}
            <span className="italic">Figma &amp; Maze</span> — backed by
            internship experience at{" "}
            <span className="font-bold text-[#C1FE00]">PPATK</span> and national
            recognition as a{" "}
            <span className="font-bold text-[#C1FE00]">
              Top 100 Google Student Ambassador
            </span>
            .
          </p>
        </div>

        {/* 5-Row Two-Column Spec Grid (Nadia layout) */}
        <div className="space-y-6 sm:space-y-7 max-w-4xl">
          {SPEC_ROWS.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
            >
              <div className="md:col-span-4 font-sans-clean text-xl sm:text-2xl font-bold text-[#F7F2EB] leading-tight">
                {row.label}
              </div>
              <div
                className={`md:col-span-8 font-sans-clean text-lg sm:text-2xl text-[#F7F2EB]/95 leading-[1.2] ${
                  row.italic ? "italic" : ""
                }`}
              >
                {row.value}
              </div>
            </div>
          ))}
        </div>

        {/* Nadia's Signature Cobalt Blue (#304598) Software Container */}
        <div className="relative pt-4">
          <div className="mx-auto max-w-3xl bg-[#304598] border-2 border-[#C1FE00] px-6 py-7 sm:px-10 sm:py-8">
            <h2 className="text-center font-sans-clean text-lg sm:text-xl font-bold text-white mb-6">
              Software &amp; Modeling
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {SOFTWARE_TOOLS.map((tool) => (
                <div
                  key={tool}
                  className="px-3.5 py-2 bg-[#1B1918]/85 border border-[#F7F2EB]/25 text-center font-sans-clean text-xs sm:text-sm font-medium text-[#F7F2EB] hover:border-[#C1FE00] hover:text-[#C1FE00] transition-colors"
                >
                  {tool}
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block absolute -bottom-10 right-0 opacity-75">
            <WhiteAsciiScroll />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutBentoSection;

"use client";

import React from "react";

const PINK_CLOUD_ART = [
  "          ..::;;##::..              ..::;;##::..          ",
  "      ..::;;######@@##::..      ..::;;##@@######::..      ",
  "   .::;;####@@@@@@@@####::..  ..::####@@@@@@@@####;;::.   ",
  " .::;;####@@@@@@##@@####;;::::;;####@@##@@@@@@####;;::.   ",
  "::;;####@@@@##::..::##@@########@@##::..::##@@@@####;;::  ",
  " ::;;####@@##:.    .::############::.    .:##@@####;;::   ",
  "   ::;;####::.       .::########::.       .::####;;::     ",
  "     ..::::.           .::####::.           .::::..       ",
].join("\n");

const WHITE_SCROLL_ART = [
  "        ..::;;@@##::..        ",
  "     .::##@@@@@@@@##::.     ",
  "   .::##@@##::..::##@@##::. ",
  "  ::##@@::.        .::@@##::",
  "  ::##@@::.  ..::.. .::@@##:",
  "   .::##@@##::::::##@@##::. ",
  "     .::##@@@@@@@@##::.     ",
  "        ..::;;;;::..        ",
].join("\n");

const BLUE_SWIRL_ART = [
  "         ..::;;######;;::..           ",
  "      .::##@@@@@@@@@@@@@@##::.        ",
  "    .::##@@@@##::::::##@@@@##::.      ",
  "   ::##@@##:.          .:##@@##::     ",
  "  ::##@@::    ..::::..    ::@@##::    ",
  "  ::##@@::   .::####::.   ::@@##::    ",
  "   ::##@@##:.  .:##:.  .:##@@##::     ",
  "    .::##@@@@##::::::##@@@@##::.      ",
  "      ..::##@@@@@@@@@@@@##::..        ",
].join("\n");

/**
 * PinkAsciiCloud — Nadia-style dotted hot-pink (#FF1F9F) ASCII cloud ornament.
 */
export function PinkAsciiCloud({ className = "" }: { className?: string }) {
  return (
    <pre
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono-tech text-[9px] sm:text-[11px] leading-[1.05] tracking-[0.06em] text-[#FF1F9F] whitespace-pre ${className}`}
    >
      {PINK_CLOUD_ART}
    </pre>
  );
}

/**
 * WhiteAsciiScroll — Subtle dotted cream (#F7F2EB) ASCII flourish.
 */
export function WhiteAsciiScroll({ className = "" }: { className?: string }) {
  return (
    <pre
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono-tech text-[8px] sm:text-[10px] leading-[1.05] tracking-[0.05em] text-[#F7F2EB]/70 whitespace-pre ${className}`}
    >
      {WHITE_SCROLL_ART}
    </pre>
  );
}

/**
 * BlueAsciiSwirl — Cobalt (#304598) dotted ASCII swirl inside the Let's Connect card.
 */
export function BlueAsciiSwirl({ className = "" }: { className?: string }) {
  return (
    <pre
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono-tech text-[8px] sm:text-[10px] leading-[1.05] tracking-[0.05em] text-[#304598]/85 whitespace-pre ${className}`}
    >
      {BLUE_SWIRL_ART}
    </pre>
  );
}

/**
 * LimeStarburst — Nadia's jagged 12-point Y2K starburst polygon in #C1FE00.
 */
export function LimeStarburst({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <polygon
        fill="#C1FE00"
        points="110,4 128,64 176,18 152,78 214,68 164,106 216,138 158,142 192,196 134,162 128,216 102,164 62,212 72,152 14,174 56,126 4,104 60,90 22,36 82,66 78,10 102,60"
      />
    </svg>
  );
}

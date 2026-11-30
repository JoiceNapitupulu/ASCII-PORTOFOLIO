import type { Metadata } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Silkscreen,
} from "next/font/google";
import "./globals.css";
import { PortfolioProviders } from "@/components/providers/PortfolioProviders";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joice Anastasya Napitupulu — Fullstack Engineer & UI/UX Designer",
  description:
    "Portfolio of Joice Anastasya Napitupulu — Information Systems undergraduate at Institut Teknologi Del, Fullstack Developer (Laravel, Next.js, PostgreSQL), Business Process Analyst, and UI/UX Designer.",
  keywords: [
    "Joice Anastasya Napitupulu",
    "Fullstack Developer",
    "UI/UX Designer",
    "System Analyst",
    "Institut Teknologi Del",
    "Next.js Portfolio",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${silkscreen.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <PortfolioProviders>{children}</PortfolioProviders>
      </body>
    </html>
  );
}

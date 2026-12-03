"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Lock, RotateCw } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SITE } from "@/lib/site";

/**
 * Real screenshots of the ISPmanager 6 customer panel on isp.xosting.net (a demo
 * account with one site): the desktop layout in a browser window, the mobile
 * layout in a phone. ISPmanager only ships English and Russian, so the ru locale
 * shows the Russian panel and every other locale the English one.
 *
 *  - below md: the phone alone (what a visitor on a phone gets in the panel)
 *  - md and up: the browser window; from lg the phone stands in front of it
 */
const SHOTS = {
  desktop: { width: 2880, height: 1800 },
  mobile: { width: 780, height: 1688 },
} as const;

const PANEL_BG = "#edf2fc"; // ISPmanager page background, sampled from the screenshots
const ease = [0.16, 1, 0.3, 1] as const;

export function IspPanel() {
  const t = useTranslations("Hero.panel");
  const lang = useLocale() === "ru" ? "ru" : "en";

  return (
    <figure className="relative">
      {/* Desktop: browser window */}
      <div className="gradient-border relative hidden overflow-hidden rounded-[28px] bg-ink-900/80 shadow-[0_40px_120px_-30px_rgb(37_99_235/0.45)] backdrop-blur-xl md:block">
        <BrowserBar status={t("status")} />
        <Image
          src={`/panel/desktop-${lang}.webp`}
          width={SHOTS.desktop.width}
          height={SHOTS.desktop.height}
          alt={t("alt")}
          priority
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="h-auto w-full"
        />
      </div>

      {/* Phone: on its own below md, in front of the browser from lg */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 1, ease }}
        className="mx-auto w-[min(78vw,300px)] md:hidden lg:absolute lg:-bottom-12 lg:-right-4 lg:mx-0 lg:block lg:w-[210px] xl:-right-14 xl:w-[230px]"
      >
        <Phone lang={lang} alt={t("alt")} />
      </motion.div>

      <figcaption className="sr-only">{t("alt")}</figcaption>
    </figure>
  );
}

function BrowserBar({ status }: { status: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-3">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
      </div>
      <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-white/55">
        <Lock className="h-3 w-3 shrink-0 text-emerald-400" aria-hidden="true" />
        <span className="truncate">
          {SITE.panelHost}
          <span className="text-white/30">:1500/ispmgr</span>
        </span>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-emerald-400" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
        {status}
      </div>
    </div>
  );
}

/**
 * A modern phone drawn in CSS, sized by its width: every inner measure is in cqw
 * (percent of the phone's width), so it looks the same at 210 px and at 300 px.
 * The screen is 390 x 844 (an iPhone's CSS viewport): status bar, the panel as
 * Safari shows it, and Safari's address bar at the bottom.
 */
function Phone({ lang, alt }: { lang: "en" | "ru"; alt: string }) {
  return (
    // the outer box is the size container, so cqw below resolves against the phone's width
    <div style={{ containerType: "inline-size" }}>
    <div className="relative rounded-[16cqw] bg-[#0b0d12] p-[3.2cqw] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.8),0_30px_80px_-40px_rgb(37_99_235/0.6)] ring-1 ring-white/15">
      {/* side buttons */}
      <span aria-hidden="true" className="absolute -left-[1.1cqw] top-[22%] h-[9%] w-[1.1cqw] rounded-l bg-[#1d212b]" />
      <span aria-hidden="true" className="absolute -left-[1.1cqw] top-[33%] h-[9%] w-[1.1cqw] rounded-l bg-[#1d212b]" />
      <span aria-hidden="true" className="absolute -right-[1.1cqw] top-[27%] h-[14%] w-[1.1cqw] rounded-r bg-[#1d212b]" />

      <div
        className="relative flex aspect-[390/844] flex-col overflow-hidden rounded-[13cqw]"
        style={{ backgroundColor: PANEL_BG }}
      >
        <StatusBar />
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <Image
            src={`/panel/mobile-${lang}.webp`}
            width={SHOTS.mobile.width}
            height={SHOTS.mobile.height}
            alt={alt}
            sizes="300px"
            className="absolute inset-x-0 top-0 h-auto w-full"
          />
        </div>
        <SafariBar />
      </div>
    </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[13cqw] shrink-0 items-center justify-between px-[8cqw] pt-[1.5cqw] font-semibold text-[#111827]"
      style={{ fontSize: "4cqw" }}
    >
      <span>9:41</span>
      {/* Dynamic Island */}
      <span className="absolute left-1/2 top-[2.6cqw] h-[8.4cqw] w-[30cqw] -translate-x-1/2 rounded-full bg-[#0b0d12]" />
      <span className="flex items-center gap-[1.4cqw]">
        {/* signal */}
        <svg viewBox="0 0 18 12" className="h-[3cqw] w-auto" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="0.8" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
          <rect x="10" y="3" width="3" height="9" rx="0.8" />
          <rect x="15" y="0" width="3" height="12" rx="0.8" />
        </svg>
        {/* wi-fi */}
        <svg viewBox="0 0 16 12" className="h-[3cqw] w-auto" fill="currentColor">
          <path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.2-1.2A10.6 10.6 0 0 0 8 .5 10.6 10.6 0 0 0 .5 3.5l1.2 1.2A8.9 8.9 0 0 1 8 2.2Zm0 3.4c1.5 0 2.9.6 3.9 1.5l1.2-1.2A7.3 7.3 0 0 0 8 3.9c-2 0-3.8.8-5.1 2L4.1 7.1A5.6 5.6 0 0 1 8 5.6Zm0 3.4c.6 0 1.2.2 1.6.6L8 11.5 6.4 9.6c.4-.4 1-.6 1.6-.6Z" />
        </svg>
        {/* battery */}
        <svg viewBox="0 0 27 13" className="h-[3.2cqw] w-auto">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="17" height="9" rx="2" fill="currentColor" />
          <path d="M25 4.5v4a2 2 0 0 0 0-4Z" fill="currentColor" opacity="0.5" />
        </svg>
      </span>
    </div>
  );
}

function SafariBar() {
  return (
    <div
      aria-hidden="true"
      className="relative shrink-0 border-t border-black/[0.06] bg-white/85 px-[4cqw] pb-[6.5cqw] pt-[2.6cqw] backdrop-blur"
    >
      <div
        className="flex h-[10.5cqw] items-center justify-center gap-[1.6cqw] rounded-[3.4cqw] bg-[#e7e9ef] text-[#111827]"
        style={{ fontSize: "3.9cqw" }}
      >
        <Lock className="h-[3.2cqw] w-[3.2cqw]" strokeWidth={2.2} />
        <span>{SITE.panelHost}</span>
        <RotateCw className="absolute right-[8cqw] h-[3.6cqw] w-[3.6cqw] text-[#4b5563]" strokeWidth={2.2} />
      </div>
      {/* home indicator */}
      <span className="absolute bottom-[1.8cqw] left-1/2 h-[1.3cqw] w-[36cqw] -translate-x-1/2 rounded-full bg-[#111827]" />
    </div>
  );
}

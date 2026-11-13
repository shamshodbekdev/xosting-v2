"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Archive,
  ChevronDown,
  ChevronRight,
  Clock,
  Database,
  FolderOpen,
  Globe,
  Lock,
  Mail,
  MoreVertical,
  Network,
  PieChart,
  Search,
  Settings,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { BrandMark } from "../icons/BrandMark";

/**
 * ISPmanager 6 is only shipped in English and Russian, so the panel UI mirrors
 * the real product: Russian for the ru locale, English everywhere else.
 */
const UI = {
  en: {
    home: "Home",
    nav: ["Dashboard", "Sites", "WordPress", "Databases", "Mail", "SSL certificates", "DNS management", "Backup copies", "File manager", "CRON jobs"],
    tiles: ["Create a site", "Create a WordPress site", "Open phpMyAdmin", "Create database", "Create mailbox", "Create a DNS domain"],
    resources: "Server resources",
    software: "Server software",
    system: "System information",
    collapsed: ["Access log", "Background tasks", "Active sessions"],
    disk: "Disk",
    os: "OS",
    version: "Version",
    uptime: "Uptime",
    days: "48 days",
  },
  ru: {
    home: "Главная",
    nav: ["Панель", "Сайты", "WordPress", "Базы данных", "Почта", "SSL-сертификаты", "Управление DNS", "Резервные копии", "Менеджер файлов", "CRON-задания"],
    tiles: ["Создать сайт", "Создать сайт WordPress", "Открыть phpMyAdmin", "Создать базу данных", "Создать почтовый ящик", "Создать DNS-домен"],
    resources: "Ресурсы сервера",
    software: "Программное обеспечение",
    system: "Информация о системе",
    collapsed: ["Журнал посещений", "Фоновые задачи", "Активные сеансы"],
    disk: "Диск",
    os: "ОС",
    version: "Версия",
    uptime: "Время работы",
    days: "48 дней",
  },
} as const;

type NavIcon = LucideIcon | "wordpress";
const NAV_ICONS: NavIcon[] = [PieChart, Globe, "wordpress", Database, Mail, Lock, Network, Archive, FolderOpen, Clock];
const TILE_ICONS: NavIcon[] = [Globe, "wordpress", Database, Database, Mail, Network];
const SECTION_BREAKS = new Set([3, 7]); // divider lines between nav groups, as in the real sidebar

const SOFTWARE = [
  { name: "Nginx", version: "1.26" },
  { name: "PHP", version: "8.3" },
  { name: "MySQL", version: "8.0" },
  { name: "PostgreSQL", version: "16" },
  { name: "Node.js", version: "20 LTS" },
  { name: "Python", version: "3.12" },
];

const ease = [0.16, 1, 0.3, 1] as const;

function Glyph({ icon, className }: { icon: NavIcon; className?: string }) {
  if (icon === "wordpress") return <BrandMark slug="wordpress" tone="current" className={className} />;
  const Icon = icon;
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}

export function IspPanel() {
  const t = useTranslations("Hero.panel");
  const ui = UI[useLocale() === "ru" ? "ru" : "en"];

  return (
    <figure className="gradient-border relative overflow-hidden rounded-[20px] bg-ink-900/80 shadow-[0_40px_120px_-30px_rgb(37_99_235/0.45)] backdrop-blur-xl sm:rounded-[28px]">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3 sm:px-5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-white/55">
          <Lock className="h-3 w-3 shrink-0 text-emerald-400" aria-hidden="true" />
          <span className="truncate">{SITE.panelHost}</span>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 md:flex">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          {t("status")}
        </div>
      </div>

      {SITE.panelScreenshot ? (
        <Image
          src={SITE.panelScreenshot.src}
          width={SITE.panelScreenshot.width}
          height={SITE.panelScreenshot.height}
          alt={t("alt")}
          priority
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="h-auto w-full"
        />
      ) : (
        <PanelReplica ui={ui} />
      )}

      <figcaption className="sr-only">{t("alt")}</figcaption>
    </figure>
  );
}

function PanelReplica({ ui }: { ui: (typeof UI)[keyof typeof UI] }) {
  return (
    <div aria-hidden="true" className="flex bg-[#eef1f8] text-left text-[#1f2937] antialiased">
      {/* Sidebar */}
      <aside className="hidden w-48 shrink-0 flex-col px-3 py-4 md:flex lg:w-52">
        <div className="flex items-center gap-1 px-1.5 text-[19px] font-semibold tracking-tight text-[#1a1f36]">
          <span className="text-[#4f6bed]">{"//"}</span>ispmanager
        </div>
        <div className="mt-4 flex gap-2 px-1">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d5dbea] bg-white/60">
            <Search className="h-3.5 w-3.5 text-[#4b5563]" />
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e2e7f3]">
            <Wrench className="h-3.5 w-3.5 text-[#4b5563]" />
          </span>
        </div>
        <ul className="mt-4 flex flex-col text-[12.5px]">
          {ui.nav.map((label, i) => (
            <li key={label}>
              {SECTION_BREAKS.has(i) && <div className="my-1.5 h-px bg-[#dde2ee]" />}
              <div
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2 py-[7px]",
                  i === 0 ? "bg-white font-medium shadow-sm shadow-[#c9d1e6]/50" : "text-[#374151]",
                )}
              >
                <Glyph icon={NAV_ICONS[i]} className="h-[15px] w-[15px] shrink-0 text-[#4b5563]" />
                <span className="truncate">{label}</span>
              </div>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main */}
      <div className="min-w-0 flex-1 p-2.5 sm:p-4 md:pl-1">
        <div className="mb-2 flex">
          <span className="flex h-7 items-center rounded-t-lg bg-white px-3">
            <PieChart className="h-3.5 w-3.5 text-[#4b5563]" strokeWidth={1.6} />
          </span>
        </div>
        <div className="flex items-center justify-between rounded-xl rounded-tl-none bg-white px-4 py-3 sm:px-5 sm:py-4">
          <span className="text-lg font-medium text-[#111827] sm:text-xl">{ui.home}</span>
          <span className="flex items-center gap-3 text-[#4b5563]">
            <Settings className="h-4 w-4" strokeWidth={1.6} />
            <MoreVertical className="h-4 w-4" strokeWidth={1.6} />
          </span>
        </div>

        {/* Quick actions */}
        <div className="relative mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {ui.tiles.map((label, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.06, duration: 0.5, ease }}
              className={cn(
                "flex h-[76px] flex-col justify-between rounded-xl bg-white p-3 text-[12px] leading-snug sm:h-[88px]",
                i >= 4 && "hidden sm:flex",
              )}
            >
              <span className="line-clamp-2">{label}</span>
              <Glyph icon={TILE_ICONS[i]} className="h-4 w-4 self-end text-[#374151]" />
            </motion.div>
          ))}
          <span className="absolute -right-1 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow lg:flex">
            <ChevronRight className="h-3.5 w-3.5 text-[#4b5563]" />
          </span>
        </div>

        {/* Info blocks */}
        <div className="mt-2.5 grid gap-2.5 md:grid-cols-3">
          <Widget title={ui.resources}>
            <Meter label="CPU" value={12} delay={1.2} />
            <Meter label="RAM" value={34} delay={1.3} />
            <Meter label={ui.disk} value={21} delay={1.4} />
          </Widget>

          <Widget title={ui.software} className="hidden sm:block">
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11.5px]">
              {SOFTWARE.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-2">
                  <span className="truncate text-[#374151]">{s.name}</span>
                  <span className="shrink-0 font-mono text-[10.5px] text-[#6b7280]">{s.version}</span>
                </li>
              ))}
            </ul>
          </Widget>

          <Widget title={ui.system} className="hidden md:block">
            <dl className="grid gap-1.5 text-[11.5px]">
              {[
                [ui.os, "AlmaLinux 9"],
                [ui.version, "ispmanager 6"],
                [ui.uptime, ui.days],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-2">
                  <dt className="text-[#6b7280]">{k}</dt>
                  <dd className="truncate font-medium text-[#374151]">{v}</dd>
                </div>
              ))}
              <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600">
                <ShieldCheck className="h-3.5 w-3.5" /> SSL · Let&apos;s Encrypt
              </div>
            </dl>
          </Widget>

          {ui.collapsed.map((label, i) => (
            <div
              key={label}
              className={cn(
                "flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-[13px] font-medium text-[#111827]",
                i > 0 && "hidden md:flex",
              )}
            >
              <ChevronDown className="h-3.5 w-3.5 -rotate-90 text-[#6b7280]" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Widget({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl bg-white p-4", className)}>
      <div className="mb-3 flex items-center gap-2 text-[13px] font-medium text-[#111827]">
        <ChevronDown className="h-3.5 w-3.5 text-[#6b7280]" />
        {title}
      </div>
      {children}
    </div>
  );
}

function Meter({ label, value, delay }: { label: string; value: number; delay: number }) {
  return (
    <div className="mb-2.5 last:mb-0">
      <div className="mb-1 flex justify-between text-[11px] text-[#6b7280]">
        <span>{label}</span>
        <span className="font-mono text-[#374151]">{value}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[#e5e9f4]">
        <motion.div
          className="h-full rounded-full bg-[#4f6bed]"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ delay, duration: 1.2, ease }}
        />
      </div>
    </div>
  );
}

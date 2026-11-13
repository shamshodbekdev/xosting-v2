import { ArrowRight, Check, Clock, Headset, LayoutDashboard, Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import type { BrandSlug } from "@/lib/brand-icons";
import { SITE } from "@/lib/site";
import { BrandMark } from "../icons/BrandMark";
import { TelegramIcon } from "../icons/Telegram";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { BotCodeWindow } from "./BotCodeWindow";

const RUNTIMES: { key: "python" | "node" | "php"; slug: BrandSlug; libs: string }[] = [
  { key: "python", slug: "python", libs: "aiogram · pyTelegramBotAPI (telebot)" },
  { key: "node", slug: "nodedotjs", libs: "Telegraf · node-telegram-bot-api" },
  { key: "php", slug: "php", libs: "Webhook · Laravel · Telegram Bot SDK" },
];

const PERKS = [
  { key: "uptime", icon: Clock },
  { key: "webhook", icon: Lock },
  { key: "panel", icon: LayoutDashboard },
  { key: "support", icon: Headset },
] as const;

export function TelegramBots() {
  const t = useTranslations("TelegramBots");

  return (
    <section id="telegram-bots" aria-labelledby="bots-title" className="relative overflow-hidden py-20 sm:py-28">
      {/* Telegram-blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/4 -z-10 h-[520px] w-[520px] rounded-full bg-[#26A5E4]/15 blur-[120px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-8">
        <Reveal>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#26A5E4]/25 bg-[#26A5E4]/10 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#5cc0f0]">
            <TelegramIcon className="h-3.5 w-3.5" />
            {t("eyebrow")}
          </p>
          <h2
            id="bots-title"
            className="text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl md:text-5xl"
          >
            {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/60 md:text-lg">{t("subtitle")}</p>

          <ul className="mt-8 flex flex-col gap-3">
            {RUNTIMES.map(({ key, slug, libs }) => (
              <li
                key={key}
                className="glass flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-300 hover:border-brand-500/30"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <BrandMark slug={slug} className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 font-medium text-white">
                    {t(`runtimes.${key}`)}
                    <Check className="h-4 w-4 text-emerald-400" aria-label={t("supported")} />
                  </div>
                  <div className="truncate font-mono text-xs text-white/45 sm:text-[13px]">{libs}</div>
                </div>
              </li>
            ))}
          </ul>

          <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {PERKS.map(({ key, icon: Icon }) => (
              <li key={key} className="flex items-start gap-2.5 text-sm text-white/65">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#5cc0f0]" aria-hidden="true" />
                {t(`perks.${key}`)}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#pricing" size="lg" className="w-full sm:w-auto">
              {t("cta")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href={SITE.support.url} variant="secondary" size="lg" className="w-full sm:w-auto" external>
              <TelegramIcon className="h-4 w-4" />
              {t("ask")}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative min-w-0">
          <BotCodeWindow reply={t("reply")} tabsLabel={t("tabsLabel")} status={t("status")} />

          {/* Telegram chat preview */}
          <div className="relative z-10 mx-auto -mt-8 w-[88%] max-w-sm rounded-2xl border border-white/10 bg-ink-800/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl sm:absolute sm:-bottom-10 sm:-right-4 sm:mt-0 sm:w-72 lg:-right-8">
            <div className="flex items-center gap-2.5 border-b border-white/[0.06] pb-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#2AABEE] to-[#229ED9] text-white">
                <TelegramIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-white">{t("botName")}</div>
                <div className="text-[11px] text-[#5cc0f0]">{t("botStatus")}</div>
              </div>
            </div>
            <div className="mt-3 flex flex-col gap-2 text-[13px]">
              <span className="self-end rounded-2xl rounded-br-md bg-[#2B5278] px-3 py-1.5 font-mono text-white">/start</span>
              <span className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-white/[0.08] px-3 py-1.5 text-white/90">
                {t("reply")}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

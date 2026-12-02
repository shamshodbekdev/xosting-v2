"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Crown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { orderUrl } from "@/lib/site";
import { cn, formatPrice } from "@/lib/utils";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type Billing = "monthly" | "yearly";

const PLANS = [
  { key: "start", name: "Start", monthly: 12000 },
  { key: "business", name: "Business", monthly: 29000, popular: true },
  { key: "premium", name: "Premium", monthly: 59000 },
  { key: "ultimate", name: "Ultimate", monthly: 99000 },
] as const;

const YEARLY_DISCOUNT = 0.2;

export function Pricing() {
  const t = useTranslations("Pricing");
  const tc = useTranslations("Common");
  const locale = useLocale();
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative py-20 sm:py-28">
      {/* soft spotlight behind the cards */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-[500px] max-w-4xl rounded-full bg-brand-600/15 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="pricing-title"
          eyebrow={t("eyebrow")}
          title={
            <>
              {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
            </>
          }
          subtitle={t("subtitle")}
        />

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <div role="radiogroup" aria-label={`${t("monthly")} / ${t("yearly")}`} className="glass relative inline-flex rounded-full p-1">
            {(["monthly", "yearly"] as const).map((b) => (
              <button
                key={b}
                type="button"
                role="radio"
                aria-checked={billing === b}
                onClick={() => setBilling(b)}
                className={cn(
                  "relative z-10 flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 sm:px-6",
                  billing === b ? "text-white" : "text-white/55 hover:text-white/80",
                )}
              >
                {billing === b && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-brand-500 to-brand-600 shadow-[0_6px_20px_-4px_rgb(59_130_246/0.7)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {t(b)}
                {b === "yearly" && (
                  <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                    {t("save")}
                  </span>
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan, i) => {
            const popular = "popular" in plan && plan.popular;
            const perMonth = billing === "yearly" ? plan.monthly * (1 - YEARLY_DISCOUNT) : plan.monthly;
            const features = t.raw(`plans.${plan.key}.features`) as string[];

            return (
              <Reveal as="li" key={plan.key} delay={i * 0.08} className="h-full">
                <div
                  className={cn(
                    "group relative flex h-full flex-col rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5",
                    popular
                      ? "gradient-border bg-gradient-to-b from-brand-500/[0.14] via-ink-900/80 to-ink-900/80 shadow-[0_30px_80px_-30px_rgb(59_130_246/0.6)] backdrop-blur-xl"
                      : "glass hover:border-brand-500/30",
                  )}
                >
                  {popular && (
                    <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-brand-500 to-cyan-glow px-3.5 py-1 text-xs font-semibold text-white shadow-lg shadow-brand-500/40">
                      <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("popular")}
                    </span>
                  )}

                  <h3 className="text-lg font-semibold tracking-tight text-white">{plan.name}</h3>
                  <p className="mt-1.5 min-h-[2.75rem] text-sm leading-relaxed text-white/60">
                    {t(`plans.${plan.key}.description`)}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <div className="relative h-11 overflow-hidden">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={billing}
                          initial={{ y: billing === "yearly" ? 28 : -28, opacity: 0, filter: "blur(4px)" }}
                          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                          exit={{ y: billing === "yearly" ? -28 : 28, opacity: 0, filter: "blur(4px)" }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className="block text-4xl font-semibold tabular-nums tracking-tight text-white"
                        >
                          {formatPrice(perMonth)}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <span className="text-sm text-white/60">
                      {tc("currency")} {tc("perMonth")}
                    </span>
                  </div>
                  <p className="mt-1 h-5 text-xs text-white/60">
                    {billing === "yearly"
                      ? t("billedYearly", { total: formatPrice(perMonth * 12) })
                      : t("billedMonthly")}
                  </p>

                  <ButtonLink
                    href={orderUrl(locale, { plan: plan.key, cycle: billing })}
                    variant={popular ? "primary" : "secondary"}
                    className="mt-6 w-full"
                  >
                    {t("choose")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                  </ButtonLink>

                  <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                  <ul className="space-y-3.5 text-sm">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-white/70">
                        <span
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                            popular ? "bg-brand-500/25 text-brand-300" : "bg-white/[0.06] text-white/70",
                          )}
                        >
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

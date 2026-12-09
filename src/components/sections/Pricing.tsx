"use client";

import { useState } from "react";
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

        <Reveal className="mt-10 flex justify-center">
          <div role="radiogroup" aria-label={`${t("monthly")} / ${t("yearly")}`} className="glass relative inline-flex rounded-full p-1">
            {(["monthly", "yearly"] as const).map((b) => (
              <button
                key={b}
                type="button"
                role="radio"
                aria-checked={billing === b}
                onClick={() => setBilling(b)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-150 sm:px-6",
                  billing === b ? "bg-brand-600 text-white" : "text-fg-subtle hover:text-fg",
                )}
              >
                {t(b)}
                {b === "yearly" && (
                  <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", billing === b ? "bg-white/20 text-white" : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300")}>
                    {t("save")}
                  </span>
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan) => {
            const popular = "popular" in plan && plan.popular;
            const perMonth = billing === "yearly" ? plan.monthly * (1 - YEARLY_DISCOUNT) : plan.monthly;
            const features = t.raw(`plans.${plan.key}.features`) as string[];

            return (
              <Reveal as="li" key={plan.key} className="h-full">
                <div
                  className={cn(
                    "group relative flex h-full flex-col rounded-3xl p-7 transition-colors duration-150",
                    popular
                      ? "border-2 border-brand-500 bg-ink-800 shadow-[0_20px_50px_-25px_rgb(37_99_235/0.45)]"
                      : "glass hover:border-brand-500/40",
                  )}
                >
                  {popular && (
                    <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-600 px-3.5 py-1 text-xs font-semibold text-white">
                      <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("popular")}
                    </span>
                  )}

                  <h3 className="text-lg font-semibold tracking-tight text-fg">{plan.name}</h3>
                  <p className="mt-1.5 min-h-[2.75rem] text-sm leading-relaxed text-fg-subtle">
                    {t(`plans.${plan.key}.description`)}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="block text-4xl font-semibold tabular-nums tracking-tight text-fg">
                      {formatPrice(perMonth)}
                    </span>
                    <span className="text-sm text-fg-subtle">
                      {tc("currency")} {tc("perMonth")}
                    </span>
                  </div>
                  <p className="mt-1 h-5 text-xs text-fg-subtle">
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

                  <div className="my-7 h-px bg-line" />

                  <ul className="space-y-3.5 text-sm">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-fg-subtle">
                        <span
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                            popular ? "bg-brand-500/15 text-brand-400" : "bg-card-strong text-fg-subtle",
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

import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "../ui/Button";
import { DomainSearch } from "./DomainSearch";
import { IspPanel } from "./IspPanel";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-[calc(var(--nav-height)+3.5rem)] sm:pt-[calc(var(--nav-height)+5rem)]">
      {/* static colour wash (gradients only: no blur filter, nothing moves) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40%_45%_at_15%_10%,rgb(59_130_246/0.16),transparent_70%),radial-gradient(35%_40%_at_85%_5%,rgb(168_85_247/0.14),transparent_70%),radial-gradient(40%_35%_at_60%_55%,rgb(251_191_36/0.10),transparent_70%)] dark:bg-[radial-gradient(40%_45%_at_15%_10%,rgb(59_130_246/0.22),transparent_70%),radial-gradient(35%_40%_at_85%_5%,rgb(168_85_247/0.18),transparent_70%),radial-gradient(40%_35%_at_60%_55%,rgb(34_211_238/0.08),transparent_70%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-grid opacity-60 mask-fade-y" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <a
            href="#features"
            className="group mb-7 inline-flex animate-fade-up items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 py-1 pl-1 pr-3.5 text-xs font-medium text-emerald-900 shadow-sm transition-colors hover:bg-emerald-100 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200 sm:text-sm"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              <Sparkles className="h-3 w-3" />
              {t("badgeTag")}
            </span>
            {t("badge")}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1
            id="hero-title"
            className="animate-rise text-balance text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.04em] text-fg sm:text-6xl md:text-7xl"
          >
            <span>{t("title")}</span>
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient">{t("titleHighlight")}</span>
          </h1>

          <p className="mt-6 max-w-2xl animate-fade-up text-pretty text-base leading-relaxed text-fg-subtle [animation-delay:80ms] sm:text-lg md:text-xl">
            {t("subtitle")}
          </p>

          <div className="mt-10 w-full max-w-2xl animate-fade-up [animation-delay:160ms]">
            <DomainSearch />
          </div>

          <div className="mt-8 flex w-full animate-fade-up flex-col items-center justify-center gap-3 [animation-delay:240ms] sm:w-auto sm:flex-row">
            <ButtonLink href="#pricing" size="lg" className="w-full sm:w-auto">
              {t("ctaPrimary")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="#features" variant="secondary" size="lg" className="w-full sm:w-auto">
              {t("ctaSecondary")}
            </ButtonLink>
          </div>

          <ul className="mt-8 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-fg-subtle [animation-delay:320ms]">
            {(["ssl", "migration", "setup"] as const).map((k) => (
              <li key={k} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {t(`perks.${k}`)}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl animate-rise [animation-delay:200ms] sm:mt-20 lg:mb-14">
          <IspPanel />
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "../ui/Button";
import { DomainSearch } from "./DomainSearch";
import { IspPanel } from "./IspPanel";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-[calc(var(--nav-height)+3.5rem)] sm:pt-[calc(var(--nav-height)+5rem)]">
      {/* one static, very soft wash of colour at the top; nothing moves */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgb(59_130_246/0.10),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <a
            href="#features"
            className="group mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-card py-1 pl-1 pr-3.5 text-xs font-medium text-fg-muted transition-colors hover:border-line-strong hover:bg-card-strong sm:text-sm"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              <Sparkles className="h-3 w-3" />
              {t("badgeTag")}
            </span>
            {t("badge")}
            <ArrowRight className="h-3.5 w-3.5 text-fg-subtle transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1
            id="hero-title"
            className="text-balance text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.04em] text-fg sm:text-6xl md:text-7xl"
          >
            <span>{t("title")}</span>
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient">{t("titleHighlight")}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-fg-subtle sm:text-lg md:text-xl">
            {t("subtitle")}
          </p>

          <div className="mt-10 w-full max-w-2xl">
            <DomainSearch />
          </div>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="#pricing" size="lg" className="w-full sm:w-auto">
              {t("ctaPrimary")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="#features" variant="secondary" size="lg" className="w-full sm:w-auto">
              {t("ctaSecondary")}
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-fg-subtle">
            {(["ssl", "migration", "setup"] as const).map((k) => (
              <li key={k} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {t(`perks.${k}`)}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl sm:mt-20 lg:mb-14">
          <IspPanel />
        </div>
      </div>
    </section>
  );
}

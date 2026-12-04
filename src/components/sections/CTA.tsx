import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SITE, authLink } from "@/lib/site";
import { TelegramIcon } from "../icons/Telegram";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function CTA() {
  const t = useTranslations("CTA");
  const locale = useLocale();

  return (
    <section aria-labelledby="cta-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="gradient-border relative isolate overflow-hidden rounded-[32px] bg-ink-900 px-6 py-16 text-center sm:px-12 sm:py-24">
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <div className="absolute -left-20 -top-24 h-80 w-80 animate-aurora-1 rounded-full bg-brand-600/40 blur-[90px]" />
              <div className="absolute -bottom-24 -right-16 h-80 w-80 animate-aurora-2 rounded-full bg-cyan-glow/25 blur-[90px]" />
              <div className="absolute left-1/2 top-1/2 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 animate-aurora-3 rounded-full bg-violet-glow/20 blur-[100px]" />
              <div className="absolute inset-0 bg-grid mask-fade-y opacity-60" />
            </div>

            <h2 id="cta-title" className="mx-auto max-w-3xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl md:text-6xl">
              <span className="text-gradient-soft">{t("title")}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/60 sm:text-lg">
              {t("subtitle")}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href={authLink(locale, "register")} size="lg" className="w-full sm:w-auto">
                {t("primary")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href={SITE.support.url} external variant="secondary" size="lg" className="w-full sm:w-auto">
                <TelegramIcon className="h-4 w-4" />
                {t("secondary")}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

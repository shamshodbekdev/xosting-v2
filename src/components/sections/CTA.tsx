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
          <div className="relative overflow-hidden rounded-[32px] border border-line bg-ink-900 px-6 py-16 text-center sm:px-12 sm:py-24">

            <h2 id="cta-title" className="mx-auto max-w-3xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-fg sm:text-5xl md:text-6xl">
              <span>{t("title")}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-fg-subtle sm:text-lg">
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

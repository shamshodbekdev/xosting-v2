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
          {/* a dark band in both themes: the one strong contrast near the end of the page */}
          <div
            data-theme="dark"
            className="relative isolate overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#0b1220_0%,#1e1b4b_55%,#0c4a6e_100%)] px-6 py-16 text-center text-fg shadow-[0_30px_80px_-30px_rgb(30_27_75/0.6)] sm:px-12 sm:py-24"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(45%_60%_at_10%_0%,rgb(59_130_246/0.35),transparent_70%),radial-gradient(40%_60%_at_95%_100%,rgb(236_72_153/0.25),transparent_70%)]"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-40 mask-fade-y" />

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

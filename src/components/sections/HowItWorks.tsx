import { ArrowRight, MessageCircle, Rocket, UserPlus, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "../ui/Button";
import { OpenChatButton } from "../ui/OpenChatButton";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const ICONS = [UserPlus, Wallet, Rocket] as const;

type Step = { title: string; description: string };

export function HowItWorks() {
  const t = useTranslations("HowItWorks");
  const steps = t.raw("steps") as Step[];

  return (
    <section id="how" aria-labelledby="how-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="how-title"
          eyebrow={t("eyebrow")}
          title={
            <>
              {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
            </>
          }
          subtitle={t("subtitle")}
        />

        <ol className="relative mt-14 grid gap-4 sm:mt-16 md:grid-cols-3 lg:gap-6">
          {/* the line joining the steps */}
          <span
            aria-hidden="true"
            className="absolute left-[16.6%] right-[16.6%] top-10 hidden h-px bg-gradient-to-r from-brand-500/0 via-brand-400/40 to-brand-500/0 md:block"
          />
          {steps.map((step, i) => {
            const Icon = ICONS[i] ?? Rocket;
            return (
              <Reveal as="li" key={step.title} delay={i * 0.1} className="relative">
                <div className="glass flex h-full flex-col items-center rounded-3xl px-6 pb-8 pt-6 text-center">
                  <span className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/25 to-cyan-glow/10 text-brand-200 shadow-lg shadow-brand-900/40">
                    <Icon className="h-8 w-8" aria-hidden="true" />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-glow text-sm font-semibold text-white ring-4 ring-ink-950">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-6 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-white/65">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal delay={0.2} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="#pricing" size="lg" className="w-full sm:w-auto">
            {t("cta")}
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <OpenChatButton className="w-full sm:w-auto">
            <MessageCircle className="h-4 w-4" />
            {t("help")}
          </OpenChatButton>
        </Reveal>
      </div>
    </section>
  );
}

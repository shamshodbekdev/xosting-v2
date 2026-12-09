import { ArrowRight, MessageCircle, Rocket, UserPlus, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "../ui/Button";
import { OpenChatButton } from "../ui/OpenChatButton";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const ICONS = [UserPlus, Wallet, Rocket] as const;
/** one colour per step: sign up, pay, launch */
const TONES = [
  { tile: "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300", badge: "bg-sky-700 text-white" },
  { tile: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300", badge: "bg-amber-400 text-amber-950" },
  { tile: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300", badge: "bg-emerald-700 text-white" },
] as const;

type Step = { title: string; description: string };

export function HowItWorks() {
  const t = useTranslations("HowItWorks");
  const steps = t.raw("steps") as Step[];

  return (
    <section id="how" aria-labelledby="how-title" className="relative border-y border-line bg-ink-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="how-title"
          accent="amber"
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
            className="absolute left-[16.6%] right-[16.6%] top-16 hidden border-t-2 border-dashed border-line-strong md:block"
          />
          {steps.map((step, i) => {
            const Icon = ICONS[i] ?? Rocket;
            const tone = TONES[i] ?? TONES[0];
            return (
              <Reveal as="li" key={step.title} delay={i * 120} className="relative">
                <div className="glass group flex h-full flex-col items-center rounded-3xl px-6 pb-8 pt-6 text-center transition-transform duration-300 hover:-translate-y-1">
                  <span className={`relative flex h-20 w-20 items-center justify-center rounded-3xl transition-transform duration-300 group-hover:scale-105 ${tone.tile}`}>
                    <Icon className="h-8 w-8" aria-hidden="true" />
                    <span className={`absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold ring-4 ring-ink-800 ${tone.badge}`}>
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-6 text-lg font-semibold text-fg">{step.title}</h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-fg-subtle">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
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

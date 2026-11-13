import { DatabaseBackup, LayoutDashboard, MapPin, MoveRight, ShieldCheck, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SpotlightCard } from "../ui/SpotlightCard";

const FEATURES = [
  { key: "speed", icon: Zap, glow: "from-amber-400/25 to-brand-500/10", tint: "text-amber-300" },
  { key: "security", icon: ShieldCheck, glow: "from-emerald-400/25 to-brand-500/10", tint: "text-emerald-300" },
  { key: "backup", icon: DatabaseBackup, glow: "from-brand-400/30 to-cyan-glow/10", tint: "text-brand-300" },
  { key: "location", icon: MapPin, glow: "from-rose-400/25 to-violet-glow/10", tint: "text-rose-300" },
  { key: "panel", icon: LayoutDashboard, glow: "from-violet-glow/30 to-brand-500/10", tint: "text-violet-300" },
  { key: "migration", icon: MoveRight, glow: "from-cyan-glow/30 to-brand-500/10", tint: "text-cyan-300" },
] as const;

export function Features() {
  const t = useTranslations("Features");

  return (
    <section id="features" aria-labelledby="features-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="features-title"
          eyebrow={t("eyebrow")}
          title={
            <>
              {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
            </>
          }
          subtitle={t("subtitle")}
        />

        <ul className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {FEATURES.map(({ key, icon: Icon, glow, tint }, i) => (
            <Reveal as="li" key={key} delay={(i % 3) * 0.08} className="h-full">
              <SpotlightCard className="group glass h-full overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-500/30 sm:p-8">
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80",
                    glow,
                  )}
                />
                <span
                  className={cn(
                    "relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] shadow-inner shadow-white/5 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3",
                    tint,
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="relative mt-6 text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="relative mt-2.5 text-[15px] leading-relaxed text-white/55">
                  {t(`items.${key}.description`)}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { DatabaseBackup, LayoutDashboard, MapPin, MoveRight, ShieldCheck, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const FEATURES = [
  { key: "speed", icon: Zap, tint: "text-amber-700 dark:text-amber-300" },
  { key: "security", icon: ShieldCheck, tint: "text-emerald-600 dark:text-emerald-300" },
  { key: "backup", icon: DatabaseBackup, tint: "text-brand-300" },
  { key: "location", icon: MapPin, tint: "text-rose-600 dark:text-rose-300" },
  { key: "panel", icon: LayoutDashboard, tint: "text-violet-600 dark:text-violet-300" },
  { key: "migration", icon: MoveRight, tint: "text-cyan-600 dark:text-cyan-300" },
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
          {FEATURES.map(({ key, icon: Icon, tint }) => (
            <Reveal as="li" key={key} className="h-full">
              <div className="group glass relative h-full overflow-hidden rounded-3xl p-7 transition-colors duration-150 hover:border-brand-500/40 sm:p-8">
                <span
                  className={cn(
                    "relative flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-card transition-transform duration-150",
                    tint,
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="relative mt-6 text-lg font-semibold tracking-tight text-fg sm:text-xl">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="relative mt-2.5 text-[15px] leading-relaxed text-fg-subtle">
                  {t(`items.${key}.description`)}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

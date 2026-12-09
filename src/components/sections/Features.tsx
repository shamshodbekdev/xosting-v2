import { DatabaseBackup, LayoutDashboard, MapPin, MoveRight, ShieldCheck, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** tile: icon colours; bar: the thin colour line that grows on hover */
const FEATURES = [
  { key: "speed", icon: Zap, tile: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300", bar: "bg-amber-500" },
  { key: "security", icon: ShieldCheck, tile: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300", bar: "bg-emerald-500" },
  { key: "backup", icon: DatabaseBackup, tile: "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300", bar: "bg-sky-500" },
  { key: "location", icon: MapPin, tile: "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300", bar: "bg-rose-500" },
  { key: "panel", icon: LayoutDashboard, tile: "bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300", bar: "bg-violet-500" },
  { key: "migration", icon: MoveRight, tile: "bg-teal-100 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300", bar: "bg-teal-500" },
] as const;

export function Features() {
  const t = useTranslations("Features");

  return (
    <section id="features" aria-labelledby="features-title" className="relative border-y border-line bg-ink-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="features-title"
          accent="violet"
          eyebrow={t("eyebrow")}
          title={
            <>
              {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
            </>
          }
          subtitle={t("subtitle")}
        />

        <ul className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {FEATURES.map(({ key, icon: Icon, tile, bar }, i) => (
            <Reveal as="li" key={key} delay={(i % 3) * 90} className="h-full">
              <div className="group glass relative h-full overflow-hidden rounded-3xl p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/[0.06] sm:p-8">
                <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100", bar)} />
                <span
                  className={cn(
                    "relative flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3",
                    tile,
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

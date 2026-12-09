import { Activity, HardDrive, MessagesSquare, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "../ui/Reveal";

const ITEMS = [
  { key: "monitoring", icon: Activity, tile: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300" },
  { key: "support", icon: MessagesSquare, tile: "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300" },
  { key: "nvme", icon: HardDrive, tile: "bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300" },
  { key: "isolation", icon: ShieldCheck, tile: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300" },
] as const;

export function TrustBar() {
  const t = useTranslations("Trust");

  return (
    <section aria-label={t("label")} className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <ul className="glass grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4">
            {ITEMS.map(({ key, icon: Icon, tile }, i) => (
              <li
                key={key}
                className={[
                  "group relative flex flex-col items-center gap-3 px-4 py-7 text-center transition-colors duration-300 hover:bg-ink-900 sm:flex-row sm:gap-4 sm:px-7 sm:py-8 sm:text-left",
                  i % 2 === 1 ? "border-l border-line" : "",
                  i >= 2 ? "border-t border-line lg:border-t-0" : "",
                  i === 2 ? "lg:border-l" : "",
                ].join(" ")}
              >
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${tile}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{t(`${key}.value`)}</div>
                  <div className="mt-0.5 text-sm text-fg-subtle">{t(`${key}.label`)}</div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

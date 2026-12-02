import { Activity, HardDrive, MessagesSquare, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "../ui/Reveal";

const ITEMS = [
  { key: "monitoring", icon: Activity },
  { key: "support", icon: MessagesSquare },
  { key: "nvme", icon: HardDrive },
  { key: "isolation", icon: ShieldCheck },
] as const;

export function TrustBar() {
  const t = useTranslations("Trust");

  return (
    <section aria-label={t("label")} className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <ul className="glass grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4">
            {ITEMS.map(({ key, icon: Icon }, i) => (
              <li
                key={key}
                className={[
                  "group relative flex flex-col items-center gap-3 px-4 py-7 text-center transition-colors duration-300 hover:bg-white/[0.03] sm:flex-row sm:gap-4 sm:px-7 sm:py-8 sm:text-left",
                  i % 2 === 1 ? "border-l border-white/[0.06]" : "",
                  i >= 2 ? "border-t border-white/[0.06] lg:border-t-0" : "",
                  i === 2 ? "lg:border-l" : "",
                ].join(" ")}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-brand-500/20 to-cyan-glow/5 text-brand-300 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{t(`${key}.value`)}</div>
                  <div className="mt-0.5 text-sm text-white/65">{t(`${key}.label`)}</div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

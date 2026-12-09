"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { localeLabels, locales, type Locale } from "@/i18n/routing";
import { rememberLanguage } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Flag } from "./Flag";

export function LanguageSwitcher({ className, align = "right" }: { className?: string; align?: "left" | "right" }) {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const select = (next: Locale) => {
    setOpen(false);
    // remembered for the next visit here and on auth/my.xosting.net
    rememberLanguage(next);
    if (next === locale) return;
    startTransition(() => router.replace(pathname, { locale: next, scroll: false }));
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("language")}
        className={cn(
          "flex h-9 items-center gap-2 rounded-full border border-line bg-card pl-1.5 pr-2.5 text-sm font-medium text-fg-muted transition-colors hover:border-line-strong hover:bg-card-strong",
          isPending && "opacity-60",
        )}
      >
        <Flag locale={locale} />
        <span>{localeLabels[locale].short}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 text-fg-subtle transition-transform duration-150", open && "rotate-180")} />
      </button>

        {open && (
          <ul
            role="listbox"
            aria-label={t("language")}
            className={cn(
              "absolute top-full z-50 mt-2 w-48 animate-fade-in rounded-2xl border border-line-strong bg-ink-800 p-1.5 shadow-xl shadow-black/10",
              align === "right" ? "right-0" : "left-0",
            )}
          >
            {locales.map((l) => (
              <li key={l} role="option" aria-selected={l === locale}>
                <button
                  type="button"
                  onClick={() => select(l)}
                  lang={l === "uz-cyrl" ? "uz-Cyrl" : l}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                    l === locale ? "bg-card-strong text-fg" : "text-fg-subtle hover:bg-card hover:text-fg",
                  )}
                >
                  <Flag locale={l} />
                  <span className="flex-1">{localeLabels[l].name}</span>
                  {l === locale && <Check className="h-4 w-4 text-brand-400" />}
                </button>
              </li>
            ))}
          </ul>
        )}
    </div>
  );
}

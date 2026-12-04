"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
          "flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] pl-1.5 pr-2.5 text-sm font-medium text-white/85 transition-colors hover:border-white/20 hover:bg-white/[0.07]",
          isPending && "opacity-60",
        )}
      >
        <Flag locale={locale} />
        <span>{localeLabels[locale].short}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 text-white/60 transition-transform duration-300", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t("language")}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn(
              "absolute top-full z-50 mt-2 w-48 origin-top rounded-2xl border border-white/10 bg-ink-800/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl",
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
                    l === locale ? "bg-white/[0.07] text-white" : "text-white/70 hover:bg-white/[0.05] hover:text-white",
                  )}
                >
                  <Flag locale={l} />
                  <span className="flex-1">{localeLabels[l].name}</span>
                  {l === locale && <Check className="h-4 w-4 text-brand-400" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

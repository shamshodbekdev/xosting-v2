"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";

const ZONES = [".uz", ".com", ".net", ".org", ".io"] as const;
const LABEL_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

export function DomainSearch() {
  const t = useTranslations("Hero");
  const inputId = useId();
  const errorId = useId();
  const [value, setValue] = useState("");
  const [zone, setZone] = useState<string>(".uz");
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Accept both "mysite" and "mysite.com"
    const raw = value.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
    const dot = raw.indexOf(".");
    const label = dot === -1 ? raw : raw.slice(0, dot);
    const tld = dot === -1 ? zone : raw.slice(dot);
    if (!LABEL_RE.test(label) || !/^\.[a-z]{2,}(\.[a-z]{2,})?$/.test(tld)) {
      setError(true);
      return;
    }
    setError(false);
    // External app (auth.xosting.net), so a full navigation is intended here
    window.open(`${SITE.registerUrl}?domain=${encodeURIComponent(label + tld)}`, "_self");
  };

  return (
    <form onSubmit={onSubmit} role="search" noValidate className="w-full">
      <div className="relative">
        {/* Animated glow ring on focus */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: focused ? 1 : 0, scale: focused ? 1 : 0.98 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="pointer-events-none absolute -inset-[3px] rounded-[22px] bg-[conic-gradient(from_180deg_at_50%_50%,#3b82f6,#22d3ee,#8b5cf6,#3b82f6)] opacity-0 blur-[2px]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ opacity: focused ? 0.55 : 0 }}
          className="pointer-events-none absolute -inset-4 rounded-[32px] bg-brand-500/30 blur-2xl"
        />

        <div
          className={cn(
            "relative flex items-center gap-2 rounded-[20px] border bg-ink-900/90 p-2 backdrop-blur-xl transition-colors duration-300",
            error ? "border-red-400/60" : "border-white/10",
          )}
        >
          <label htmlFor={inputId} className="sr-only">
            {t("searchLabel")}
          </label>
          <Globe className="ml-3 hidden h-5 w-5 shrink-0 text-white/40 sm:block" aria-hidden="true" />
          <input
            id={inputId}
            type="text"
            inputMode="url"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(false);
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={t("searchPlaceholder")}
            aria-invalid={error}
            aria-describedby={error ? errorId : undefined}
            className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-white placeholder:text-white/35 focus:outline-none sm:px-1"
          />
          <span className="hidden shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-sm text-white/70 sm:block">
            {value.includes(".") ? value.slice(value.indexOf(".")).toLowerCase() : zone}
          </span>
          <Button type="submit" size="md" className="h-12 shrink-0 rounded-[14px] px-4 sm:px-6">
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">{t("searchButton")}</span>
            <span className="sr-only sm:hidden">{t("searchButton")}</span>
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 text-sm text-red-300"
          >
            {t("searchError")}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
        <span className="text-white/45">{t("searchHint")}:</span>
        {ZONES.map((z) => (
          <button
            key={z}
            type="button"
            onClick={() => setZone(z)}
            aria-pressed={zone === z}
            className={cn(
              "rounded-full border px-3 py-1 font-mono text-[13px] transition-all duration-200",
              zone === z
                ? "border-brand-400/60 bg-brand-500/15 text-white shadow-[0_0_20px_-4px_rgb(59_130_246/0.6)]"
                : "border-white/10 text-white/60 hover:border-white/25 hover:text-white",
            )}
          >
            {z}
          </button>
        ))}
      </div>
    </form>
  );
}

"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Globe, Loader2, Search, XCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SITE, orderUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";

/** Shown until GET /api/v1/domains/tlds answers; the live list comes from domain-service */
const DEFAULT_ZONES = [".com", ".net", ".org", ".io"];
const MAX_ZONES = 6;
const LABEL_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

type Status = "available" | "taken" | "unknown" | "error";
type Result = { domain: string; status: Status; price: number | null };

async function check(domain: string, signal: AbortSignal): Promise<Result> {
  try {
    const res = await fetch(`${SITE.apiUrl}/api/v1/domains/availability?name=${encodeURIComponent(domain)}`, { signal });
    if (!res.ok) return { domain, status: "error", price: null };
    const body = (await res.json()) as { status: Status; price_per_year: string | null };
    return { domain, status: body.status, price: body.price_per_year ? Number(body.price_per_year) : null };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    return { domain, status: "error", price: null };
  }
}

const formatPrice = (n: number) => n.toLocaleString("ru-RU").replace(/,/g, " ");

export function DomainSearch() {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const inputId = useId();
  const errorId = useId();
  const resultsId = useId();
  const [value, setValue] = useState("");
  const [zone, setZone] = useState<string>(".com");
  const [ZONES, setZones] = useState<string[]>(DEFAULT_ZONES);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${SITE.apiUrl}/api/v1/domains/tlds`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : []))
      .then((rows: { tld: string }[]) => {
        const zones = rows.map((r) => `.${r.tld}`).slice(0, MAX_ZONES);
        if (zones.length) {
          setZones(zones);
          setZone((z) => (zones.includes(z) ? z : zones[0]));
        }
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState<"invalid" | "unsupported" | null>(null);
  const [loading, setLoading] = useState(false);
  const [main, setMain] = useState<Result | null>(null);
  const [others, setOthers] = useState<Result[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // Accept both "mysite" and "mysite.com"
    const raw = value.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
    const dot = raw.indexOf(".");
    const label = dot === -1 ? raw : raw.slice(0, dot);
    const tld = dot === -1 ? zone : raw.slice(dot);
    if (!LABEL_RE.test(label)) {
      setError("invalid");
      return;
    }
    if (!ZONES.includes(tld)) {
      setError("unsupported");
      return;
    }
    setError(null);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setMain(null);
    setOthers([]);
    try {
      const [first, ...rest] = await Promise.all(
        [tld, ...ZONES.filter((z) => z !== tld)].map((z) => check(label + z, controller.signal)),
      );
      setMain(first);
      setOthers(rest);
    } catch {
      /* a newer search replaced this one */
    } finally {
      if (abortRef.current === controller) setLoading(false);
    }
  };

  const statusText = (r: Result) =>
    r.status === "available"
      ? t("domain.available", { domain: r.domain })
      : r.status === "taken"
        ? t("domain.taken", { domain: r.domain })
        : r.status === "unknown"
          ? t("domain.unknown", { domain: r.domain })
          : t("domain.error");

  return (
    <div id="domain" className="w-full scroll-mt-28">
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
            <Globe className="ml-3 hidden h-5 w-5 shrink-0 text-white/60 sm:block" aria-hidden="true" />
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
                if (error) setError(null);
              }}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={t("searchPlaceholder")}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : main ? resultsId : undefined}
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-white placeholder:text-white/50 focus:outline-none sm:px-1"
            />
            <span className="hidden shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-sm text-white/70 sm:block">
              {value.includes(".") ? value.slice(value.indexOf(".")).toLowerCase() : zone}
            </span>
            <Button type="submit" size="md" className="h-12 shrink-0 rounded-[14px] px-4 sm:px-6" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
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
              {error === "invalid" ? t("searchError") : t("domain.unsupported", { zones: ZONES.join(", ") })}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="text-white/60">{t("searchHint")}:</span>
          {ZONES.map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZone(z)}
              aria-pressed={zone === z}
              className={cn(
                "min-h-8 rounded-full border px-3 py-1 font-mono text-[13px] transition-all duration-200",
                zone === z
                  ? "border-brand-400/60 bg-brand-500/15 text-white shadow-[0_0_20px_-4px_rgb(59_130_246/0.6)]"
                  : "border-white/10 text-white/70 hover:border-white/25 hover:text-white",
              )}
            >
              {z}
            </button>
          ))}
        </div>
      </form>

      <div id={resultsId} aria-live="polite" className="text-left">
        {loading && <p className="mt-5 text-center text-sm text-white/60">{t("domain.checking")}</p>}
        {main && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass mt-5 overflow-hidden rounded-2xl"
          >
            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="flex items-start gap-3">
                {main.status === "available" ? (
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" aria-hidden="true" />
                ) : (
                  <XCircle className={cn("mt-0.5 h-6 w-6 shrink-0", main.status === "taken" ? "text-red-400" : "text-amber-300")} aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <p className="break-all text-base font-semibold text-white">{statusText(main)}</p>
                  {main.status === "available" && main.price !== null && (
                    <p className="mt-0.5 text-sm text-white/65">
                      {t("domain.perYear", { price: formatPrice(main.price) })} · {t("domain.withHosting")}
                    </p>
                  )}
                </div>
              </div>
              {main.status === "available" && (
                <a
                  href={orderUrl(locale, { plan: "business", cycle: "yearly", domain: main.domain })}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-cyan-glow px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:brightness-110"
                >
                  {t("domain.order")}
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </div>
            {others.length > 0 && (
              <div className="border-t border-white/[0.06] px-4 py-3 sm:px-5">
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/60">{t("domain.others")}</p>
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {others.map((r) => (
                    <li key={r.domain} className="flex items-center justify-between gap-3 rounded-xl px-2 py-1.5 text-sm">
                      <span className={cn("break-all font-mono", r.status === "available" ? "text-white" : "text-white/60 line-through")}>
                        {r.domain}
                      </span>
                      {r.status === "available" && r.price !== null ? (
                        <a
                          href={orderUrl(locale, { plan: "business", cycle: "yearly", domain: r.domain })}
                          className="shrink-0 rounded-full border border-white/10 px-3 py-1 text-xs text-white/80 transition hover:border-brand-400/50 hover:text-white"
                        >
                          {t("domain.perYear", { price: formatPrice(r.price) })}
                        </a>
                      ) : (
                        <span className="shrink-0 text-xs text-white/50">
                          {r.status === "taken" ? "—" : "?"}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

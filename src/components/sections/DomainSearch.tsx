"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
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
          <div
            className={cn(
              "relative flex items-center gap-2 rounded-[20px] border bg-ink-800 p-2 shadow-sm transition-[border-color,box-shadow] duration-150",
              error ? "border-red-500/60" : "border-line-strong",
              focused && !error && "border-brand-500 ring-4 ring-brand-500/15",
            )}
          >
            <label htmlFor={inputId} className="sr-only">
              {t("searchLabel")}
            </label>
            <Globe className="ml-3 hidden h-5 w-5 shrink-0 text-fg-subtle sm:block" aria-hidden="true" />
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
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-fg placeholder:text-fg-faint focus:outline-none sm:px-1"
            />
            <span className="hidden shrink-0 rounded-lg border border-line bg-card px-2.5 py-1.5 font-mono text-sm text-fg-subtle sm:block">
              {value.includes(".") ? value.slice(value.indexOf(".")).toLowerCase() : zone}
            </span>
            <Button type="submit" size="md" className="h-12 shrink-0 rounded-[14px] px-4 sm:px-6" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              <span className="hidden sm:inline">{t("searchButton")}</span>
              <span className="sr-only sm:hidden">{t("searchButton")}</span>
            </Button>
          </div>
        </div>

        {error && (
          <p id={errorId} role="alert" className="mt-3 animate-fade-in text-sm text-red-600 dark:text-red-300">
            {error === "invalid" ? t("searchError") : t("domain.unsupported", { zones: ZONES.join(", ") })}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="text-fg-subtle">{t("searchHint")}:</span>
          {ZONES.map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZone(z)}
              aria-pressed={zone === z}
              className={cn(
                "min-h-8 rounded-full border px-3 py-1 font-mono text-[13px] transition-colors duration-150",
                zone === z
                  ? "border-brand-500/60 bg-brand-500/10 text-fg"
                  : "border-line text-fg-subtle hover:border-line-strong hover:text-fg",
              )}
            >
              {z}
            </button>
          ))}
        </div>
      </form>

      <div id={resultsId} aria-live="polite" className="text-left">
        {loading && <p className="mt-5 text-center text-sm text-fg-subtle">{t("domain.checking")}</p>}
        {main && !loading && (
          <div className="glass mt-5 animate-fade-in overflow-hidden rounded-2xl">
            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="flex items-start gap-3">
                {main.status === "available" ? (
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                ) : (
                  <XCircle className={cn("mt-0.5 h-6 w-6 shrink-0", main.status === "taken" ? "text-red-500" : "text-amber-500")} aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <p className="break-all text-base font-semibold text-fg">{statusText(main)}</p>
                  {main.status === "available" && main.price !== null && (
                    <p className="mt-0.5 text-sm text-fg-subtle">
                      {t("domain.perYear", { price: formatPrice(main.price) })} · {t("domain.withHosting")}
                    </p>
                  )}
                </div>
              </div>
              {main.status === "available" && (
                <a
                  href={orderUrl(locale, { plan: "business", cycle: "yearly", domain: main.domain })}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
                >
                  {t("domain.order")}
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </div>
            {others.length > 0 && (
              <div className="border-t border-line px-4 py-3 sm:px-5">
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-fg-subtle">{t("domain.others")}</p>
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {others.map((r) => (
                    <li key={r.domain} className="flex items-center justify-between gap-3 rounded-xl px-2 py-1.5 text-sm">
                      <span className={cn("break-all font-mono", r.status === "available" ? "text-fg" : "text-fg-subtle line-through")}>
                        {r.domain}
                      </span>
                      {r.status === "available" && r.price !== null ? (
                        <a
                          href={orderUrl(locale, { plan: "business", cycle: "yearly", domain: r.domain })}
                          className="shrink-0 rounded-full border border-line px-3 py-1 text-xs text-fg-muted transition hover:border-brand-400/50 hover:text-fg"
                        >
                          {t("domain.perYear", { price: formatPrice(r.price) })}
                        </a>
                      ) : (
                        <span className="shrink-0 text-xs text-fg-faint">
                          {r.status === "taken" ? "—" : "?"}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

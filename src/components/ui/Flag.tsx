import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Round flag icons drawn in a 40×40 viewBox. Both Uzbek scripts use the Uzbekistan flag. */
export function Flag({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn("h-5 w-5 shrink-0 overflow-hidden rounded-full ring-1 ring-line-strong", className)}
    >
      {locale === "en" ? <UnitedKingdom /> : locale === "ru" ? <Russia /> : <Uzbekistan />}
    </svg>
  );
}

function Uzbekistan() {
  const stars = [
    [17, 7], [21, 7], [25, 7],
    [15, 10.5], [19, 10.5], [23, 10.5], [27, 10.5],
  ];
  return (
    <>
      <rect width="40" height="40" fill="#1EB53A" />
      <rect width="40" height="26.4" fill="#fff" />
      <rect width="40" height="13.2" fill="#0099B5" />
      <rect y="13.2" width="40" height="1.2" fill="#CE1126" />
      <rect y="25.6" width="40" height="1.2" fill="#CE1126" />
      <circle cx="9.5" cy="7.6" r="4.2" fill="#fff" />
      <circle cx="11.2" cy="7.6" r="3.6" fill="#0099B5" />
      {stars.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.85" fill="#fff" />
      ))}
    </>
  );
}

function Russia() {
  return (
    <>
      <rect width="40" height="40" fill="#fff" />
      <rect y="13.3" width="40" height="13.4" fill="#0039A6" />
      <rect y="26.7" width="40" height="13.3" fill="#D52B1E" />
    </>
  );
}

function UnitedKingdom() {
  return (
    <>
      <rect width="40" height="40" fill="#012169" />
      <path d="M0 0L40 40M40 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0L40 40M40 0L0 40" stroke="#C8102E" strokeWidth="3" />
      <path d="M20 0V40M0 20H40" stroke="#fff" strokeWidth="12" />
      <path d="M20 0V40M0 20H40" stroke="#C8102E" strokeWidth="7" />
    </>
  );
}

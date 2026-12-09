"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";
const EVENT = "xosting:theme";

function read(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

/** Saved on .xosting.net, so auth.xosting.net and my.xosting.net open in the same theme. */
function save(theme: Theme) {
  const host = window.location.hostname;
  const domain = host === "xosting.net" || host.endsWith(".xosting.net") ? "; domain=.xosting.net" : "";
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `xosting-theme=${theme}; path=/; max-age=31536000; samesite=lax${domain}${secure}`;
}

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("Nav");
  const theme = useSyncExternalStore(subscribe, read, () => "light" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.setAttribute("data-theme", next);
        save(next);
        window.dispatchEvent(new Event(EVENT));
      }}
      aria-label={next === "dark" ? t("themeDark") : t("themeLight")}
      title={next === "dark" ? t("themeDark") : t("themeLight")}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full border border-line text-fg-subtle transition-colors hover:bg-card-strong hover:text-fg",
        className,
      )}
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

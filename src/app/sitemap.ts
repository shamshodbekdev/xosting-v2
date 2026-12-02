import type { MetadataRoute } from "next";
import { htmlLang, localePath, locales, type Locale } from "@/i18n/routing";
import { SITE } from "@/lib/site";

const PAGES = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
] as const;

const url = (locale: Locale, path: string) =>
  path ? `${SITE.url}${localePath(locale).replace(/\/$/, "")}${path}` : `${SITE.url}${localePath(locale)}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, priority, changeFrequency }) => {
    const languages = Object.fromEntries(locales.map((l) => [htmlLang[l], url(l, path)]));
    return locales.map((l) => ({
      url: url(l, path),
      lastModified: new Date(),
      changeFrequency,
      priority: l === "uz" ? priority : Math.round(priority * 0.8 * 10) / 10,
      alternates: { languages },
    }));
  });
}

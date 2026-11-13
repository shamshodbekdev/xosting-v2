import type { MetadataRoute } from "next";
import { htmlLang, localePath, locales } from "@/i18n/routing";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [htmlLang[l], `${SITE.url}${localePath(l)}`]));
  return locales.map((l) => ({
    url: `${SITE.url}${localePath(l)}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: l === "uz" ? 1 : 0.8,
    alternates: { languages },
  }));
}

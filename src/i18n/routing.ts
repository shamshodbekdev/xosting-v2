import { defineRouting } from "next-intl/routing";

export const locales = ["uz", "uz-cyrl", "en", "ru"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "uz",
  // Uzbek (Latin) lives at "/", the others at /uz-cyrl, /en, /ru
  localePrefix: "as-needed",
  // Default must always be Uzbek, so don't redirect based on browser language
  localeDetection: false,
});

export const localeLabels: Record<Locale, { short: string; name: string }> = {
  uz: { short: "UZ", name: "O'zbekcha" },
  "uz-cyrl": { short: "ЎЗ", name: "Ўзбекча" },
  en: { short: "EN", name: "English" },
  ru: { short: "RU", name: "Русский" },
};

/** BCP 47 codes for <html lang> and hreflang */
export const htmlLang: Record<Locale, string> = {
  uz: "uz",
  "uz-cyrl": "uz-Cyrl",
  en: "en",
  ru: "ru",
};

export const ogLocale: Record<Locale, string> = {
  uz: "uz_UZ",
  "uz-cyrl": "uz_UZ",
  en: "en_US",
  ru: "ru_RU",
};

export const localePath = (locale: Locale) =>
  locale === routing.defaultLocale ? "/" : `/${locale}`;

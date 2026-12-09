import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { htmlLang, localePath, locales, ogLocale, routing } from "@/i18n/routing";
import { SITE } from "@/lib/site";
import { Analytics } from "@/components/analytics/Analytics";
import { RevealObserver } from "@/components/ui/RevealObserver";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  // Cyrillic subsets are needed for Uzbek Cyrillic and Russian
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  display: "swap",
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: Omit<LayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(SITE.url),
    title: { default: t("title"), template: `%s · ${SITE.name}` },
    description: t("description"),
    keywords: t("keywords").split(",").map((k) => k.trim()),
    applicationName: SITE.name,
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    publisher: SITE.name,
    formatDetection: { telephone: false, email: false, address: false },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
    alternates: {
      canonical: localePath(locale),
      languages: {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], localePath(l)])),
        "x-default": localePath(routing.defaultLocale),
      },
    },
    openGraph: {
      type: "website",
      url: `${SITE.url}${localePath(locale)}`,
      siteName: SITE.name,
      title: t("ogTitle"),
      description: t("ogDescription"),
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("ogDescription"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

const THEME_SCRIPT =
  '(function(){try{var d=document.documentElement,t=(document.cookie.match(/(?:^|; )xosting-theme=(light|dark)/)||[])[1];if(t)d.setAttribute("data-theme",t);' +
  // scroll reveal only when it can run; if the observer has not started in 3 s, show everything
  'if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("reveal-ready");setTimeout(function(){if(!window.__reveal)d.classList.remove("reveal-ready")},3000)}}catch(e){}})();';

/** Only what client components translate goes to the browser (the rest renders on the server) */
const CLIENT_NAMESPACES = ["Common", "Nav", "Hero", "Pricing", "FAQ", "Chat"] as const;

function pick(messages: Record<string, unknown>, keys: readonly string[]) {
  return Object.fromEntries(keys.filter((k) => k in messages).map((k) => [k, messages[k]]));
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={htmlLang[locale]} className={inter.variable} data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* the visitor's theme (shared with auth and the dashboard) before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-dvh bg-ink-950 antialiased">
        <NextIntlClientProvider messages={pick(await getMessages(), CLIENT_NAMESPACES)}>
          {children}
          <RevealObserver />
          <Analytics site="landing" />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

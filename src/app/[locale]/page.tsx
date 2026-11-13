import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Payments } from "@/components/sections/Payments";
import { Pricing } from "@/components/sections/Pricing";
import { TechStack } from "@/components/sections/TechStack";
import { TelegramBots } from "@/components/sections/TelegramBots";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustBar } from "@/components/sections/TrustBar";
import { LiveChat } from "@/components/ui/LiveChat";
import { htmlLang, localePath, routing } from "@/i18n/routing";
import { SITE } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Metadata" });
  const tf = await getTranslations({ locale, namespace: "FAQ" });
  const tc = await getTranslations({ locale, namespace: "Common" });
  const faq = tf.raw("items") as { q: string; a: string }[];

  // Structured data for rich results
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#org`,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/logo.png`,
        email: SITE.email,
        telephone: SITE.phone,
        sameAs: [SITE.group.url, SITE.support.url],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: SITE.phone,
          email: SITE.email,
          contactType: "customer support",
          availableLanguage: ["uz", "ru", "en"],
          hoursAvailable: "Mo-Su 00:00-23:59",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: `${SITE.url}${localePath(locale)}`,
        name: SITE.name,
        description: t("description"),
        inLanguage: htmlLang[locale],
        publisher: { "@id": `${SITE.url}/#org` },
      },
      {
        "@type": "FAQPage",
        inLanguage: htmlLang[locale],
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink-950"
      >
        {tc("skip")}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustBar />
        <Features />
        <TechStack />
        <TelegramBots />
        <Pricing />
        <Payments />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <LiveChat />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}

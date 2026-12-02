import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LiveChat } from "@/components/ui/LiveChat";
import { LEGAL, LEGAL_UPDATED, type LegalKind } from "@/content/legal";
import { Link } from "@/i18n/navigation";
import { htmlLang, type Locale } from "@/i18n/routing";

export async function LegalPage({ locale, kind }: { locale: Locale; kind: LegalKind }) {
  const t = await getTranslations({ locale, namespace: "Legal" });
  const doc = LEGAL[locale][kind];
  const updated = new Intl.DateTimeFormat(htmlLang[locale], { dateStyle: "long" }).format(new Date(LEGAL_UPDATED));

  return (
    <>
      <Navbar />
      <main id="main" className="relative pb-20 pt-[calc(var(--nav-height)+3rem)] sm:pt-[calc(var(--nav-height)+4.5rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-[420px] max-w-4xl rounded-full bg-brand-600/10 blur-[120px]" />
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            {t("back")}
          </Link>
          <h1 className="mt-6 text-balance text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">{doc.title}</h1>
          <p className="mt-3 text-sm text-white/60">{t("updated", { date: updated })}</p>
          <p className="mt-8 text-pretty text-lg leading-relaxed text-white/80">{doc.intro}</p>

          <nav aria-label={t("contents")} className="glass mt-10 rounded-2xl p-5 sm:p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-white/60">{t("contents")}</p>
            <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
              {doc.sections.map((section, i) => (
                <li key={section.title}>
                  <a href={`#s${i + 1}`} className="text-white/75 transition-colors hover:text-white">
                    {i + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {doc.sections.map((section, i) => (
            <section key={section.title} id={`s${i + 1}`} className="mt-12 scroll-mt-28">
              <h2 className="text-xl font-semibold text-white sm:text-2xl">
                {i + 1}. {section.title}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-4 text-pretty leading-relaxed text-white/75">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
      <LiveChat />
    </>
  );
}

export function legalMetadata(locale: Locale, kind: LegalKind) {
  const doc = LEGAL[locale][kind];
  return { title: doc.title, description: doc.description };
}

import { ArrowLeft, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Logo } from "@/components/ui/Logo";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/site";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <main id="main" className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 text-center">
      {/* React hoists this into <head>, so the tab says what happened */}
      <title>{t("meta")}</title>
      <Link href="/" aria-label={SITE.name} className="relative rounded-lg">
        <Logo className="h-8" />
      </Link>
      <p aria-hidden="true" className="relative mt-10 text-8xl font-semibold tracking-tighter text-gradient">
        404
      </p>
      <h1 className="relative mt-4 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{t("title")}</h1>
      <p className="relative mt-3 max-w-md text-base leading-relaxed text-fg-subtle">{t("text")}</p>
      <div className="relative mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:brightness-110"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t("home")}
        </Link>
        <a
          href={SITE.support.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm text-fg-muted transition-colors hover:bg-card-strong hover:text-fg"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {t("help")}
        </a>
      </div>
    </main>
  );
}

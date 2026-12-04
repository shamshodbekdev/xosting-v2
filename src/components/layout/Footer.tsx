import { Mail, MessageCircle, Phone, Users } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SITE, authLink } from "@/lib/site";
import { TelegramIcon } from "../icons/Telegram";
import { Logo } from "../ui/Logo";

type FooterLink = { label: string; href: string; external?: boolean };

export function Footer() {
  const t = useTranslations("Footer");
  const locale = useLocale();
  const year = new Date().getFullYear();

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: t("services"),
      links: [
        { label: t("links.hosting"), href: "/#pricing" },
        { label: t("links.domains"), href: "/#domain" },
        { label: t("links.bots"), href: "/#telegram-bots" },
        { label: t("links.ssl"), href: "/#features" },
        { label: t("links.migration"), href: "/#features" },
      ],
    },
    {
      title: t("company"),
      links: [
        { label: t("links.pricing"), href: "/#pricing" },
        { label: t("links.how"), href: "/#how" },
        { label: t("links.faq"), href: "/#faq" },
        { label: t("links.docs"), href: SITE.docsUrl },
        { label: t("links.login"), href: authLink(locale) },
        { label: t("links.register"), href: authLink(locale, "register") },
      ],
    },
  ];

  const socials = [
    { label: `Telegram ${SITE.group.handle}`, href: SITE.group.url, icon: TelegramIcon },
    { label: `${t("supportLabel")} ${SITE.support.handle}`, href: SITE.support.url, icon: MessageCircle },
    { label: SITE.phoneDisplay, href: `tel:${SITE.phone}`, icon: Phone },
    { label: SITE.email, href: `mailto:${SITE.email}`, icon: Mail },
  ];

  const contacts = [
    { label: t("supportLabel"), value: SITE.support.handle, href: SITE.support.url, icon: TelegramIcon, external: true },
    { label: t("groupLabel"), value: SITE.group.handle, href: SITE.group.url, icon: Users, external: true },
    { label: t("phoneLabel"), value: SITE.phoneDisplay, href: `tel:${SITE.phone}`, icon: Phone },
    { label: t("emailLabel"), value: SITE.email, href: `mailto:${SITE.email}`, icon: Mail },
  ];

  return (
    <footer className="relative mt-10 border-t border-white/[0.06] bg-ink-950">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block rounded-lg" aria-label="xosting.net">
              <Logo className="h-7" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{t("about")}</p>
            <ul className="mt-6 flex gap-2.5">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-brand-500/10 hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith("/") ? (
                      <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    ) : (
                      <a href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className="text-sm font-semibold text-white">{t("contact")}</h3>
            <ul className="mt-5 space-y-4">
              {contacts.map(({ label, value, href, icon: Icon, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-brand-300 transition-colors group-hover:border-brand-400/40 group-hover:bg-brand-500/10">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-white/60">{label}</span>
                      <span className="block truncate text-sm text-white/75 transition-colors group-hover:text-white">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-sm text-white/60 sm:flex-row">
          <p>
            © {year} xosting.net. {t("rights")}
          </p>
          <nav aria-label={t("legal")} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/terms" className="py-1 transition-colors hover:text-white">
              {t("links.terms")}
            </Link>
            <Link href="/privacy" className="py-1 transition-colors hover:text-white">
              {t("links.privacy")}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

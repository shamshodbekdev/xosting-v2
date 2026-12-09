"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, LogIn, Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { localePath, type Locale } from "@/i18n/routing";
import { authLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "../ui/Button";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";
import { Logo } from "../ui/Logo";
import { ThemeToggle } from "../ui/ThemeToggle";

const NAV_ITEMS = ["features", "pricing", "how", "payments", "faq"] as const;

export function Navbar() {
  const t = useTranslations("Nav");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const pendingSection = useRef<string | null>(null);
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  // Section links work from every page: on the home page they scroll, elsewhere they go home first
  const sectionHref = (id: string) => (pathname === "/" ? `#${id}` : `${localePath(locale)}#${id}`);

  // Solid background once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link of the section currently in view
  useEffect(() => {
    const sections = NAV_ITEMS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) {
      const id = pendingSection.current;
      pendingSection.current = null;
      if (id) {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${id}`);
      }
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "absolute inset-0 border-b transition-colors duration-200",
          scrolled || open ? "border-line bg-ink-950" : "border-transparent bg-transparent",
        )}
      />
      <nav className="relative mx-auto flex h-[var(--nav-height)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label={t("home")} className="shrink-0 rounded-lg" onClick={() => setOpen(false)}>
          <Logo eager className="h-6 sm:h-7" />
        </Link>

        <ul className="hidden items-center gap-1 rounded-full border border-line bg-card p-1 lg:flex">
          {NAV_ITEMS.map((id) => (
            <li key={id}>
              <a
                href={sectionHref(id)}
                className={cn(
                  "block rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  active === id ? "bg-card-strong text-fg" : "text-fg-subtle hover:text-fg",
                )}
              >
                {t(id)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher className="hidden sm:block" />
          <ButtonLink href={authLink(locale)} variant="ghost" size="sm" className="hidden lg:inline-flex">
            {t("login")}
          </ButtonLink>
          <ButtonLink href={authLink(locale, "register")} variant="soft" size="sm" className="hidden sm:inline-flex">
            {t("start")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-fg transition-colors hover:bg-card-strong lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
          <div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[var(--nav-height)] animate-fade-in overflow-y-auto bg-ink-950 lg:hidden"
          >
            <div className="flex min-h-full flex-col px-4 pb-8 pt-4 sm:px-6">
              <LanguageSwitcher className="mb-2 self-start sm:hidden" align="left" />
              <ul className="flex flex-col">
                {NAV_ITEMS.map((id) => (
                  <li key={id}>
                    <a
                      href={sectionHref(id)}
                      onClick={(e) => {
                        // the page is scroll-locked while the menu is open: close it first,
                        // then scroll once the lock is gone
                        if (pathname === "/") {
                          e.preventDefault();
                          pendingSection.current = id;
                        }
                        setOpen(false);
                      }}
                      className="flex items-center justify-between border-b border-line py-4 text-2xl font-medium tracking-tight text-fg-muted transition-colors hover:text-fg"
                    >
                      {t(id)}
                      <ArrowRight className="h-5 w-5 text-fg-faint" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <ButtonLink href={authLink(locale)} variant="secondary" size="lg" className="w-full">
                  <LogIn className="h-4 w-4" />
                  {t("login")}
                </ButtonLink>
                <ButtonLink href={authLink(locale, "register")} size="lg" className="w-full">
                  {t("start")}
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </div>
        )}
    </header>
  );
}

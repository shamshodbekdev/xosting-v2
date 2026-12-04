"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, LogIn, Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { localePath, type Locale } from "@/i18n/routing";
import { authLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "../ui/Button";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";
import { Logo } from "../ui/Logo";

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

  // Glass background once the page is scrolled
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
          "absolute inset-0 border-b transition-all duration-500",
          scrolled || open
            ? "border-white/[0.07] bg-ink-950/70 backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      />
      <nav className="relative mx-auto flex h-[var(--nav-height)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label={t("home")} className="shrink-0 rounded-lg" onClick={() => setOpen(false)}>
          <Logo eager className="h-6 sm:h-7" />
        </Link>

        <ul className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1 lg:flex">
          {NAV_ITEMS.map((id) => (
            <li key={id} className="relative">
              <a
                href={sectionHref(id)}
                className={cn(
                  "relative z-10 block rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  active === id ? "text-white" : "text-white/60 hover:text-white",
                )}
              >
                {t(id)}
              </a>
              {active === id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-white/[0.08]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:block" />
          <ButtonLink href={authLink(locale)} variant="ghost" size="sm" className="hidden lg:inline-flex">
            {t("login")}
          </ButtonLink>
          <ButtonLink href={authLink(locale, "register")} size="sm" className="hidden sm:inline-flex">
            {t("start")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:bg-white/[0.08] lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "menu"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-[var(--nav-height)] overflow-y-auto bg-ink-950/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex min-h-full flex-col px-4 pb-8 pt-4 sm:px-6">
              <LanguageSwitcher className="mb-2 self-start sm:hidden" align="left" />
              <ul className="flex flex-col">
                {NAV_ITEMS.map((id, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i + 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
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
                      className="flex items-center justify-between border-b border-white/[0.06] py-4 text-2xl font-medium tracking-tight text-white/90 transition-colors hover:text-white"
                    >
                      {t(id)}
                      <ArrowRight className="h-5 w-5 text-white/30" />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.35 }}
                className="mt-auto flex flex-col gap-3 pt-10"
              >
                <ButtonLink href={authLink(locale)} variant="secondary" size="lg" className="w-full">
                  <LogIn className="h-4 w-4" />
                  {t("login")}
                </ButtonLink>
                <ButtonLink href={authLink(locale, "register")} size="lg" className="w-full">
                  {t("start")}
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

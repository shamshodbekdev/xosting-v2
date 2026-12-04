"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Aurora } from "../ui/Aurora";
import { ButtonLink } from "../ui/Button";
import { DomainSearch } from "./DomainSearch";
import { IspPanel } from "./IspPanel";

const ease = [0.16, 1, 0.3, 1] as const;

/** Above-the-fold text must paint on the first frame (LCP): it slides in, it never starts hidden */
const slideUp = (delay: number) => ({
  initial: { y: 14 },
  animate: { y: 0 },
  transition: { duration: 0.8, delay, ease },
});

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 22, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.9, delay, ease },
});

export function Hero() {
  const t = useTranslations("Hero");
  const mockupRef = useRef<HTMLDivElement>(null);

  // The dashboard tilts back in 3D and flattens as it scrolls into view
  const { scrollYProgress } = useScroll({ target: mockupRef, offset: ["start end", "start 35%"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0.5, 1]);
  // decided after hydration: the server can't know the setting, and React keeps the server's
  // inline style when the first client render differs
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const reduceMotion = useReducedMotion() && hydrated;

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-[calc(var(--nav-height)+3.5rem)] sm:pt-[calc(var(--nav-height)+5rem)]">
      <Aurora />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.a
            href="#features"
            {...fadeUp(0)}
            className="group mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3.5 text-xs font-medium text-white/80 backdrop-blur-md transition-colors hover:border-white/20 hover:bg-white/[0.07] sm:text-sm"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand-500 to-cyan-glow px-2.5 py-0.5 text-[11px] font-semibold text-white">
              <Sparkles className="h-3 w-3" />
              {t("badgeTag")}
            </span>
            {t("badge")}
            <ArrowRight className="h-3.5 w-3.5 text-white/60 transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <motion.h1
            id="hero-title"
            {...slideUp(0)}
            className="text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
          >
            <span className="text-gradient-soft">{t("title")}</span>
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient animate-gradient-x">{t("titleHighlight")}</span>
          </motion.h1>

          <motion.p
            {...slideUp(0.05)}
            className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg md:text-xl"
          >
            {t("subtitle")}
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-10 w-full max-w-2xl">
            <DomainSearch />
          </motion.div>

          <motion.div {...fadeUp(0.32)} className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="#pricing" size="lg" className="w-full sm:w-auto">
              {t("ctaPrimary")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="#features" variant="secondary" size="lg" className="w-full sm:w-auto">
              {t("ctaSecondary")}
            </ButtonLink>
          </motion.div>

          <motion.ul
            {...fadeUp(0.4)}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/70"
          >
            {(["ssl", "migration", "setup"] as const).map((k) => (
              <li key={k} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-cyan-glow" />
                {t(`perks.${k}`)}
              </li>
            ))}
          </motion.ul>
        </div>

        <div ref={mockupRef} className="relative mx-auto mt-16 max-w-5xl [perspective:1600px] sm:mt-20 lg:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease }}
          >
            {/* the scroll-linked tilt and fade are skipped for visitors who ask for less motion */}
            <motion.div style={{
                rotateX: reduceMotion ? 0 : rotateX,
                scale: reduceMotion ? 1 : scale,
                opacity: reduceMotion ? 1 : opacity,
                transformOrigin: "center top",
              }}>
              <IspPanel />
            </motion.div>
          </motion.div>
          {/* glow under the dashboard */}
          <div aria-hidden="true" className="absolute inset-x-[10%] -bottom-10 -z-10 h-40 rounded-full bg-brand-600/30 blur-[90px]" />
        </div>
      </div>
    </section>
  );
}

const noopSubscribe = () => () => {};

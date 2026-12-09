"use client";

import { useId, useState } from "react";
import { MessageCircle, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type Item = { q: string; a: string };

export function FAQ() {
  const t = useTranslations("FAQ");
  const items = t.raw("items") as Item[];
  const baseId = useId();
  // All questions start closed
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative border-y border-line bg-ink-900 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="faq-title" accent="rose" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <ul className="mt-12 space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <Reveal as="li" key={item.q}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors duration-300",
                    isOpen ? "border-rose-300 bg-ink-800 shadow-md shadow-slate-900/[0.04] dark:border-rose-400/30" : "border-line bg-ink-800 hover:border-line-strong",
                  )}
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-medium text-fg sm:px-6 sm:text-[17px]"
                    >
                      {item.q}
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color] duration-300",
                          isOpen ? "rotate-45 border-rose-300 bg-rose-50 text-rose-600 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-300" : "border-line text-fg-subtle",
                        )}
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-labelledby={btnId} aria-hidden={!isOpen} data-open={isOpen} className="faq-collapse">
                    <div>
                      <p className="px-5 pb-6 text-[15px] leading-relaxed text-fg-subtle sm:px-6">{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-10 flex justify-center">
          <ButtonLink href={SITE.support.url} external variant="secondary">
            <MessageCircle className="h-4 w-4" />
            {t("contact")}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

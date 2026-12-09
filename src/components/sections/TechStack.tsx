import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { BRAND_ICONS, type BrandSlug } from "@/lib/brand-icons";
import { BrandMark } from "../icons/BrandMark";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type Category = "language" | "runtime" | "database" | "framework" | "cms" | "api";

const STACK: { slug: BrandSlug; category: Category }[] = [
  { slug: "python", category: "language" },
  { slug: "nodedotjs", category: "runtime" },
  { slug: "php", category: "language" },
  { slug: "mysql", category: "database" },
  { slug: "postgresql", category: "database" },
  { slug: "django", category: "framework" },
  { slug: "laravel", category: "framework" },
  { slug: "wordpress", category: "cms" },
  { slug: "telegram", category: "api" },
];

export function TechStack() {
  const t = useTranslations("TechStack");

  return (
    <section id="technologies" aria-labelledby="tech-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="tech-title"
          accent="teal"
          eyebrow={t("eyebrow")}
          title={
            <>
              {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
            </>
          }
          subtitle={t("subtitle")}
        />

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-3 sm:gap-4 lg:grid-cols-9 lg:gap-3">
          {STACK.map(({ slug, category }, i) => {
            const icon = BRAND_ICONS[slug];
            return (
              <Reveal
                as="li"
                key={slug}
                delay={(i % 9) * 50}
                // the last tile spans both columns on the 2-col phone grid so the grid never ends ragged
                className="h-full max-sm:last:col-span-2"
              >
                <div
                  style={{ "--brand": icon.display } as CSSProperties}
                  className="group glass relative flex h-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl px-3 py-6 text-center transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--brand)_45%,transparent)] hover:shadow-lg hover:shadow-slate-900/[0.05] sm:py-7"
                >
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--brand)_12%,transparent)] transition-transform duration-300 group-hover:scale-110">
                    <BrandMark slug={slug} className="h-6 w-6" />
                  </span>
                  <span className="relative">
                    <span className="block text-sm font-semibold leading-tight text-fg">{icon.title}</span>
                    <span className="mt-1 block text-xs text-fg-subtle">{t(`categories.${category}`)}</span>
                  </span>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <Reveal>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-fg-subtle">{t("note")}</p>
        </Reveal>
      </div>
    </section>
  );
}

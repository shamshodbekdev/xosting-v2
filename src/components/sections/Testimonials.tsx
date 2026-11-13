import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SpotlightCard } from "../ui/SpotlightCard";

/** `avatar` is a file in /public/avatars (portraits from randomuser.me) */
type Review = { name: string; role: string; text: string; avatar: string };

export function Testimonials() {
  const t = useTranslations("Testimonials");
  const reviews = t.raw("items") as Review[];

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="testimonials-title"
          eyebrow={t("eyebrow")}
          title={
            <>
              {t("title")} <span className="text-gradient">{t("titleHighlight")}</span>
            </>
          }
          subtitle={t("subtitle")}
        />

        <ul className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {reviews.map((r, i) => (
            <Reveal as="li" key={r.avatar} delay={(i % 3) * 0.1} className="h-full">
              <SpotlightCard className="group glass flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-500/30 sm:p-8">
                <Quote
                  aria-hidden="true"
                  className="absolute right-6 top-6 h-10 w-10 text-white/[0.05] transition-colors duration-500 group-hover:text-brand-400/20"
                />
                <div className="flex gap-1 text-amber-300" role="img" aria-label={t("rating")}>
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="relative mt-5 flex-1 text-[15px] leading-relaxed text-white/75">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figure className="mt-7 flex items-center gap-3.5 border-t border-white/[0.06] pt-6">
                  <span className="relative shrink-0">
                    <Image
                      src={`/avatars/${r.avatar}.jpg`}
                      alt={r.name}
                      width={48}
                      height={48}
                      sizes="48px"
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-white/10 transition duration-500 group-hover:ring-brand-400/40"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -inset-1 -z-10 rounded-full bg-gradient-to-br from-brand-500/40 to-cyan-glow/30 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
                    />
                  </span>
                  <figcaption className="min-w-0">
                    <div className="truncate font-medium text-white">{r.name}</div>
                    <div className="truncate text-sm text-white/45">{r.role}</div>
                  </figcaption>
                </figure>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

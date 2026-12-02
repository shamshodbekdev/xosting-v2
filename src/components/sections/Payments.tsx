import type { CSSProperties } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type Logo = { file: string; name: string; w: number; h: number };

/** What customers can really pay with: apps and cards on the CHECKOUT.UZ page, and HUMO transfers */
const LOGOS: Logo[] = [
  { file: "click-uz-icon.png", name: "Click", w: 480, h: 240 },
  { file: "payme-uz-icon.png", name: "Payme", w: 480, h: 140 },
  { file: "humo.png", name: "Humo", w: 480, h: 288 },
  { file: "uzcard.png", name: "Uzcard", w: 480, h: 192 },
  { file: "paynet.png", name: "Paynet", w: 480, h: 103 },
  { file: "oson.png", name: "Oson", w: 480, h: 173 },
  { file: "xazna.png", name: "Xazna", w: 480, h: 92 },
  { file: "paylov-uz.png", name: "Paylov", w: 192, h: 72 },
  { file: "plum-uz.png", name: "Plum", w: 183, h: 72 },
];
/** Repeated so one half of the track is wider than the screen */
const ROW: Logo[] = [...LOGOS, ...LOGOS];

function MarqueeRow({ logos, reverse, duration }: { logos: Logo[]; reverse?: boolean; duration: string }) {
  // The list is rendered twice so the -50% translate loops seamlessly
  const items = [...logos, ...logos];
  return (
    <div className="mask-fade-x flex overflow-hidden">
      <ul
        className={cn("marquee-track flex w-max shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5", reverse ? "animate-marquee-reverse" : "animate-marquee")}
        style={{ "--marquee-duration": duration } as CSSProperties}
      >
        {items.map((logo, i) => (
          <li
            key={`${logo.file}-${i}`}
            aria-hidden={i >= LOGOS.length}
            className="group flex h-16 w-36 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.92] px-5 shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:h-20 sm:w-44"
          >
            <Image
              src={`/payments/${logo.file}`}
              alt={i >= LOGOS.length ? "" : logo.name}
              width={logo.w}
              height={logo.h}
              sizes="140px"
              className="max-h-9 w-auto object-contain opacity-90 transition-opacity group-hover:opacity-100 sm:max-h-11"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Payments() {
  const t = useTranslations("Payments");

  return (
    <section id="payments" aria-labelledby="payments-title" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="payments-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      </div>
      <Reveal delay={0.1} className="mx-auto mt-14 flex max-w-[1600px] flex-col gap-4 sm:gap-5">
        <MarqueeRow logos={ROW} duration="40s" />
      </Reveal>
    </section>
  );
}

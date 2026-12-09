import type { CSSProperties } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { SectionHeading } from "../ui/SectionHeading";

/** Official marks taken from each company's own site (white lettering recoloured for a light tile) */
type Logo = { file: string; name: string; w: number; h: number };

/** What customers can really pay with: apps and cards on the CHECKOUT.UZ page, and HUMO transfers */
const LOGOS: Logo[] = [
  { file: "click.svg", name: "Click", w: 157, h: 40 },
  { file: "payme.svg", name: "Payme", w: 107, h: 36 },
  { file: "humo.png", name: "Humo", w: 190, h: 49 },
  { file: "uzcard.svg", name: "Uzcard", w: 105, h: 20 },
  { file: "paynet.svg", name: "Paynet", w: 91, h: 21 },
  { file: "oson.svg", name: "Oson", w: 106, h: 26 },
  { file: "xazna.png", name: "Xazna", w: 480, h: 92 },
  { file: "paylov.svg", name: "Paylov", w: 121, h: 40 },
  { file: "plum.svg", name: "Plum", w: 130, h: 46 },
];
export function Payments() {
  const t = useTranslations("Payments");

  return (
    <section id="payments" aria-labelledby="payments-title" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="payments-title" accent="sky" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      </div>
      {/* the strip scrolls by itself (transform only) and stops under the pointer;
          the second copy is hidden from screen readers */}
      <div className="mask-fade-x mt-14 flex overflow-hidden">
        <ul
          className="marquee-track flex w-max shrink-0 animate-marquee gap-4 pr-4"
          style={{ "--marquee-duration": "40s" } as CSSProperties}
        >
          {[...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
            <li
              key={`${logo.file}-${i}`}
              aria-hidden={i >= LOGOS.length}
              className={`flex h-16 w-36 shrink-0 items-center justify-center rounded-2xl border border-line px-5 shadow-sm transition-transform duration-300 hover:-translate-y-1 sm:h-20 sm:w-44 bg-white`}
            >
              <Image
                src={`/payments/${logo.file}`}
                alt={i >= LOGOS.length ? "" : logo.name}
                width={logo.w}
                height={logo.h}
                sizes="140px"
                loading="lazy"
                className="h-7 w-auto max-w-[112px] object-contain sm:h-8 sm:max-w-[128px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

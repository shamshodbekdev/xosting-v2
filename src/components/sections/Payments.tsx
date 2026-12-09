import type { CSSProperties } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { SectionHeading } from "../ui/SectionHeading";

/** `dark`: the logo has white lettering and needs a dark tile */
type Logo = { file: string; name: string; w: number; h: number; dark?: boolean };

/** What customers can really pay with: apps and cards on the CHECKOUT.UZ page, and HUMO transfers */
const LOGOS: Logo[] = [
  { file: "click-uz-icon.png", name: "Click", w: 480, h: 240 },
  { file: "payme-uz-icon.png", name: "Payme", w: 480, h: 140 },
  { file: "humo.png", name: "Humo", w: 480, h: 288 },
  { file: "uzcard.png", name: "Uzcard", w: 480, h: 192 },
  { file: "paynet.png", name: "Paynet", w: 480, h: 103 },
  { file: "oson.png", name: "Oson", w: 480, h: 173 },
  { file: "xazna.png", name: "Xazna", w: 480, h: 92 },
  { file: "paylov-uz.png", name: "Paylov", w: 192, h: 72, dark: true },
  { file: "plum-uz.png", name: "Plum", w: 183, h: 72, dark: true },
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
              className={`flex h-16 w-36 shrink-0 items-center justify-center rounded-2xl border border-line px-5 shadow-sm transition-transform duration-300 hover:-translate-y-1 sm:h-20 sm:w-44 ${logo.dark ? "bg-[#0f172a]" : "bg-white"}`}
            >
              <Image
                src={`/payments/${logo.file}`}
                alt={i >= LOGOS.length ? "" : logo.name}
                width={logo.w}
                height={logo.h}
                sizes="140px"
                loading="lazy"
                className="max-h-9 w-auto object-contain sm:max-h-11"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

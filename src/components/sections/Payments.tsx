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
        <SectionHeading id="payments-title" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      </div>
      <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-3 gap-3 px-4 sm:grid-cols-5 sm:gap-4 sm:px-6 lg:grid-cols-9 lg:px-8">
        {LOGOS.map((logo) => (
          <li
            key={logo.file}
            className={`flex h-16 items-center justify-center rounded-2xl border border-line px-3 sm:h-20 ${logo.dark ? "bg-[#0f172a]" : "bg-white"}`}
          >
            <Image
              src={`/payments/${logo.file}`}
              alt={logo.name}
              width={logo.w}
              height={logo.h}
              sizes="120px"
              loading="lazy"
              className="max-h-8 w-auto object-contain sm:max-h-9"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Each section keeps a small colour dot; the pill itself stays neutral. */
const DOTS = {
  blue: "bg-blue-500",
  emerald: "bg-emerald-500",
  violet: "bg-violet-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  sky: "bg-sky-500",
  teal: "bg-teal-500",
} as const;
type Accent = keyof typeof DOTS;

type Props = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  className?: string;
  id?: string;
  accent?: Accent;
};

export function SectionHeading({ eyebrow, title, subtitle, className, id, accent = "blue" }: Props) {
  return (
    <Reveal className={cn("mx-auto max-w-3xl text-center", className)}>
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-ink-800 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-fg-muted shadow-sm">
        <span className={cn("h-1.5 w-1.5 rounded-full", DOTS[accent])} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-fg sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-fg-subtle md:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

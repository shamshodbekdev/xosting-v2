import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Each section has its own accent so the page does not read as one shade of blue. */
export const ACCENTS = {
  blue: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300",
  violet: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300",
  amber: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300",
  rose: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300",
  sky: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300",
  teal: "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-300",
} as const;
export type Accent = keyof typeof ACCENTS;

const DOTS: Record<Accent, string> = {
  blue: "bg-blue-500",
  emerald: "bg-emerald-500",
  violet: "bg-violet-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  sky: "bg-sky-500",
  teal: "bg-teal-500",
};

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
      <p className={cn("mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em]", ACCENTS[accent])}>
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

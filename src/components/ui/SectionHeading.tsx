import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  className?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, subtitle, className, id }: Props) {
  return (
    <Reveal className={cn("mx-auto max-w-3xl text-center", className)}>
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-medium uppercase tracking-[0.18em] text-brand-300">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-400 to-cyan-glow" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/60 md:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

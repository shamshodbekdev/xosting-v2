import Image from "next/image";
import { cn } from "@/lib/utils";

/** `eager` = above-the-fold (navbar): load immediately with high priority */
export function Logo({ className, eager }: { className?: string; eager?: boolean }) {
  return (
    <Image
      src="/logo-full.png"
      alt="xosting.net"
      width={600}
      height={130}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      sizes="160px"
      // the "xosting" word is white in the file: inverted (hue kept) it reads dark on the light theme
      className={cn("h-7 w-auto hue-rotate-180 invert dark:hue-rotate-0 dark:invert-0", className)}
    />
  );
}

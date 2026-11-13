import type { SVGProps } from "react";
import { BRAND_ICONS } from "@/lib/brand-icons";

/** Official Telegram logo mark (lucide no longer ships brand icons). Inherits the text colour. */
export function TelegramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d={BRAND_ICONS.telegram.path} />
    </svg>
  );
}

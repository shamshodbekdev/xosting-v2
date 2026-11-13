import type { SVGProps } from "react";
import { BRAND_ICONS, type BrandSlug } from "@/lib/brand-icons";

type Props = SVGProps<SVGSVGElement> & {
  slug: BrandSlug;
  /** "display" = colour tuned for the dark theme, "brand" = official hex, "current" = inherit text colour */
  tone?: "display" | "brand" | "current";
  /** Accessible name; omit for decorative use */
  title?: string;
};

/** Official brand logo mark (Simple Icons), rendered inline as a single-path SVG. */
export function BrandMark({ slug, tone = "display", title, ...props }: Props) {
  const icon = BRAND_ICONS[slug];
  const fill = tone === "current" ? "currentColor" : tone === "brand" ? icon.color : icon.display;

  return (
    <svg
      viewBox="0 0 24 24"
      fill={fill}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
      {...props}
    >
      <path d={icon.path} />
    </svg>
  );
}

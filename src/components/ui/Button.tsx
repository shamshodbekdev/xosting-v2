import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "soft" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-medium tracking-tight transition-colors duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  // blue: the one main action of a block (domain search)
  primary:
    "bg-brand-600 text-white shadow-sm hover:bg-brand-500",
  // ink: strong but not blue, so it never competes with the search button
  dark: "bg-fg text-ink-950 shadow-sm hover:opacity-90",
  // tinted: small calls to action in the header
  soft: "border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-400/25 dark:bg-blue-400/10 dark:text-blue-200 dark:hover:bg-blue-400/20",
  secondary:
    "glass text-fg hover:border-line-strong hover:bg-card-strong",
  ghost: "text-fg-muted hover:bg-card-strong hover:text-fg",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-7 text-base",
};

export function buttonStyles(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type Common = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  external,
  ...props
}: Common & AnchorHTMLAttributes<HTMLAnchorElement> & { external?: boolean }) {
  return (
    <a
      className={buttonStyles(variant, size, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </a>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonStyles(variant, size, className)} {...props}>
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </button>
  );
}

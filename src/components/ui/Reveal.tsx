import type { HTMLAttributes } from "react";

type RevealProps = HTMLAttributes<HTMLElement> & {
  /** Render as a list item so it can live directly inside <ul>/<ol> */
  as?: "div" | "li";
};

/**
 * Plain wrapper. Sections used to fade in on scroll; that cost a blur filter and an
 * observer per block, so the content now simply renders.
 */
export function Reveal({ as = "div", children, ...props }: RevealProps) {
  const Comp = as;
  return <Comp {...props}>{children}</Comp>;
}

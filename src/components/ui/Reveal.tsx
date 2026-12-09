import type { CSSProperties, HTMLAttributes } from "react";

type RevealProps = HTMLAttributes<HTMLElement> & {
  /** Stagger in milliseconds */
  delay?: number;
  /** Render as a list item so it can live directly inside <ul>/<ol> */
  as?: "div" | "li";
};

/**
 * Fades and lifts its content in once, when it scrolls into view. Pure CSS (opacity and
 * transform) driven by one shared observer (RevealObserver), so it costs nothing per block.
 */
export function Reveal({ delay = 0, as = "div", style, children, ...props }: RevealProps) {
  const Comp = as;
  return (
    <Comp data-reveal="" style={delay ? ({ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties) : style} {...props}>
      {children}
    </Comp>
  );
}

"use client";

import { useEffect } from "react";

/** One IntersectionObserver for every [data-reveal] block on the page. */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __reveal?: boolean }).__reveal = true;
    if (!("IntersectionObserver" in window)) {
      root.classList.remove("reveal-ready");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}

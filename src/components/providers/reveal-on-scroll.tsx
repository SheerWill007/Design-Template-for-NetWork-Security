"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

/** Fades up every [data-reveal] element, in batches, as it enters the viewport. */
export function RevealOnScroll() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: Math.min(0.09, 0.5 / batch.length),
          overwrite: true,
        }),
    });
    // Fonts and layout can shift trigger positions after first paint.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  });

  return null;
}

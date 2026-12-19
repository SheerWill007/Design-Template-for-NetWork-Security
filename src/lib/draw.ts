"use client";

import { gsap } from "./gsap";

type DrawOptions = {
  duration?: number;
  stagger?: number;
  delay?: number;
  scrollTrigger?: ScrollTrigger.Vars;
};

/**
 * Line-drawing animation for every `[data-draw]` element inside `scope`
 * (they carry pathLength="1"). Fills fade in once their outline is drawn.
 * Already-dashed strokes are left alone.
 */
export function drawIn(scope: Element | null, { duration = 1.6, stagger = 0.015, delay = 0, scrollTrigger }: DrawOptions = {}) {
  if (!scope) return null;
  const els = gsap.utils
    .toArray<SVGElement>(scope.querySelectorAll("[data-draw]"))
    .filter((el) => !el.getAttribute("stroke-dasharray"));
  if (!els.length) return null;

  gsap.set(els, { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0 });
  const tl = gsap.timeline({ delay, scrollTrigger });
  tl.to(els, { strokeDashoffset: 0, duration, stagger, ease: "power2.inOut" }).to(
    els,
    { fillOpacity: 1, duration: 0.8, stagger: stagger / 2, ease: "power1.out" },
    `-=${duration * 0.6}`,
  );
  return tl;
}

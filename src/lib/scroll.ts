import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

/** Smooth-scroll to a selector like "#services", via Lenis when it is running. */
export function scrollToTarget(target: string, offset = -24) {
  if (instance) {
    instance.scrollTo(target, { offset, duration: 1.4 });
    return;
  }
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}

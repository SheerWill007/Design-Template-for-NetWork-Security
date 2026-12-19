"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Aceternity-style 3D card: tilts toward the cursor. Children marked with
 * `data-depth="40"` float forward by that many pixels.
 */
export function TiltCard({
  children,
  className,
  max = 8,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const card = inner.current;
      if (!el || !card || !window.matchMedia("(hover: hover)").matches) return;
      const rx = gsap.quickTo(card, "rotationX", { duration: 0.7, ease: "power3.out" });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.7, ease: "power3.out" });
      const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", card);

      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry(px * max * 2);
        rx(-py * max * 2);
      };
      const enter = () =>
        layers.forEach((l) => gsap.to(l, { z: Number(l.dataset.depth), duration: 0.6, ease: "power3.out" }));
      const leave = () => {
        rx(0);
        ry(0);
        layers.forEach((l) => gsap.to(l, { z: 0, duration: 0.6, ease: "power3.out" }));
      };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("[perspective:1400px]", className)}>
      <div ref={inner} className="h-full [transform-style:preserve-3d]">
        {children}
      </div>
    </div>
  );
}

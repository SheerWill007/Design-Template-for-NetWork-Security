"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Watermelon-style number ticker: counts up when scrolled into view. */
export function NumberTicker({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    `${prefix}${n.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const counter = { n: 0 };
      el.textContent = format(0);
      gsap.to(counter, {
        n: value,
        duration: 2.2,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = format(counter.n);
        },
      });
    },
    { scope: ref },
  );

  // Server render shows the final value, so the number is right without JS.
  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}

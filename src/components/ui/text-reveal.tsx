"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";

/**
 * Watermelon-style scroll text reveal: words darken from ghost grey to ink
 * as the block scrolls through the viewport. Words in `muted` stay grey.
 */
export function TextReveal({
  text,
  muted,
  className,
  as: Tag = "p",
}: {
  text: string;
  muted?: string;
  className?: string;
  as?: "p" | "h2" | "h3";
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      const split = SplitText.create(ref.current, { type: "words" });
      const words = split.words.filter((w) => !(w as HTMLElement).closest("[data-muted]"));
      gsap.fromTo(
        words,
        { color: "#b3bbd4" },
        {
          color: "#1a2142",
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 55%", scrub: 0.5 },
        },
      );
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={cn(className)}>
      {text}
      {muted && (
        <>
          {" "}
          <span data-muted className="text-signal">
            {muted}
          </span>
        </>
      )}
    </Tag>
  );
}

"use client";

import { useRef } from "react";
import { process } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { Label, SectionHead } from "../ui/blueprint";

/** Timeline: an orange line fills across the steps as you scroll (Aceternity timeline idea). */
export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const steps = root.current?.querySelector("[data-steps]");
      gsap.fromTo(
        "[data-fill]",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: steps, start: "top 75%", end: "bottom 60%", scrub: 0.6 } },
      );
      gsap.utils.toArray<HTMLElement>("[data-node]").forEach((n, i) => {
        gsap.fromTo(
          n,
          { backgroundColor: "#f1efe9", color: "#262624" },
          {
            backgroundColor: "#ff4a1c",
            color: "#ffffff",
            borderColor: "#ff4a1c",
            scrollTrigger: { trigger: steps, start: `top+=${i * 18}% 72%`, toggleActions: "play none none reverse" },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root} className="border-b border-line">
      <SectionHead
        kicker="Our proven process"
        title={
          <>
            From security audit <span className="text-ghost">to continuous defense</span>
          </>
        }
        note="A clear, three-stage engagement. You always know what we're doing, why, and what happens next."
      />
      <div data-steps className="relative">
        <div className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-line md:block">
          <div data-fill className="h-full origin-left bg-signal" />
        </div>
        <div className="grid md:grid-cols-3">
          {process.map((p) => (
            <article key={p.step} className="group relative border-b border-line px-5 pb-10 pt-8 md:border-b-0 md:border-r md:px-8 md:last:border-r-0">
              <div className="flex items-center gap-4">
                <span data-node className="relative z-10 grid size-10 place-items-center border border-ink bg-paper font-mono text-xs">
                  {p.step}
                </span>
                <Label className="text-mute">Step {p.step}</Label>
              </div>
              <h3 className="display mt-12 text-3xl transition-transform duration-500 group-hover:-translate-y-1">{p.title}</h3>
              <p className="mt-4 max-w-sm text-[15px] leading-snug text-ink-soft">{p.body}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="label border border-dashed border-line px-2 py-1 transition-colors duration-300 group-hover:border-ink">
                    {t}
                  </li>
                ))}
              </ul>
              <span className="display pointer-events-none absolute bottom-4 right-6 text-[7rem] leading-none text-ink/[0.04] transition-colors duration-500 group-hover:text-signal/15">
                {p.step}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

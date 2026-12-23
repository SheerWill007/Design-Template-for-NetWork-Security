"use client";

import { useRef } from "react";
import { problems } from "@/lib/content";
import { drawIn } from "@/lib/draw";
import { useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { IconOutage, IconShield, IconSilos, IconWatch } from "../drawings";
import { Label, SectionHead } from "../ui/blueprint";

const icons = { outage: IconOutage, shield: IconShield, watch: IconWatch, silos: IconSilos };

export function Problems() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      root.current?.querySelectorAll("[data-cell]").forEach((cell, i) => {
        drawIn(cell, { duration: 1.4, delay: i * 0.12, scrollTrigger: { trigger: cell, start: "top 80%" } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="border-b border-line">
      <SectionHead
        kicker="Problems"
        title="Most networks only get attention when they fail"
        note="Infrastructure is easy to ignore until it costs you a day of revenue or a breach report. The fixes are rarely complicated, but they have to be designed in, not patched on."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4">
        {problems.map((p, i) => {
          const Icon = icons[p.icon];
          return (
            <article
              key={p.title}
              data-cell
              className="group relative flex flex-col border-b border-line sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <div className="flex items-center justify-between px-5 pt-5 md:px-6">
                <Label className="text-mute">{["Downtime", "Exposure", "Visibility", "Fragmentation"][i]}</Label>
                <Label className="text-mute">[{String(i + 1).padStart(2, "0")}]</Label>
              </div>
              <div className="dash-x mt-4" />
              <div className="relative grid h-56 place-items-center overflow-hidden">
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-paper-2 transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
                <Icon className="relative size-32 text-ink-soft transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2 group-hover:scale-110 group-hover:text-ink" />
              </div>
              <div className="dash-x" />
              <div className="flex flex-1 flex-col gap-4 px-5 py-6 md:px-6">
                <h3 className="display text-2xl">{p.title}</h3>
                <p className="text-[14px] leading-snug text-ink-soft">{p.body}</p>
              </div>
              <span className="absolute left-0 top-0 h-[3px] w-0 bg-signal transition-all duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:w-full" />
            </article>
          );
        })}
      </div>
    </section>
  );
}

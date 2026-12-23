"use client";

import { useRef } from "react";
import { stats, whyUs } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { Label, SectionHead } from "../ui/blueprint";
import { NumberTicker } from "../ui/number-ticker";

export function WhyUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Uptime bars fill one after another like a status page.
      gsap.from("[data-bar]", {
        scaleY: 0,
        transformOrigin: "bottom",
        duration: 0.5,
        stagger: 0.012,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-bars]", start: "top 85%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="border-b border-line">
      <SectionHead
        kicker="Why NSI Security"
        title={
          <>
            Enterprise reliability, <span className="text-flow">proven security</span>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="group relative border-b border-line px-5 py-8 md:px-8 md:py-10 [&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0"
          >
            <Label className="text-mute">[{String(i + 1).padStart(2, "0")}]</Label>
            <p className="display text-flow mt-8 w-fit whitespace-nowrap text-[2.5rem] normal-case tabular-nums sm:text-6xl lg:text-5xl xl:text-6xl">
              <NumberTicker value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="label mt-3">{s.label}</p>
            <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-flow transition-all duration-700 group-hover:w-full" />
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_1.4fr]">
        <div className="border-b border-line px-5 py-8 md:px-8 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between">
            <Label>Uptime monitor (illustrative)</Label>
            <Label className="text-signal">99.99% SLA</Label>
          </div>
          <div data-bars className="mt-6 flex h-24 items-end gap-[3px]">
            {Array.from({ length: 90 }, (_, i) => (
              <span
                key={i}
                data-bar
                className={i === 61 ? "h-[55%] flex-1 bg-flow" : "h-full flex-1 bg-ink/85"}
                title={i === 61 ? "Planned maintenance window" : undefined}
              />
            ))}
          </div>
          <div className="mt-3 flex justify-between">
            <Label className="text-mute">90 days ago</Label>
            <Label className="text-mute">Today</Label>
          </div>
          <p className="mt-8 max-w-sm text-[14px] leading-snug text-ink-soft">
            Redundant cores, dual-homed links and automated failover keep you online, even during maintenance.
          </p>
        </div>

        <ul>
          {whyUs.map((w, i) => (
            <li key={w.title} className="group relative overflow-hidden border-b border-line last:border-b-0">
              <span className="absolute inset-0 origin-left scale-x-0 bg-flow transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100" />
              <div className="relative grid grid-cols-[3rem_1fr] items-baseline gap-x-4 px-5 py-5 md:grid-cols-[3rem_10rem_1fr] md:px-8">
                <Label className="text-mute transition-colors group-hover:text-white/70">0{i + 1}</Label>
                <span className="display text-xl transition-colors group-hover:text-white md:text-2xl">{w.kicker}</span>
                <p className="col-start-2 text-[14px] leading-snug text-ink-soft transition-colors group-hover:text-white md:col-start-3">
                  <span className="font-semibold uppercase text-ink transition-colors group-hover:text-white">{w.title}.</span> {w.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

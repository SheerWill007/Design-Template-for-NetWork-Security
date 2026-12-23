"use client";

import { useRef } from "react";
import { about, certifications } from "@/lib/content";
import { drawIn } from "@/lib/draw";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { Label, LineButton } from "../ui/blueprint";
import { InfiniteMarquee } from "../ui/infinite-marquee";
import { TextReveal } from "../ui/text-reveal";

/** Tall wireframe tower drawn line-by-line, scrubbed by scroll. */
function TowerDrawing() {
  const floors = 16;
  return (
    <svg viewBox="0 0 400 520" className="h-full w-full" fill="none" aria-hidden>
      <g className="stroke-ink" strokeWidth={0.8}>
        {/* orange sun behind */}
        <defs>
          <linearGradient id="sun-flow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#26aae1" />
            <stop offset="0.5" stopColor="#2f63e6" />
            <stop offset="1" stopColor="#6d4be6" />
          </linearGradient>
        </defs>
        <circle data-sun cx="250" cy="120" r="62" fill="url(#sun-flow)" className="stroke-none" />
        <path data-draw pathLength={1} d="M140 90 220 60l80 30v400l-80 22-80-22Z" className="fill-paper" />
        <path data-draw pathLength={1} d="M220 60v452M140 90l80 22 80-22" />
        <path data-draw pathLength={1} d="M220 112 300 90v400l-80 22Z" className="fill-[#dce3f3]" />
        {Array.from({ length: floors }, (_, i) => {
          const y = 112 + i * 24;
          return (
            <g key={i}>
              <path data-draw pathLength={1} d={`M140 ${y - 22 + 22} L220 ${y + 0} L300 ${y - 22}`} strokeWidth={0.5} />
            </g>
          );
        })}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={`v${i}`} data-draw pathLength={1} d={`M${150 + i * 10} ${93 + i * 2.8} V${494 + i * 2.8}`} strokeWidth={0.4} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={`w${i}`} data-draw pathLength={1} d={`M${230 + i * 10} ${109 - i * 2.8} V${509 - i * 2.8}`} strokeWidth={0.4} />
        ))}
        {/* antenna */}
        <path data-draw pathLength={1} d="M220 60V18M210 30h20M206 42h28" />
        <circle cx="220" cy="16" r="3" className="fill-signal stroke-none" />
        {/* signal arcs */}
        {[16, 28, 40].map((r) => (
          <path key={r} d={`M${220 - r} ${16 - r * 0.2} A ${r} ${r} 0 0 1 ${220 + r} ${16 - r * 0.2}`} className="stroke-signal" strokeDasharray="2 3" />
        ))}
        {/* ground */}
        <path data-draw pathLength={1} d="M20 512h360" className="stroke-ink/40" />
        <path d="M40 500h120M280 500h100" className="stroke-ink/30" strokeDasharray="4 4" />
      </g>
    </svg>
  );
}

export function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const art = root.current?.querySelector("[data-art]") ?? null;
      drawIn(art, {
        duration: 1,
        stagger: 0.02,
        scrollTrigger: { trigger: art, start: "top 80%", end: "bottom 60%", scrub: 0.6 },
      });
      gsap.from("[data-sun]", {
        scale: 0,
        transformOrigin: "250px 120px",
        ease: "back.out(1.4)",
        duration: 1.2,
        scrollTrigger: { trigger: art, start: "top 60%" },
      });
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="grid border-b border-line md:grid-cols-2">
      <div data-art className="relative h-[60svh] min-h-[420px] overflow-hidden border-b border-line p-8 md:h-auto md:min-h-[640px] md:border-b-0 md:border-r">
        <Label className="absolute left-6 top-6 text-mute">Get to know NSI Security</Label>
        <TowerDrawing />
      </div>
      <div className="flex flex-col">
        <div className="flex flex-1 flex-col justify-center gap-10 px-5 py-14 md:px-12 lg:px-20">
          <TextReveal
            as="h2"
            text="Your network should never be the reason business slows down. NSI Security engineers the infrastructure, interfaces and software, so you can stay focused on growth,"
            muted="not downtime."
            className="display text-3xl leading-[1.02] md:text-[2.6rem]"
          />
          <div data-reveal>
            <LineButton href="#services">Learn more</LineButton>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="flex items-center justify-between border-b border-line px-5 py-3 md:px-6">
            <Label>Certified &amp; capable</Label>
            <Label className="text-mute">[{String(certifications.length).padStart(2, "0")}]</Label>
          </div>
          <InfiniteMarquee
            items={certifications}
            duration={30}
            renderItem={(c) => (
              <span className="flex h-20 w-40 items-center justify-center border-x border-dashed border-line text-lg font-semibold tracking-tight text-ink-soft transition-colors duration-300 hover:bg-ink hover:text-paper">
                {c}
              </span>
            )}
          />
          <p className="label border-t border-line px-5 py-3 text-mute md:px-6">{about.points[0]}.</p>
        </div>
      </div>
    </section>
  );
}

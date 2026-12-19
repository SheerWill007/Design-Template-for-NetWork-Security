"use client";

import { useRef } from "react";
import { story } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { Frame, Label } from "../ui/blueprint";

// Office floor plan, viewBox 640 x 460. Wall segments: x, y, w, h.
const walls = [
  [40, 40, 180, 10], [250, 40, 200, 10], [480, 40, 120, 10],
  [40, 40, 10, 140], [40, 210, 10, 210],
  [590, 40, 10, 260], [590, 330, 10, 90],
  [40, 410, 230, 10], [320, 410, 280, 10],
  [50, 170, 130, 8], [215, 170, 135, 8],
  [350, 40, 8, 190], [350, 262, 8, 148],
  [358, 240, 120, 8], [510, 240, 80, 8],
  [180, 178, 8, 102], [50, 280, 90, 8], [168, 280, 20, 8],
];

const rooms = [
  { x: 200, y: 110, t: "Open office A" },
  { x: 474, y: 140, t: "Conference" },
  { x: 115, y: 196, t: "Server room" },
  { x: 270, y: 300, t: "Open office B" },
  { x: 115, y: 330, t: "SOC" },
  { x: 474, y: 330, t: "Reception" },
];

const rack = { x: 92, y: 212, w: 46, h: 44 };
const aps = [
  [200, 132],
  [474, 162],
  [270, 352],
  [474, 362],
  [115, 372],
];
const runs = [
  "M138 234 H200 V132",
  "M138 234 H215 V150 H474 V162",
  "M138 234 H270 V352",
  "M138 234 H330 V380 H474 V362",
  "M115 256 V372",
];
const threats = [
  { x: 295, y: 415, label: "Port scan blocked" },
  { x: 235, y: 45, label: "Phishing C2 blocked" },
  { x: 595, y: 315, label: "Brute force blocked" },
];

// Deterministic scatter for each wall piece.
const scatter = (i: number) => {
  const r = (s: number) => {
    const v = Math.sin(i * 91.7 + s * 47.3) * 10000;
    return v - Math.floor(v);
  };
  return { x: (r(1) - 0.5) * 360, y: (r(2) - 0.5) * 260, rotation: (r(3) - 0.5) * 70 };
};

function Dimension({ x1, y1, x2, y2, text, vertical = false }: { x1: number; y1: number; x2: number; y2: number; text: string; vertical?: boolean }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g data-dim className="stroke-ink/50" strokeWidth={0.6}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {vertical ? (
        <>
          <line x1={x1 - 4} y1={y1} x2={x1 + 4} y2={y1} />
          <line x1={x2 - 4} y1={y2} x2={x2 + 4} y2={y2} />
        </>
      ) : (
        <>
          <line x1={x1} y1={y1 - 4} x2={x1} y2={y1 + 4} />
          <line x1={x2} y1={y2 - 4} x2={x2} y2={y2 + 4} />
        </>
      )}
      <text
        x={vertical ? mx - 6 : mx}
        y={vertical ? my : my - 5}
        className="fill-ink-soft stroke-none font-mono"
        fontSize="8"
        textAnchor="middle"
        transform={vertical ? `rotate(-90 ${mx - 6} ${my})` : undefined}
      >
        {text}
      </text>
    </g>
  );
}

export function NetworkStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);
      const wallEls = q("[data-wall]");
      const steps = q("[data-step]");

      gsap.set(wallEls, { transformOrigin: "50% 50%", opacity: 0, fillOpacity: 0 });
      wallEls.forEach((w, i) => gsap.set(w, scatter(i)));
      gsap.set(q("[data-dim], [data-room]"), { opacity: 0 });
      gsap.set(q("[data-run]"), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q("[data-node]"), { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(q("[data-threat]"), { scale: 0, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(steps, { opacity: 0, y: 12 });
      gsap.set(q("[data-panel]"), { opacity: 0, y: 30 });
      gsap.set(q("[data-statement='1']"), { opacity: 0, y: 40 });

      const showStep = (tl: gsap.core.Timeline, i: number, at: number) => {
        if (i > 0) tl.to(steps[i - 1], { opacity: 0, y: -12, duration: 0.3 }, at);
        tl.to(steps[i], { opacity: 1, y: 0, duration: 0.3 }, at + 0.2);
      };

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: q("[data-pin]")[0],
          start: "top top",
          end: "+=480%",
          pin: true,
          scrub: 0.8,
        },
      });

      tl.to(q("[data-progress]"), { scaleX: 1, ease: "none", duration: 8 }, 0)
        // statements
        .to(q("[data-statement='0']"), { color: "#c9c7c0", duration: 0.6 }, 0.2)
        .to(q("[data-statement='0']"), { opacity: 0, y: -40, duration: 0.5 }, 0.8)
        .to(q("[data-statement='1']"), { opacity: 1, y: 0, duration: 0.5 }, 0.9)
        .to(q("[data-statement='1']"), { color: "#c9c7c0", duration: 0.6 }, 1.6)
        // plan pieces appear scattered, then assemble
        .to(wallEls, { opacity: 1, duration: 0.5, stagger: 0.02 }, 1.9)
        .to(q("[data-statement='1']"), { opacity: 0, duration: 0.6 }, 2.2)
        .to(q("[data-panel]"), { opacity: 1, y: 0, duration: 0.4 }, 2.2)
        .to(wallEls, { x: 0, y: 0, rotation: 0, duration: 1.4, stagger: 0.015, ease: "power3.inOut" }, 2.4)
        // solidify + annotate
        .to(wallEls, { fillOpacity: 1, duration: 0.6, stagger: 0.01 }, 4)
        .to(q("[data-dim]"), { opacity: 1, duration: 0.5, stagger: 0.05 }, 4.2)
        .to(q("[data-room]"), { opacity: 1, duration: 0.5, stagger: 0.05 }, 4.4)
        // network
        .to(q("[data-node]"), { scale: 1, duration: 0.4, stagger: 0.06, ease: "back.out(2)" }, 5.2)
        .to(q("[data-run]"), { strokeDashoffset: 0, duration: 0.9, stagger: 0.08 }, 5.4)
        // threats
        .to(q("[data-threat]"), { scale: 1, opacity: 1, duration: 0.4, stagger: 0.15, ease: "back.out(2.5)" }, 6.6)
        .to({}, { duration: 0.6 }, 7.4);

      showStep(tl, 0, 2.2);
      showStep(tl, 1, 3.2);
      showStep(tl, 2, 5.0);
      showStep(tl, 3, 6.4);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="border-b border-line" aria-label="How we build your network">
      <div data-pin className="relative h-svh overflow-hidden bg-paper">
        <Frame />

        {/* statements */}
        {story.statements.map((s, i) => (
          <h2
            key={s}
            data-statement={i}
            className="display pointer-events-none absolute inset-x-6 top-1/2 -translate-y-1/2 text-center text-4xl sm:text-6xl md:text-7xl"
          >
            {s}
          </h2>
        ))}

        {/* floor plan */}
        <div className="absolute inset-x-4 bottom-44 top-16 md:inset-x-[18%] md:bottom-10 md:top-10">
          <svg viewBox="0 0 640 460" className="h-full w-full overflow-visible" fill="none">
            <Dimension x1={40} y1={22} x2={600} y2={22} text="18 400" />
            <Dimension x1={40} y1={22} x2={350} y2={22} text="10 200" />
            <Dimension x1={22} y1={40} x2={22} y2={420} text="12 600" vertical />
            <Dimension x1={618} y1={40} x2={618} y2={240} text="6 600" vertical />
            <Dimension x1={40} y1={438} x2={270} y2={438} text="7 600" />
            <Dimension x1={320} y1={438} x2={600} y2={438} text="9 200" />

            {/* windows in the gaps */}
            <g data-dim className="stroke-ink/40" strokeWidth={0.6}>
              {[
                [220, 250, 44],
                [450, 480, 44],
              ].map(([a, b, y]) => (
                <g key={a}>
                  <line x1={a} y1={y - 2} x2={b} y2={y - 2} />
                  <line x1={a} y1={y + 2} x2={b} y2={y + 2} />
                </g>
              ))}
              <path d="M270 410a50 50 0 0 1 50-0" />
              <path d="M140 284a28 28 0 0 1 28 0" />
              <path d="M180 174a35 35 0 0 1 35 0" />
            </g>

            {walls.map(([x, y, w, h], i) => (
              <rect key={i} data-wall x={x} y={y} width={w} height={h} className="fill-ink stroke-ink" strokeWidth={0.8} />
            ))}

            {rooms.map((r) => (
              <text key={r.t} data-room x={r.x} y={r.y} textAnchor="middle" className="fill-mute font-mono uppercase" fontSize="8" letterSpacing="0.5">
                {r.t}
              </text>
            ))}

            {/* cable runs */}
            {runs.map((d, i) => (
              <path key={i} data-run d={d} pathLength={1} className="stroke-signal" strokeWidth={1.4} strokeLinejoin="round" />
            ))}

            {/* core rack */}
            <g data-node>
              <rect x={rack.x} y={rack.y} width={rack.w} height={rack.h} className="fill-paper stroke-ink" strokeWidth={1.2} />
              <path d={`M${rack.x} ${rack.y}l${rack.w} ${rack.h}M${rack.x + rack.w} ${rack.y}l${-rack.w} ${rack.h}`} className="stroke-ink" strokeWidth={0.6} />
              <rect x={rack.x + rack.w - 9} y={rack.y + 4} width="5" height="5" className="fill-signal" />
            </g>
            {/* access points */}
            {aps.map(([x, y], i) => (
              <g key={i} data-node>
                <circle cx={x} cy={y} r="9" className="fill-paper stroke-ink" strokeWidth={1.2} />
                <circle cx={x} cy={y} r="3" className="fill-ink" />
                <path d={`M${x - 14} ${y - 8}a16 16 0 0 1 28 0`} className="stroke-ink/40" strokeWidth={0.8} />
              </g>
            ))}

            {/* threats stopped at the edge */}
            {threats.map((t) => (
              <g key={t.label} data-threat>
                <rect x={t.x - 9} y={t.y - 9} width="18" height="18" className="fill-signal" />
                <path d={`M${t.x - 4} ${t.y - 4}l8 8M${t.x + 4} ${t.y - 4}l-8 8`} className="stroke-white" strokeWidth={1.6} />
                <g transform={`translate(${t.x + (t.x > 500 ? -14 : 14)} ${t.y + (t.y < 100 ? -16 : 22)})`}>
                  <rect
                    x={t.x > 500 ? -112 : 0}
                    y="-10"
                    width="112"
                    height="16"
                    className="fill-ink"
                  />
                  <text x={t.x > 500 ? -106 : 6} y="1" className="fill-paper font-mono uppercase" fontSize="7.5">
                    {t.label}
                  </text>
                </g>
              </g>
            ))}
          </svg>
        </div>

        {/* intro panel */}
        <div data-panel className="absolute bottom-6 left-4 right-4 border border-ink bg-paper md:left-8 md:right-auto md:w-80">
          <div className="bg-ink px-3 py-2">
            <Label className="font-semibold text-paper">Introduction</Label>
          </div>
          <div className="relative h-28 px-3 py-3">
            {story.steps.map((s) => (
              <p key={s} data-step className="absolute inset-x-3 top-3 text-[15px] leading-snug text-ink-soft">
                {s}
              </p>
            ))}
          </div>
          <p className="label px-3 pb-2 text-ghost">[Scroll to continue]</p>
          <div className="h-1.5 bg-paper-2">
            <div data-progress className="h-full origin-left scale-x-0 bg-ink" />
          </div>
        </div>

        <div className="absolute bottom-6 right-8 hidden flex-col gap-1.5 lg:flex">
          <Label className="text-mute">Legend</Label>
          <span className="label flex items-center gap-2"><span className="size-2.5 border border-ink" /> Core rack</span>
          <span className="label flex items-center gap-2"><span className="size-2.5 rounded-full border border-ink" /> Access point</span>
          <span className="label flex items-center gap-2"><span className="h-px w-2.5 bg-signal" /> Cable run</span>
          <span className="label flex items-center gap-2"><span className="size-2.5 bg-signal" /> Threat blocked</span>
        </div>
      </div>
    </section>
  );
}

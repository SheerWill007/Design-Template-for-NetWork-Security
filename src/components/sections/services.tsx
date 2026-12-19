"use client";

import { Cloud, Headset } from "lucide-react";
import { useRef } from "react";
import { services } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { CodeWire, DashboardWire } from "../drawings";
import { Label, LineButton, Plus, SectionHead } from "../ui/blueprint";

function NetworkPanel() {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 400 260" className="h-full w-full" fill="none" aria-hidden>
        <g className="stroke-ink" strokeWidth={0.8}>
          <path d="M30 30h340v200H30Z" strokeWidth={6} className="stroke-ink" />
          <path d="M200 30v120M30 150h120M250 150h120" strokeWidth={4} className="stroke-ink/70" />
          <rect x="40" y="40" width="150" height="100" className="fill-signal stroke-none" data-zone />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={60 + i * 24} y="80" width="14" height="22" className="fill-paper/90 stroke-ink" />
          ))}
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={240 + i * 50} cy="90" r="7" className="fill-paper" />
          ))}
          <path d="M60 200h80M240 200h100" className="stroke-ink/40" strokeDasharray="3 3" />
        </g>
      </svg>
      <div
        data-alert
        className="absolute bottom-3 right-3 w-52 border border-ink bg-paper shadow-[4px_4px_0_0_#262624] md:bottom-5 md:right-5 md:w-60"
      >
        <div className="flex items-center justify-between bg-ink px-2.5 py-1.5">
          <span className="font-mono text-[9px] uppercase text-paper">NetSec SOC</span>
          <span className="size-1.5 animate-pulse rounded-full bg-signal" />
        </div>
        <div className="p-2.5">
          <p className="font-mono text-[9px] uppercase text-signal">Alert #01</p>
          <p className="mt-1 text-[12px] font-semibold uppercase leading-tight">Unusual traffic on VLAN 20</p>
          <p className="mt-1 text-[10px] leading-snug text-ink-soft">Lateral movement attempt from an unmanaged device.</p>
          <div className="mt-2 bg-paper-2 p-2">
            <p className="font-mono text-[8.5px] uppercase text-ink-soft">Action taken</p>
            <p className="text-[10px] leading-snug">Device isolated · micro-segment enforced</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const rows = [
  { key: "networking" as const, visual: <NetworkPanel /> },
  { key: "design" as const, visual: <DashboardWire className="max-h-full" /> },
  { key: "development" as const, visual: <CodeWire className="w-full max-w-sm" /> },
];

export function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      root.current?.querySelectorAll("[data-row]").forEach((row) => {
        const visual = row.querySelector("[data-visual]");
        gsap.fromTo(
          visual,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: row, start: "top 75%" },
          },
        );
        const alert = row.querySelector("[data-alert]");
        if (alert)
          gsap.from(alert, { y: 40, opacity: 0, duration: 0.9, ease: "back.out(1.6)", delay: 0.9, scrollTrigger: { trigger: row, start: "top 75%" } });
      });
    },
    { scope: root },
  );

  return (
    <section id="services" ref={root} className="border-b border-line">
      <SectionHead
        kicker="Our core services"
        title={
          <>
            Networking, design &amp; development <span className="text-ghost">under one roof</span>
          </>
        }
        note="Three disciplines, one accountable team. Your infrastructure, interfaces and software are designed to work together from day one."
      />

      {rows.map(({ key, visual }) => {
        const s = services[key];
        return (
          <div key={key} data-row className="group grid border-b border-line md:grid-cols-[1fr_1.5fr_1fr]">
            <div className="flex flex-col justify-between gap-10 px-5 py-8 md:px-8 md:py-10">
              <Label className="text-mute">[{s.index}]</Label>
              <h3 className="display text-3xl transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">{s.title}</h3>
            </div>
            <div className="relative border-y border-line md:border-x md:border-y-0">
              <Plus className="-left-[6px] -top-[6px] hidden md:block" />
              <Plus className="-right-[6px] -top-[6px] hidden md:block" />
              <div
                data-visual
                className="blueprint-grid flex h-72 items-center justify-center overflow-hidden p-5 transition-colors duration-500 group-hover:bg-paper-2/60 md:h-[22rem] md:p-8"
              >
                <div className="flex h-full w-full items-center justify-center transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.03]">
                  {visual}
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-8 px-5 py-8 md:px-8 md:py-10">
              <div>
                <p className="text-[15px] leading-snug text-ink-soft">{s.blurb}</p>
                <ul className="mt-6">
                  {s.items.map((it) => (
                    <li key={it} className="label flex items-center gap-3 border-t border-dashed border-line py-2.5 last:border-b">
                      <span className="size-1.5 bg-signal" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <LineButton href="#contact">Start a project</LineButton>
              </div>
            </div>
          </div>
        );
      })}

      <div className="grid md:grid-cols-2">
        {[
          { ...services.cloud, icon: Cloud },
          { ...services.support, icon: Headset },
        ].map((s, i) => (
          <div
            key={s.title}
            className="group relative flex items-center gap-6 overflow-hidden border-line px-5 py-8 md:px-8 [&:first-child]:border-b md:[&:first-child]:border-b-0 md:[&:first-child]:border-r"
          >
            <span className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100" />
            <span className="relative grid size-14 shrink-0 place-items-center border border-line transition-colors duration-500 group-hover:border-signal group-hover:bg-signal">
              <s.icon className="size-6 transition-colors duration-500 group-hover:text-white" strokeWidth={1.4} />
            </span>
            <div className="relative">
              <Label className="text-mute transition-colors duration-500 group-hover:text-paper/60">[0{i + 4}]</Label>
              <h3 className="display mt-1 text-2xl transition-colors duration-500 group-hover:text-paper">{s.title}</h3>
              <p className="mt-1 text-[14px] text-ink-soft transition-colors duration-500 group-hover:text-paper/70">{s.blurb}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

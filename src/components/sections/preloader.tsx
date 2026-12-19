"use client";

import { useRef } from "react";
import { preloader } from "@/lib/content";
import { drawIn } from "@/lib/draw";
import { gsap, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/scroll";
import { prefersReducedMotion } from "@/lib/utils";
import { IsoRacks } from "../drawings";

export const PRELOADER_DONE = "netsec:preloader-done";

function finish() {
  (window as unknown as { __netsecReady?: boolean }).__netsecReady = true;
  window.dispatchEvent(new Event(PRELOADER_DONE));
}

/** Boot-sequence intro: a scan line sweeps the rack drawing while a counter runs to 100%. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        el.style.display = "none";
        finish();
        return;
      }
      window.scrollTo(0, 0);
      // Lenis is created in a parent effect that may run after this one.
      const stop = () => getLenis()?.stop();
      stop();
      requestAnimationFrame(stop);

      const counter = { v: 0 };
      const pct = el.querySelector<HTMLElement>("[data-pct]");
      const lines = el.querySelectorAll("[data-boot]");
      const tl = gsap.timeline();

      tl.add(drawIn(el.querySelector("[data-art]"), { duration: 2, stagger: 0.008 }) ?? gsap.timeline(), 0)
        .to(
          counter,
          {
            v: 100,
            duration: 2.6,
            ease: "power2.inOut",
            onUpdate: () => {
              if (pct) pct.textContent = `${Math.round(counter.v)}%`;
            },
          },
          0,
        )
        .fromTo("[data-scan]", { top: "8%" }, { top: "92%", duration: 2.6, ease: "power2.inOut" }, 0)
        .from(lines, { opacity: 0, x: -8, duration: 0.3, stagger: 0.36 }, 0.2)
        .from("[data-spec]", { opacity: 0, y: 10, duration: 0.6, stagger: 0.1 }, 0.1)
        .from("[data-intro-title] span", { yPercent: 110, duration: 1, stagger: 0.08, ease: "expo.out" }, 0.3)
        .to(el, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "+=0.25")
        .add(() => {
          getLenis()?.start();
          finish();
        }, "-=0.55")
        .set(el, { display: "none" });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="fixed inset-0 z-[90] overflow-hidden bg-paper" aria-hidden>
      <div className="absolute inset-2 border border-line">
        <div className="absolute inset-x-[18%] inset-y-[10%] md:inset-x-[30%]" data-art>
          <IsoRacks />
        </div>

        <div data-scan className="absolute inset-x-0 top-[8%] flex items-center">
          <span data-pct className="label pl-4 text-signal">
            0%
          </span>
          <span className="ml-3 h-px flex-1 bg-signal" />
        </div>

        <div className="absolute bottom-6 left-5 md:left-8">
          <p data-intro-title className="display text-3xl md:text-5xl">
            <span className="block overflow-hidden">
              <span className="block">Engineered</span>
            </span>
            <span className="block overflow-hidden">
              <span className="block">by NetSec</span>
            </span>
            <span className="block overflow-hidden">
              <span className="block">Infotech</span>
            </span>
          </p>
        </div>

        <div className="absolute bottom-6 right-5 hidden gap-12 md:right-8 md:flex">
          <div className="w-72">
            <p data-spec className="label border-b border-dashed border-line pb-2">
              Welcome to NetSec Infotech
            </p>
            {preloader.spec.map(([k, v]) => (
              <div data-spec key={k} className="label mt-2 grid grid-cols-[80px_1fr] normal-case">
                <span className="uppercase text-mute">{k}</span>
                <span>: {v}</span>
              </div>
            ))}
          </div>
          <ol className="w-56">
            {preloader.boot.map((b, i) => (
              <li data-boot key={b} className="label leading-5">
                {String(i + 1).padStart(3, "0")} {b}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

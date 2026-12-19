"use client";

import { ArrowRight, Hexagon } from "lucide-react";
import { useRef } from "react";
import { tagline } from "@/lib/content";
import { drawIn } from "@/lib/draw";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scroll";
import { prefersReducedMotion } from "@/lib/utils";
import { IsoRacks } from "../drawings";
import { Frame } from "../ui/blueprint";
import { InfiniteMarquee } from "../ui/infinite-marquee";
import { TiltCard } from "../ui/tilt-card";
import { PRELOADER_DONE } from "./preloader";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const title = el?.querySelector<HTMLElement>("h1");
      if (!el || !title) return;
      if (prefersReducedMotion()) {
        gsap.set(title, { visibility: "visible" });
        return;
      }

      const split = SplitText.create(title, { type: "lines,words", mask: "lines" });
      gsap.set(title, { visibility: "visible" });
      const draw = drawIn(el.querySelector("[data-art]"), { duration: 1.8, stagger: 0.006 });
      draw?.pause();

      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.add(() => void draw?.play(), 0)
        .from(split.lines, { yPercent: 105, duration: 1.3, stagger: 0.09 }, 0.15)
        .from("[data-hero-fade]", { opacity: 0, y: 16, duration: 1, stagger: 0.08 }, 0.4)
        .from("[data-hero-line]", { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut" }, 0);

      // LEDs blink like live hardware.
      gsap.to(el.querySelectorAll("[data-led]"), {
        opacity: 0.25,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "steps(1)",
        stagger: { each: 0.37, from: "random", repeat: -1, yoyo: true },
      });

      // Drawing drifts and scales a touch as the hero scrolls away.
      gsap.to("[data-art]", {
        yPercent: 12,
        scale: 0.94,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });

      const play = () => tl.play();
      if ((window as unknown as { __netsecReady?: boolean }).__netsecReady) play();
      else window.addEventListener(PRELOADER_DONE, play, { once: true });

      return () => {
        window.removeEventListener(PRELOADER_DONE, play);
        split.revert();
      };
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="border-b border-line pt-14">
      {/* drawing sheet */}
      <div className="relative h-[52svh] min-h-[340px] overflow-hidden border-b border-line md:h-[calc(100svh-15.5rem)] md:min-h-[420px]">
        <Frame />
        <div className="absolute inset-x-6 inset-y-8 md:inset-x-[22%] md:inset-y-6">
          <TiltCard max={5} className="h-full">
            <div data-art className="h-full">
              <IsoRacks />
            </div>
          </TiltCard>
        </div>
        <div data-hero-fade className="label absolute left-6 top-6 hidden text-mute md:block">
          Sheet 01 / Infrastructure
        </div>
        <div data-hero-fade className="label absolute right-6 top-6 hidden text-mute md:block">
          Scale 1:50
        </div>
      </div>

      {/* title row */}
      <div className="grid md:grid-cols-[1.55fr_1fr]">
        <div className="px-5 py-7 md:px-8 md:py-8">
          <h1 className="display js-split-hidden max-w-3xl text-[2.6rem] sm:text-6xl lg:text-[4.4rem]">
            Robust networking &amp; modern design, built to scale
          </h1>
        </div>
        <div className="grid grid-rows-[1fr_auto] border-t border-line md:border-t-0 md:border-l">
          <div className="grid grid-cols-[1fr_auto]">
            <p data-hero-fade className="px-5 py-5 text-[15px] leading-snug text-ink-soft md:px-6">
              NetSec Infotech delivers enterprise-grade networking infrastructure, high-impact UI/UX &amp; creative
              design, and bespoke software, built to secure, scale and elevate your enterprise.
            </p>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#services", -56);
              }}
              className="group relative flex w-32 flex-col justify-between overflow-hidden border-l border-line p-3 md:w-40"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-signal transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
              <span className="label relative text-signal transition-colors group-hover:text-white">Discover more</span>
              <ArrowRight className="relative size-4 self-end text-signal transition-all duration-500 group-hover:translate-x-1 group-hover:text-white" />
            </a>
          </div>
          <div className="relative border-t border-line py-2">
            <span data-hero-line className="absolute inset-x-0 top-0 h-px bg-signal" />
            <InfiniteMarquee
              items={tagline}
              duration={28}
              renderItem={(t) => (
                <span className="label flex items-center gap-2 whitespace-nowrap px-3">
                  <Hexagon className="size-3 text-mute" strokeWidth={1.5} />
                  {t}
                </span>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

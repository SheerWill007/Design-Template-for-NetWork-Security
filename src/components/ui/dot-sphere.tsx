"use client";

import { useEffect, useRef } from "react";
import { cn, prefersReducedMotion } from "@/lib/utils";

type Stop = [number, number, number];
const LIGHT: Stop[] = [[38, 170, 225], [47, 99, 230], [109, 75, 230]];
const DARK: Stop[] = [[92, 200, 242], [110, 150, 255], [170, 145, 255]];

function mix(stops: Stop[], t: number) {
  const p = Math.min(0.999, Math.max(0, t)) * (stops.length - 1);
  const i = Math.floor(p);
  return stops[i].map((c, k) => Math.round(c + (stops[i + 1][k] - c) * (p - i))).join(" ");
}

const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Rotating sphere of irregular dots, coloured cyan to blue to violet.
 * Dots gather into the sphere on start (or on `startEvent`) and part around the cursor.
 */
export function DotSphere({
  className,
  count = 900,
  dark = false,
  startEvent,
}: {
  className?: string;
  count?: number;
  dark?: boolean;
  startEvent?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = prefersReducedMotion();
    const stops = dark ? DARK : LIGHT;
    // Colours are bucketed so each frame sets a few dozen fills, not one per dot.
    const colours = Array.from({ length: 33 }, (_, i) => `rgb(${mix(stops, i / 32)})`);

    // Evenly spread points (Fibonacci sphere), slightly jittered like hand-cut dots.
    const dots = Array.from({ length: count }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / count;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.399963 + (rand(i, 1) - 0.5) * 0.09;
      return {
        x: Math.cos(a) * r,
        y,
        z: Math.sin(a) * r,
        size: 0.7 + rand(i, 2) * 0.6,
        squash: 0.7 + rand(i, 3) * 0.3,
        turn: rand(i, 4) * Math.PI,
        sx: (rand(i, 5) - 0.5) * 3.2,
        sy: (rand(i, 6) - 0.5) * 2.4,
        delay: rand(i, 7) * 0.35,
      };
    });

    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = true;
    let start = startEvent && !still ? Infinity : performance.now();
    const mouse = { x: -1e4, y: -1e4 };

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.47;
      const spin = still ? 0.6 : now * 0.00016;
      const cs = Math.cos(spin);
      const sn = Math.sin(spin);
      const ct = Math.cos(0.38);
      const st = Math.sin(0.38);
      const base = R * Math.sqrt(4 / count) * 0.62;
      const age = still ? 9 : Math.max(0, (now - start) / 1900);

      for (const d of dots) {
        const x1 = d.x * cs + d.z * sn;
        const z1 = d.z * cs - d.x * sn;
        const y1 = d.y * ct - z1 * st;
        const z2 = z1 * ct + d.y * st;
        if (z2 < -0.05) continue;

        const p = Math.min(1, Math.max(0, age - d.delay));
        const e = 1 - Math.pow(1 - p, 4);
        if (e <= 0) continue;
        const x2 = x1 * Math.cos(0.22) - y1 * Math.sin(0.22);
        const y2 = x1 * Math.sin(0.22) + y1 * Math.cos(0.22);
        let px = w / 2 + (x2 * e + d.sx * (1 - e)) * R;
        let py = h / 2 + (y2 * e + d.sy * (1 - e)) * R;

        const mx = px - mouse.x;
        const my = py - mouse.y;
        const m = Math.hypot(mx, my);
        const reach = R * 0.34;
        if (m < reach && m > 0) {
          const push = (1 - m / reach) ** 2 * R * 0.13;
          px += (mx / m) * push;
          py += (my / m) * push;
        }

        const s = base * d.size * (0.3 + 0.7 * Math.max(0, z2)) * e;
        ctx.globalAlpha = Math.min(1, 0.35 + z2 * 1.3) * e;
        ctx.fillStyle = colours[Math.round(Math.min(1, Math.max(0, 0.46 + x2 * 0.46 + y2 * 0.22)) * 32)];
        ctx.beginPath();
        ctx.ellipse(px, py, s, s * d.squash, d.turn, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      frame = visible && !still ? requestAnimationFrame(loop) : 0;
    };
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const begin = () => {
      start = performance.now();
    };
    if (startEvent) {
      if ((window as unknown as { __nsiReady?: boolean }).__nsiReady) begin();
      else window.addEventListener(startEvent, begin, { once: true });
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // Only animate while on screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !still) frame = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    if (!still) window.addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      if (startEvent) window.removeEventListener(startEvent, begin);
    };
  }, [count, dark, startEvent]);

  return <canvas ref={ref} aria-hidden className={cn("block h-full w-full", className)} />;
}

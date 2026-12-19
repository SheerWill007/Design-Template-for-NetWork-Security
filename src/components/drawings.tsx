// Line drawings in code (isometric racks, icons, wireframes). Paths marked
// `data-draw` are drawn in by GSAP using pathLength="1" + stroke-dashoffset.
import { cn } from "@/lib/utils";

const C = Math.cos(Math.PI / 6);

type P3 = [number, number, number];

function iso(k: number, ox: number, oy: number) {
  return ([x, y, z]: P3) => `${((x - y) * C * k + ox).toFixed(1)},${((x + y) * 0.5 * k - z * k + oy).toFixed(1)}`;
}

function poly(pt: (p: P3) => string, pts: P3[]) {
  return pts.map(pt).join(" ");
}

type Box = { x: number; y: number; z: number; w: number; d: number; h: number };

function BoxFaces({
  b,
  pt,
  units = 0,
  leds = [],
  accentFace = false,
}: {
  b: Box;
  pt: (p: P3) => string;
  units?: number;
  leds?: number[];
  accentFace?: boolean;
}) {
  const { x, y, z, w, d, h } = b;
  const top: P3[] = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]];
  const left: P3[] = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]];
  const right: P3[] = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]];
  const step = units ? h / units : 0;
  return (
    <g>
      <polygon data-draw pathLength={1} points={poly(pt, left)} className="fill-[#e4e1d8]" />
      <polygon data-draw pathLength={1} points={poly(pt, right)} className={accentFace ? "fill-signal/90" : "fill-paper"} />
      <polygon data-draw pathLength={1} points={poly(pt, top)} className="fill-[#f7f5f0]" />
      {Array.from({ length: Math.max(0, units - 1) }, (_, i) => {
        const zz = z + step * (i + 1);
        return (
          <polyline
            key={i}
            data-draw
            pathLength={1}
            points={`${pt([x + w, y + d * 0.08, zz])} ${pt([x + w, y + d * 0.92, zz])}`}
            strokeWidth={0.6}
          />
        );
      })}
      {leds.map((u) => {
        const [cx, cy] = pt([x + w, y + d * 0.82, z + step * (u + 0.5)]).split(",");
        return <circle key={u} data-led cx={cx} cy={cy} r={1.8} className="fill-signal stroke-none" />;
      })}
    </g>
  );
}

/** Isometric row of server racks on a slab, with a cable tray: the hero drawing. */
export function IsoRacks({ className }: { className?: string }) {
  const pt = iso(44, 360, 286);
  const at = (p: P3) => pt(p).split(",").map(Number) as [number, number];
  const core = at([1.25, 2.6, 4.2]);
  const edge = at([1.25, 0.3, 2.6]);
  const racks: (Box & { units: number; leds: number[]; accent?: boolean })[] = [
    { x: 0, y: 0, z: 0, w: 1.25, d: 1, h: 4.2, units: 9, leds: [2, 6] },
    { x: 0, y: 1.1, z: 0, w: 1.25, d: 1, h: 4.8, units: 10, leds: [1, 4, 8] },
    { x: 0, y: 2.2, z: 0, w: 1.25, d: 1, h: 4.8, units: 10, leds: [3], accent: true },
    { x: 0, y: 3.3, z: 0, w: 1.25, d: 1, h: 3.6, units: 8, leds: [0, 5] },
    { x: 0, y: 4.4, z: 0, w: 1.25, d: 1, h: 4.2, units: 9, leds: [2, 7] },
  ];
  const slab: Box = { x: -0.7, y: -0.6, z: -0.35, w: 2.8, d: 6.6, h: 0.35 };
  const tray: Box = { x: 0.35, y: -0.4, z: 5.6, w: 0.5, d: 6.2, h: 0.18 };

  return (
    <svg viewBox="0 0 640 520" className={cn("h-full w-full overflow-visible", className)} fill="none" aria-hidden>
      <g className="stroke-ink" strokeWidth={0.9} strokeLinejoin="round">
        {/* ground construction lines */}
        <line data-draw pathLength={1} x1="40" y1="500" x2="600" y2="500" className="stroke-ink/30" strokeWidth={0.6} />
        <line data-draw pathLength={1} x1="90" y1="512" x2="560" y2="512" className="stroke-ink/20" strokeWidth={0.6} strokeDasharray="4 5" />

        <BoxFaces b={slab} pt={pt} />
        {/* slab steps */}
        {[0, 1, 2].map((i) => (
          <BoxFaces key={i} b={{ x: 2.1, y: 4.2 + i * 0.0, z: -0.35 - i * 0.12, w: 0.5 + i * 0.25, d: 1.6, h: 0.12 }} pt={pt} />
        ))}
        {racks.map((r, i) => (
          <BoxFaces key={i} b={r} pt={pt} units={r.units} leds={r.leds} accentFace={r.accent} />
        ))}
        {/* tray supports */}
        {[0, 2.2, 4.4].map((yy, i) => (
          <polyline
            key={i}
            data-draw
            pathLength={1}
            points={`${pt([0.6, yy + 0.5, 5.6])} ${pt([0.6, yy + 0.5, 4.85])}`}
            strokeWidth={0.6}
          />
        ))}
        <BoxFaces b={tray} pt={pt} />
        {/* cable drops */}
        {[0.5, 1.6, 2.7, 3.8, 4.9].map((yy, i) => (
          <polyline
            key={i}
            points={`${pt([0.6, yy, 5.6])} ${pt([0.6, yy, 4.2 + (i % 2) * 0.6])}`}
            className="stroke-signal"
            strokeWidth={0.8}
            strokeDasharray="2 3"
          />
        ))}
        {/* side network nodes */}
        {[
          [3.6, -0.8],
          [4.6, 0.6],
          [3.4, 1.6],
        ].map(([xx, yy], i) => (
          <BoxFaces key={`n${i}`} b={{ x: xx, y: yy, z: 0, w: 0.45, d: 0.45, h: 0.45 }} pt={pt} />
        ))}
        <polyline
          data-draw
          pathLength={1}
          points={`${pt([3.8, -0.6, 0.45])} ${pt([1.25, -0.6, 0.45])}`}
          className="stroke-ink/50"
          strokeWidth={0.6}
          strokeDasharray="3 3"
        />
        <polyline
          data-draw
          pathLength={1}
          points={`${pt([4.8, 0.8, 0.45])} ${pt([3.6, 1.8, 0.45])} ${pt([1.25, 1.8, 0.45])}`}
          className="stroke-ink/50"
          strokeWidth={0.6}
          strokeDasharray="3 3"
        />
      </g>
      {/* callout markers */}
      <g className="font-mono" fontSize="9">
        <polyline points={`${core[0]},${core[1]} ${core[0] + 60},${core[1] - 40} ${core[0] + 76},${core[1] - 40}`} className="stroke-ink/60" strokeWidth={0.6} />
        <circle cx={core[0]} cy={core[1]} r="2.5" className="fill-ink" />
        <rect x={core[0] + 76} y={core[1] - 45} width="9" height="9" className="fill-signal" />
        <text x={core[0] + 90} y={core[1] - 37} className="fill-ink-soft">CORE-SW-01</text>
        <polyline points={`${edge[0]},${edge[1]} ${edge[0] + 70},${edge[1] + 34} ${edge[0] + 86},${edge[1] + 34}`} className="stroke-ink/60" strokeWidth={0.6} />
        <circle cx={edge[0]} cy={edge[1]} r="2.5" className="fill-ink" />
        <rect x={edge[0] + 86} y={edge[1] + 29} width="9" height="9" className="fill-signal" />
        <text x={edge[0] + 100} y={edge[1] + 37} className="fill-ink-soft">NGFW / EDGE</text>
      </g>
    </svg>
  );
}

/* ---------- Problem icons (isometric wireframes, dashed hidden edges) ---------- */

export function IconOutage({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn("overflow-visible", className)} fill="none" aria-hidden>
      <g className="stroke-current" strokeWidth={0.9}>
        <path data-draw pathLength={1} d="M30 45 60 30l30 15v38L60 98 30 83Z" />
        <path data-draw pathLength={1} d="M30 45l30 15 30-15M60 60v38" />
        <path d="M60 30v30" strokeDasharray="3 3" />
        <path data-draw pathLength={1} d="M66 52 56 70h10l-8 18" className="stroke-signal" strokeWidth={1.4} />
      </g>
    </svg>
  );
}

export function IconShield({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn("overflow-visible", className)} fill="none" aria-hidden>
      <g className="stroke-current" strokeWidth={0.9}>
        <path data-draw pathLength={1} d="M60 18 92 32v26c0 20-14 34-32 42-18-8-32-22-32-42V32Z" />
        <path d="M60 18v82M28 32l32 14 32-14" strokeDasharray="3 3" />
        <circle data-draw pathLength={1} cx="60" cy="58" r="12" />
        <path data-draw pathLength={1} d="M54 58l4 4 8-9" className="stroke-signal" strokeWidth={1.4} />
      </g>
    </svg>
  );
}

export function IconWatch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn("overflow-visible", className)} fill="none" aria-hidden>
      <g className="stroke-current" strokeWidth={0.9}>
        <circle data-draw pathLength={1} cx="60" cy="60" r="40" />
        <path data-draw pathLength={1} d="M60 40l17 10v20L60 80 43 70V50Z" />
        <path d="M43 50l17 10 17-10M60 60v20" strokeDasharray="3 3" />
        <path d="M20 60h12M88 60h12M60 20v8M60 92v8" />
        <circle cx="60" cy="60" r="2.5" className="fill-signal stroke-none" />
      </g>
    </svg>
  );
}

export function IconSilos({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn("overflow-visible", className)} fill="none" aria-hidden>
      <g className="stroke-current" strokeWidth={0.9}>
        <path data-draw pathLength={1} d="M24 40 60 22l36 18-36 18Z" />
        <path data-draw pathLength={1} d="M24 40v10l36 18 36-18V40" />
        <path data-draw pathLength={1} d="M24 70 60 52l36 18-36 18Z" />
        <path data-draw pathLength={1} d="M24 70v10l36 18 36-18V70" />
        <path d="M60 58v-6M60 68v20" strokeDasharray="3 3" />
      </g>
    </svg>
  );
}

/* ---------- Service / project wireframes ---------- */

export function DashboardWire({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={cn("h-full w-full", className)} fill="none" aria-hidden>
      <g className="stroke-ink" strokeWidth={0.8}>
        <rect x="10" y="10" width="380" height="240" className="fill-paper" />
        <rect x="10" y="10" width="380" height="20" className="fill-ink" />
        <rect x="10" y="30" width="70" height="220" className="fill-paper-2/60" />
        {[48, 66, 84, 102, 120].map((y, i) => (
          <rect key={y} x="20" y={y} width={i === 0 ? 50 : 40} height="7" className={i === 0 ? "fill-ink stroke-none" : "fill-ghost/60 stroke-none"} />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={92 + i * 98} y="42" width="88" height="48" className="fill-paper" />
            <rect x={100 + i * 98} y="52" width="30" height="5" className="fill-ghost stroke-none" />
            <rect x={100 + i * 98} y="66" width={50 - i * 8} height="12" className={i === 1 ? "fill-signal stroke-none" : "fill-ink stroke-none"} />
          </g>
        ))}
        <rect x="92" y="100" width="186" height="138" className="fill-paper" />
        {[60, 82, 50, 96, 74, 110, 88, 120].map((h, i) => (
          <rect key={i} x={104 + i * 21} y={226 - h} width="12" height={h} className={i === 5 ? "fill-signal stroke-none" : "fill-ink/80 stroke-none"} />
        ))}
        <rect x="288" y="100" width="92" height="138" className="fill-paper" />
        <circle cx="334" cy="150" r="30" />
        <path d="M334 120a30 30 0 0 1 28 40" className="stroke-signal" strokeWidth={6} />
        {[196, 208, 220].map((y) => (
          <rect key={y} x="300" y={y} width="68" height="5" className="fill-ghost/70 stroke-none" />
        ))}
      </g>
    </svg>
  );
}

export function PosterWire({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 260" className={cn("h-full w-full", className)} fill="none" aria-hidden>
      <g className="stroke-ink" strokeWidth={0.8}>
        <rect x="20" y="16" width="220" height="228" className="fill-ink" />
        <circle cx="180" cy="80" r="42" className="fill-signal stroke-none" />
        <text x="36" y="170" className="fill-paper stroke-none" fontSize="30" fontWeight="700" letterSpacing="-1">
          SECURE
        </text>
        <text x="36" y="200" className="fill-paper stroke-none" fontSize="30" fontWeight="700" letterSpacing="-1">
          BY DESIGN
        </text>
        <text x="36" y="40" className="fill-paper/60 stroke-none font-mono" fontSize="8">
          CAMPAIGN / 2026
        </text>
        <rect x="256" y="16" width="124" height="104" className="fill-paper" />
        <rect x="270" y="30" width="40" height="40" className="fill-signal stroke-none" />
        <rect x="318" y="30" width="48" height="40" className="fill-ink stroke-none" />
        <text x="270" y="100" className="fill-ink-soft stroke-none font-mono" fontSize="8">
          #FF4A1C · #262624
        </text>
        <rect x="256" y="132" width="124" height="112" className="fill-paper" />
        <path d="M270 230 310 150l40 80Z" />
        <circle cx="338" cy="170" r="14" />
      </g>
    </svg>
  );
}

export function CodeWire({ className }: { className?: string }) {
  const lines = [
    [["const", "k"], [" api = ", "t"], ["createServer", "s"], ["({", "t"]],
    [["  region: ", "t"], ['"ap-south-1"', "a"], [",", "t"]],
    [["  scale: ", "t"], ['"auto"', "a"], [",", "t"]],
    [["  zeroTrust: ", "t"], ["true", "k"], [",", "t"]],
    [["});", "t"]],
    [["", "t"]],
    [["await", "k"], [" api.", "t"], ["deploy", "s"], ["();", "t"]],
  ];
  const tone: Record<string, string> = {
    k: "text-ink font-semibold",
    t: "text-ink-soft",
    s: "text-ink underline decoration-dotted",
    a: "text-signal",
  };
  return (
    <div className={cn("border border-ink bg-paper font-mono text-[11px] leading-6", className)}>
      <div className="flex items-center justify-between bg-ink px-3 py-1.5 text-[10px] text-paper">
        <span>DEPLOY.TS</span>
        <span className="text-signal">● LIVE</span>
      </div>
      <div className="p-4">
        {lines.map((l, i) => (
          <div key={i} className="flex whitespace-pre">
            <span className="mr-4 w-3 text-right text-ghost">{i + 1}</span>
            {l.map(([t, k], j) => (
              <span key={j} className={tone[k]}>
                {t}
              </span>
            ))}
          </div>
        ))}
        <div className="mt-3 border-t border-dashed border-line pt-3 text-ink-soft">
          <span className="text-signal">✓</span> build 42s · 3 regions · 0 vulnerabilities
          <span className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-ink" />
        </div>
      </div>
    </div>
  );
}

/** Isometric cube with initials on its face, used for team members. */
export function MonogramCube({ initials, className }: { initials: string; className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={cn("overflow-visible", className)} fill="none" aria-hidden>
      <g className="stroke-ink" strokeWidth={1}>
        <path d="M80 18 136 46v64l-56 32-56-32V46Z" className="fill-paper" />
        <path d="M24 46l56 30 56-30" />
        <path d="M80 76v66" />
        <path d="M80 76 136 46v64l-56 32Z" className="fill-[#e4e1d8] transition-colors duration-500 group-hover:fill-signal" />
        <path d="M80 18v58" strokeDasharray="3 3" className="stroke-ink/40" />
      </g>
      <text
        x="52"
        y="112"
        transform="skewY(28) translate(0 -26)"
        className="fill-ink"
        fontSize="30"
        fontWeight="700"
        letterSpacing="-1"
        textAnchor="middle"
      >
        {initials}
      </text>
    </svg>
  );
}

"use client";

import { motion, useSpring } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

/**
 * Aceternity-style text hover effect, re-drawn as a construction drawing:
 * an outlined wordmark with guide lines, filled with ink under the cursor.
 */
export function TextHoverEffect({ text }: { text: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/:/g, "");
  const [hovered, setHovered] = useState(false);
  const cx = useSpring(500, { stiffness: 120, damping: 18 });
  const cy = useSpring(70, { stiffness: 120, damping: 18 });
  const r = useSpring(0, { stiffness: 140, damping: 20 });
  const [dot, setDot] = useState({ x: 500, y: 70 });

  useEffect(() => {
    r.set(hovered ? 100 : 0);
  }, [hovered, r]);

  const onMove = (e: React.MouseEvent) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 1000;
    const y = ((e.clientY - rect.top) / rect.height) * 140;
    cx.set(x);
    cy.set(y);
    setDot({ x, y });
  };

  const textProps = {
    x: "50%",
    y: 126,
    textAnchor: "middle" as const,
    fontSize: 156,
    fontWeight: 700,
    letterSpacing: "-4",
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1000 140"
      width="100%"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={onMove}
      className="select-none"
      role="img"
      aria-label={text}
    >
      <defs>
        <mask id={`${uid}-m`}>
          <motion.circle cx={cx} cy={cy} r={r} fill="white" />
        </mask>
      </defs>

      {/* guide lines */}
      <g className="stroke-ink/25" strokeWidth={0.6}>
        {[13, 70, 126].map((y) => (
          <line key={y} x1="0" y1={y} x2="1000" y2={y} strokeDasharray="5 6" />
        ))}
        {Array.from({ length: 21 }, (_, i) => (
          <line key={i} x1={i * 50} y1="6" x2={i * 50} y2="20" />
        ))}
      </g>

      {/* outline, drawn in on scroll */}
      <motion.text
        {...textProps}
        className="fill-transparent stroke-ink"
        strokeWidth={0.9}
        initial={{ strokeDasharray: 1600, strokeDashoffset: 1600 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 3.5, ease: "easeInOut" }}
      >
        {text}
      </motion.text>

      {/* ink fill revealed under the cursor */}
      <text {...textProps} className="fill-ink" mask={`url(#${uid}-m)`}>
        {text}
      </text>

      {hovered && (
        <g pointerEvents="none">
          <line x1={dot.x} y1="0" x2={dot.x} y2="140" className="stroke-signal/50" strokeWidth={0.6} />
          <rect x={dot.x - 5} y={dot.y - 5} width="10" height="10" className="fill-signal" />
        </g>
      )}
    </svg>
  );
}

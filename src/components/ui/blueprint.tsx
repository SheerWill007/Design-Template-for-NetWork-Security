// Drafting-paper primitives: corner marks, rulers, cells, labels and buttons.
"use client";

import { ArrowRight } from "lucide-react";
import { scrollToTarget } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { Magnetic } from "./magnetic";

export function Plus({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 11 11" className={cn("pointer-events-none absolute size-[11px] text-ink-soft", className)} aria-hidden>
      <path d="M5.5 0v11M0 5.5h11" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** Ruler ticks + corner marks framing a block, like a drawing sheet. */
export function Frame({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden>
      <div className="ticks-x absolute inset-x-6 top-2.5" />
      <div className="ticks-x absolute inset-x-6 bottom-2.5" />
      <div className="ticks-y absolute inset-y-6 left-2.5" />
      <div className="ticks-y absolute inset-y-6 right-2.5" />
      <Plus className="left-2 top-2" />
      <Plus className="right-2 top-2" />
      <Plus className="bottom-2 left-2" />
      <Plus className="bottom-2 right-2" />
    </div>
  );
}

export function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("label", className)}>{children}</span>;
}

function anchor(href: string) {
  return (e: React.MouseEvent) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollToTarget(href);
    }
  };
}

/** Outlined mono button with a split arrow cell; fills with ink on hover. */
export function LineButton({
  href,
  children,
  className,
  accent = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}) {
  return (
    <Magnetic strength={0.2}>
      <a
        href={href}
        onClick={anchor(href)}
        className={cn(
          "group relative inline-flex items-stretch overflow-hidden border font-mono text-[12px] uppercase tracking-[0.06em] transition-colors duration-300",
          accent ? "border-signal bg-signal text-white" : "border-line bg-paper text-ink",
          className,
        )}
      >
        <span
          className={cn(
            "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100",
            accent ? "bg-ink" : "bg-ink",
          )}
          aria-hidden
        />
        <span className="relative overflow-hidden px-4 py-3 group-hover:text-paper">
          <span className="block transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:-translate-y-full">
            {children}
          </span>
          <span className="absolute inset-x-4 top-3 block translate-y-[200%] transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0">
            {children}
          </span>
        </span>
        <span
          className={cn(
            "relative grid w-10 place-items-center border-l border-dashed group-hover:text-paper",
            accent ? "border-white/40" : "border-line",
          )}
        >
          <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </a>
    </Magnetic>
  );
}

/** Section header row: mono kicker + display title, with an optional side note. */
export function SectionHead({
  kicker,
  title,
  note,
  className,
}: {
  kicker: string;
  title: React.ReactNode;
  note?: string;
  className?: string;
}) {
  return (
    <div className={cn("grid border-b border-line md:grid-cols-[2fr_1fr]", className)}>
      <div className="px-5 py-10 md:px-8 md:py-14">
        <div data-reveal>
          <Label className="text-mute">{kicker}</Label>
        </div>
        <h2 data-reveal className="display mt-5 max-w-4xl text-4xl sm:text-5xl md:text-[4.2rem]">
          {title}
        </h2>
      </div>
      {note && (
        <div className="flex items-end border-t border-line px-5 py-8 md:border-t-0 md:border-l md:px-8 md:py-14">
          <p data-reveal className="max-w-sm text-[15px] leading-snug text-ink-soft">
            {note}
          </p>
        </div>
      )}
    </div>
  );
}

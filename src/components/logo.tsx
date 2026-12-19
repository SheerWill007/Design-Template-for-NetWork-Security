import { cn } from "@/lib/utils";

/** Placeholder isometric wordmark. Swap for the real logo file in /public when available. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-7" fill="none" aria-hidden>
        <path d="M16 3 28 10v12l-12 7-12-7V10Z" className="fill-paper stroke-ink" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M4 10l12 7 12-7M16 17v12" className="stroke-ink" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M16 17 28 10v12l-12 7Z" className="fill-ink" />
        <rect x="19.5" y="16.5" width="3.2" height="3.2" className="fill-signal" />
      </svg>
      <span className="display text-[17px] leading-none tracking-[-0.04em]">NetSec Infotech</span>
    </span>
  );
}

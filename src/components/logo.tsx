import { cn } from "@/lib/utils";

/** Lion-and-key mark. Drawn as a mask, so it takes the current text colour. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block aspect-[290/286] shrink-0 bg-current [mask:url(/brand/nsi-mark.svg)_center/contain_no-repeat]",
        className,
      )}
    />
  );
}

/** Mark + company name. Standalone versions of the full logo are in /public/brand. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className="w-10" />
      <span className="flex flex-col gap-[5px]">
        <span className="display whitespace-nowrap text-[18px] leading-none tracking-[-0.03em]">NSI Security</span>
        <span className="flex items-center gap-1.5 whitespace-nowrap font-mono text-[8.5px] uppercase leading-none tracking-[0.13em]">
          <span className="size-[5px] bg-signal" />
          Global Pvt Ltd
        </span>
      </span>
    </span>
  );
}

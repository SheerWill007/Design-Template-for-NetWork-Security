import Image from "next/image";
import { cn } from "@/lib/utils";

/** Small-size logo: NSI and the lock over a coarse ASCII globe. */
export function LogoMark({ className }: { className?: string }) {
  return <Image src="/brand/nsi-compact.svg" alt="" width={424} height={408} unoptimized loading="eager" className={cn("h-auto", className)} />;
}

/** Full logo with the ASCII globe. Use at about 200px wide or more. */
export function LogoGlobe({ className }: { className?: string }) {
  return <Image src="/brand/nsi-globe.svg" alt="NSI Security" width={640} height={640} unoptimized className={className} />;
}

/** Header logo. Standalone logo files are in /public/brand. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className="w-[68px]" />
      <span className="flex h-8 flex-col justify-between">
        <span className="display whitespace-nowrap text-[21px] leading-[0.8] tracking-[-0.03em]">Security</span>
        <span className="whitespace-nowrap font-mono text-[8.5px] uppercase leading-none tracking-[0.14em]">Global Pvt Ltd</span>
      </span>
    </span>
  );
}

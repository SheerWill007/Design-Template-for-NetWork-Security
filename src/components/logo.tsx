import Image from "next/image";
import { cn } from "@/lib/utils";

/** Full sphere logo. Use at about 200px wide or more. */
export function LogoFull({ className }: { className?: string }) {
  return <Image src="/brand/nsi-logo.svg" alt="NSI Security Global Pvt Ltd" width={1113} height={504} unoptimized className={cn("h-auto", className)} />;
}

/** Header logo: fewer dots and larger lettering, so it stays readable when small. */
export function Logo({ className }: { className?: string }) {
  return (
    <Image src="/brand/nsi-logo-compact.svg" alt="" width={1530} height={504} unoptimized loading="eager" className={cn("h-[54px] w-auto", className)} />
  );
}

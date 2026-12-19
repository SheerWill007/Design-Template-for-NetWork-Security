import { cn } from "@/lib/utils";

/** Aceternity-style infinite moving strip; pauses on hover. */
export function InfiniteMarquee({
  items,
  reverse = false,
  duration = 40,
  className,
  renderItem,
}: {
  items: string[];
  reverse?: boolean;
  duration?: number;
  className?: string;
  renderItem: (item: string, i: number) => React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]",
        className,
      )}
    >
      <ul
        className="flex w-max shrink-0 animate-marquee gap-8 group-hover:[animation-play-state:paused]"
        style={
          {
            "--marquee-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          } as React.CSSProperties
        }
      >
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <li key={i} aria-hidden={i >= items.length}>
            {renderItem(item, i % items.length)}
          </li>
        ))}
      </ul>
    </div>
  );
}

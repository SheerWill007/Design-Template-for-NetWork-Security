import { ArrowUpRight } from "lucide-react";
import { insights } from "@/lib/content";
import { IconOutage, IconSilos, IconWatch } from "../drawings";
import { Label, SectionHead } from "../ui/blueprint";

const icons = [IconWatch, IconSilos, IconOutage];

export function Insights() {
  return (
    <section id="insights" className="border-b border-line">
      <SectionHead
        kicker="Latest insights"
        title={
          <>
            Perspectives on networking, <span className="text-ghost">design &amp; development</span>
          </>
        }
      />
      <div className="grid md:grid-cols-3">
        {insights.map((post, i) => {
          const Icon = icons[i];
          return (
            <a
              key={post.title}
              href="#insights"
              data-reveal
              className="group relative flex flex-col border-b border-line md:border-b-0 md:border-r md:last:border-r-0"
            >
              <div className="relative grid h-56 place-items-center overflow-hidden border-b border-line">
                <span className="absolute inset-0 origin-top scale-y-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
                <Icon className="relative size-28 text-ink-soft transition-all duration-700 group-hover:scale-110 group-hover:text-paper" />
                <Label className="absolute left-5 top-5 bg-paper px-1.5 py-0.5">{post.category}</Label>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-8 px-5 py-6 md:px-6">
                <h3 className="text-xl font-semibold uppercase leading-[1.08] tracking-tight">
                  <span className="link-line">{post.title}</span>
                </h3>
                <div className="flex items-center justify-between">
                  <Label className="text-mute">{post.read}</Label>
                  <span className="grid size-9 place-items-center border border-line transition-all duration-500 group-hover:border-signal group-hover:bg-signal group-hover:text-white">
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}

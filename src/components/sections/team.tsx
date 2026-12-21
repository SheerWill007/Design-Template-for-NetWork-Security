import { team } from "@/lib/content";
import { MonogramCube } from "../drawings";
import { Label, SectionHead } from "../ui/blueprint";
import { TiltCard } from "../ui/tilt-card";

export function Team() {
  return (
    <section id="team" className="border-b border-line">
      <SectionHead
        kicker="Leadership"
        title={
          <>
            Meet the people <span className="text-ghost">behind the network</span>
          </>
        }
        note="Backed by a team of 50+ certified engineers, architects and designers."
      />
      <div className="grid sm:grid-cols-3">
        {team.map((m, i) => (
          <article
            key={m.name}
            data-reveal
            className="group relative border-b border-line sm:border-b-0 sm:border-r sm:last:border-r-0"
          >
            <div className="flex items-center justify-between px-5 pt-5 md:px-6">
              <Label className="text-mute">[{String(i + 1).padStart(2, "0")}]</Label>
              <Label className="text-mute transition-colors group-hover:text-signal">NSI Security / Leadership</Label>
            </div>
            <TiltCard max={10} className="px-5 md:px-6">
              <div className="blueprint-grid mt-4 grid h-64 place-items-center border border-line transition-colors duration-500 group-hover:bg-paper-2/70">
                <div data-depth="40">
                  <MonogramCube initials={m.initials} className="size-40 transition-transform duration-700 group-hover:-rotate-3" />
                </div>
              </div>
            </TiltCard>
            <div className="px-5 py-6 md:px-6">
              <h3 className="display text-2xl">{m.name}</h3>
              <p className="label mt-2 text-mute">{m.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

"use client";

import { Plus as PlusIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projects } from "@/lib/content";
import { cn } from "@/lib/utils";
import { DashboardWire, IsoRacks, PosterWire } from "../drawings";
import { Frame, Label } from "../ui/blueprint";

const visuals = {
  dashboard: <DashboardWire />,
  branding: <PosterWire />,
  network: <IsoRacks />,
};

/** Featured projects as an accordion; the drawing on the left follows the open item. */
export function Work() {
  const [active, setActive] = useState(0);

  return (
    <section id="work" className="border-b border-line">
      <div className="grid md:grid-cols-2">
        <div className="relative h-[52svh] min-h-[360px] overflow-hidden border-b border-line md:h-auto md:min-h-[600px] md:border-b-0 md:border-r">
          <Frame />
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
              transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
              className="absolute inset-10 flex items-center justify-center md:inset-16"
            >
              {visuals[projects[active].visual]}
            </motion.div>
          </AnimatePresence>
          <Label className="absolute left-6 top-6 text-mute">Featured projects</Label>
          <Label className="absolute bottom-6 right-6 text-mute">
            {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </Label>
        </div>

        <div className="flex flex-col">
          <div className="border-b border-line px-5 py-10 md:px-10 md:py-14">
            <div data-reveal>
              <Label className="text-mute">Projects</Label>
            </div>
            <h2 data-reveal className="display mt-5 text-4xl md:text-[3.6rem]">
              Built for the teams <span className="text-ghost">that run on it</span>
            </h2>
          </div>
          <ul className="flex-1">
            {projects.map((p, i) => {
              const open = i === active;
              return (
                <li key={p.title} className="border-b border-dashed border-line last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    aria-expanded={open}
                    className="group flex w-full items-center justify-between gap-6 px-5 py-5 text-left md:px-10"
                  >
                    <span className={cn("display text-xl transition-colors duration-300 md:text-2xl", open ? "text-ink" : "text-ghost group-hover:text-ink-soft")}>
                      {p.category}
                    </span>
                    <PlusIcon className={cn("size-4 shrink-0 transition-transform duration-500", open ? "rotate-45 text-signal" : "text-mute")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 md:px-10">
                          <p className="text-[15px] leading-snug text-ink-soft">{p.title}</p>
                          <div className="mt-4 flex gap-2">
                            {p.tags.map((t) => (
                              <span key={t} className="label border border-line px-2 py-1">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

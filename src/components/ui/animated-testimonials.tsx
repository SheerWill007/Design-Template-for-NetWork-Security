"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { MonogramCube } from "../drawings";

type Testimonial = { quote: string; name: string; role: string; initials: string };

const tilts = [-6, 5, -3, 7];

/** Watermelon / Aceternity-style animated testimonials: a shuffling card stack + blur-in quote. */
export function AnimatedTestimonials({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = useCallback(() => setActive((a) => (a + 1) % items.length), [items.length]);
  const prev = () => setActive((a) => (a - 1 + items.length) % items.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [next, paused]);

  const current = items[active];

  return (
    <div
      className="grid md:grid-cols-[1fr_1.6fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="blueprint-grid relative grid h-80 place-items-center border-b border-line md:h-auto md:min-h-[420px] md:border-b-0 md:border-r">
        <div className="relative size-56">
          {items.map((t, i) => {
            const on = i === active;
            return (
              <motion.div
                key={t.name}
                animate={{
                  rotate: on ? 0 : tilts[i % tilts.length],
                  scale: on ? 1 : 0.9,
                  zIndex: on ? 10 : 1,
                  y: on ? [0, -40, 0] : 0,
                  opacity: on ? 1 : 0.6,
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0 grid place-items-center border border-ink bg-paper shadow-[6px_6px_0_0_#262624]"
              >
                <MonogramCube initials={t.initials} className="size-32" />
                <span className="label absolute left-3 top-3 text-mute">Client / 0{i + 1}</span>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-10 px-5 py-10 md:px-10 md:py-12">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <span className="font-serif text-6xl leading-none text-signal">&ldquo;</span>
            <p className="display text-2xl leading-[1.08] md:text-[2rem]">
              {current.quote.split(" ").map((w, i) => (
                <motion.span
                  key={`${active}-${i}`}
                  initial={{ filter: "blur(8px)", opacity: 0, y: 6 }}
                  animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.018 * i }}
                  className="inline-block"
                >
                  {w}&nbsp;
                </motion.span>
              ))}
            </p>
            <div className="mt-8 border-t border-dashed border-line pt-4">
              <p className="text-lg font-semibold uppercase tracking-tight">{current.name}</p>
              <p className="label mt-1 text-mute">{current.role}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-stretch">
          {[
            { label: "Previous testimonial", on: prev, Icon: ArrowLeft },
            { label: "Next testimonial", on: next, Icon: ArrowRight },
          ].map(({ label, on, Icon }) => (
            <button
              key={label}
              type="button"
              onClick={on}
              aria-label={label}
              className="group grid size-11 place-items-center border border-line transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper [&+&]:-ml-px"
            >
              <Icon className="size-4" />
            </button>
          ))}
          <div className="ml-5 flex items-center gap-1.5">
            {items.map((_, i) => (
              <span key={i} className={`h-1 transition-all duration-500 ${i === active ? "w-8 bg-signal" : "w-3 bg-line"}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

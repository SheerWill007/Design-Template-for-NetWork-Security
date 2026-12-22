"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/lib/content";
import { gsap } from "@/lib/gsap";
import { getLenis, scrollToTarget } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { Logo } from "../logo";

const links = navLinks.slice(0, 4);

export function Navbar() {
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      gsap.set(el, { display: "flex" });
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.inOut" });
      gsap.fromTo(el.querySelectorAll("[data-m]"), { yPercent: 110 }, { yPercent: 0, stagger: 0.05, duration: 0.8, ease: "expo.out", delay: 0.25 });
    } else if (el.style.display === "flex") {
      lenis?.start();
      gsap.to(el, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.6,
        ease: "expo.inOut",
        onComplete: () => void gsap.set(el, { display: "none" }),
      });
    }
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    setTimeout(() => scrollToTarget(href, -72), wasOpen ? 450 : 0);
  };

  return (
    <>
      <header className="fixed inset-x-1.5 top-1.5 z-50 md:inset-x-2 md:top-2">
        <nav className="flex h-[72px] items-stretch border border-line bg-paper/90 backdrop-blur-md">
          <a href="#top" onClick={go("#top")} aria-label="NSI Security home" className="flex items-center px-4 md:px-5">
            <Logo />
          </a>

          <ul className="ml-auto hidden items-stretch md:flex">
            {links.map((l) => (
              <li key={l.href} className="border-l border-line">
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  className="group relative flex h-full w-24 items-start overflow-hidden px-3 pt-2.5 transition-colors duration-300 hover:bg-ink lg:w-36 xl:w-40"
                >
                  <span className="label transition-colors duration-300 group-hover:text-paper">{l.label}</span>
                  <span className="absolute bottom-1.5 right-1.5 size-1.5 border-b border-r border-ink-soft transition-colors group-hover:border-paper" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={go("#contact")}
            className="group relative hidden w-32 flex-col justify-between overflow-hidden border-l border-line px-3 py-2.5 md:flex lg:w-40 xl:w-44"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-signal transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
            <span className="label relative text-signal transition-colors group-hover:text-white">Contact us</span>
            <ArrowRight className="relative size-3.5 self-end text-signal transition-all duration-500 group-hover:translate-x-0.5 group-hover:text-white" />
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="ml-auto grid w-14 place-items-center border-l border-line md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </header>

      <div
        ref={menu}
        className="fixed inset-x-1.5 bottom-1.5 top-[78px] z-40 hidden flex-col justify-between border border-t-0 border-line bg-paper md:hidden"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        <ul>
          {[...navLinks, { label: "Contact", href: "#contact" }].map((l, i) => (
            <li key={l.href} className="overflow-hidden border-b border-line">
              <a data-m href={l.href} onClick={go(l.href)} className={cn("flex items-baseline justify-between px-5 py-4")}>
                <span className="display text-4xl">{l.label}</span>
                <span className="label text-mute">[{String(i + 1).padStart(2, "0")}]</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="label px-5 pb-5 text-mute">Networking · Design · Development</p>
      </div>
    </>
  );
}

"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { navLinks, site } from "@/lib/content";
import { scrollToTarget } from "@/lib/scroll";
import { Frame, Label } from "../ui/blueprint";
import { LogoGlobe } from "../logo";
import { TextHoverEffect } from "../ui/text-hover-effect";

const serviceLinks = ["Networking solutions", "UI/UX design", "Software development", "Cloud & DevOps", "24/7 managed IT"];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToTarget(href, -72);
  };

  return (
    <footer className="border-b border-line">
      <div className="grid md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="flex flex-col justify-between border-b border-line md:border-b-0 md:border-r">
          <div className="px-5 py-8 md:px-6">
            <LogoGlobe className="-ml-2 h-auto w-full max-w-72" />
            <p className="display mt-8 text-3xl md:text-4xl">Networking, design &amp; development, built to scale</p>
          </div>
          <form
            className="border-t border-line"
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
            }}
          >
            <div className="px-5 pt-5 md:px-6">
              <Label className="text-mute">Subscribe</Label>
              <p className="mt-2 text-[14px] text-ink-soft">Security advisories &amp; executive IT insights, occasionally.</p>
            </div>
            <div className="mt-5 flex border-t border-line">
              <input
                type="email"
                required
                placeholder={subscribed ? "Thanks, you're on the list" : "Enter your email"}
                disabled={subscribed}
                className="min-w-0 flex-1 bg-transparent px-5 py-3.5 text-[15px] outline-none placeholder:text-mute md:px-6"
                aria-label="Email address"
              />
              <button type="submit" aria-label="Subscribe" className="group grid w-14 place-items-center border-l border-line transition-colors hover:bg-ink hover:text-paper">
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </form>
        </div>

        <div className="border-b border-line px-5 py-6 md:border-b-0 md:border-r md:px-6">
          <Label className="text-mute">Company</Label>
          <ul className="mt-4 space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={go(l.href)} className="link-line text-[15px] transition-colors hover:text-signal">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-b border-line px-5 py-6 md:border-b-0 md:border-r md:px-6">
          <Label className="text-mute">Services</Label>
          <ul className="mt-4 space-y-2">
            {serviceLinks.map((s) => (
              <li key={s}>
                <a href="#services" onClick={go("#services")} className="link-line text-[15px] transition-colors hover:text-signal">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-5 py-6 md:px-6">
          <Label className="text-mute">General inquiries</Label>
          <a href={`mailto:${site.email}`} className="link-line mt-4 block text-[15px]">
            {site.email}
          </a>
          {site.phones.map((p) => (
            <div key={p.href} className="mt-5">
              <Label className="text-mute">{p.label}</Label>
              <a href={p.href} className="link-line mt-1 block text-[15px]">
                {p.display}
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="relative border-t border-line px-6 py-10 md:px-14 md:py-14">
        <Frame />
        <TextHoverEffect text="NSI SECURITY" />
      </div>

      <div className="grid gap-3 border-t border-line px-5 py-4 md:px-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <Label className="text-mute">© 2026 NSI Security. All rights reserved.</Label>
        <Label className="text-mute">
          Designed and developed by{" "}
          <a href="https://willx.tech" target="_blank" rel="noopener" className="link-line text-ink transition-colors hover:text-signal">
            willx.tech
          </a>
        </Label>
        <div className="lg:text-right">
          <a href="#top" onClick={go("#top")} className="label link-line">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

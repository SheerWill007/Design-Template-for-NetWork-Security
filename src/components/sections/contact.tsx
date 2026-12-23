"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { contactServices, site } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Frame, Label } from "../ui/blueprint";
import { DotSphere } from "../ui/dot-sphere";
import { Magnetic } from "../ui/magnetic";

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="group block border-b border-line px-5 pb-3 pt-4 transition-colors focus-within:bg-paper-2/60 md:px-8">
      <span className="label text-mute transition-colors group-focus-within:text-signal">
        {label}
        {required && " *"}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1 block w-full bg-transparent text-lg font-medium tracking-tight outline-none placeholder:text-ghost"
      />
    </label>
  );
}

/**
 * Contact form. There is no backend yet, so submitting opens the visitor's
 * email client with the message pre-filled to the company inbox.
 */
export function Contact() {
  const [service, setService] = useState(contactServices[0]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Company: ${f.get("company") || "-"}`,
      `Service: ${service}`,
      "",
      `${f.get("message") || ""}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${service}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="border-b border-line">
      <div className="relative isolate overflow-hidden border-b border-line bg-ink px-5 py-20 text-center text-paper md:py-28">
        <DotSphere dark count={700} className="absolute left-1/2 top-1/2 -z-10 h-[130%] w-full -translate-x-1/2 -translate-y-1/2 opacity-25" />
        <Frame className="opacity-40 [&_svg]:text-paper" />
        <div data-reveal>
          <Label className="text-paper/75">Contact us</Label>
        </div>
        <h2 data-reveal className="display mx-auto mt-6 max-w-5xl text-4xl sm:text-6xl md:text-[5rem]">
          Ready to strengthen your <span className="text-flow-light">security posture</span>?
        </h2>
        <p data-reveal className="mx-auto mt-6 max-w-lg text-[15px] text-paper/80">
          Tell us about your infrastructure, product or project. A certified engineer will reply within one business day.
        </p>
      </div>

      <div className="grid md:grid-cols-[1fr_2fr]">
        <aside className="border-b border-line md:border-b-0 md:border-r">
          <div className="border-b border-line px-5 py-6 md:px-8">
            <Label className="text-mute">General inquiries</Label>
            <a href={`mailto:${site.email}`} className="link-line mt-2 block text-lg font-semibold tracking-tight">
              {site.email}
            </a>
          </div>
          {site.phones.map((p) => (
            <div key={p.href} className="border-b border-line px-5 py-6 md:px-8">
              <Label className="text-mute">{p.label}</Label>
              <a href={p.href} className="link-line mt-2 block text-lg font-semibold tracking-tight">
                {p.display}
              </a>
            </div>
          ))}
          <div className="px-5 py-6 md:px-8">
            <Label className="text-mute">Need immediate security support?</Label>
            <p className="mt-2 text-[14px] leading-snug text-ink-soft">
              Existing clients get a direct priority line with a guaranteed sub-15-minute response for critical issues.
            </p>
          </div>
        </aside>

        <form onSubmit={submit}>
          <div className="grid sm:grid-cols-2">
            <div className="sm:border-r sm:border-line">
              <Field label="Your name" name="name" required />
            </div>
            <Field label="Work email" name="email" type="email" required />
          </div>
          <Field label="Company" name="company" />

          <fieldset className="border-b border-line px-5 py-5 md:px-8">
            <legend className="sr-only">Service</legend>
            <Label className="text-mute">Select service</Label>
            <div className="mt-3 flex flex-wrap gap-2">
              {contactServices.map((s) => {
                const on = s === service;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setService(s)}
                    aria-pressed={on}
                    className={cn(
                      "label flex items-center gap-2 border px-3 py-2 transition-colors duration-300",
                      on ? "border-ink bg-ink text-paper" : "border-line hover:border-ink",
                    )}
                  >
                    {on && <Check className="size-3 text-[#5cc8f2]" />}
                    {s}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="group block border-b border-line px-5 pb-3 pt-4 transition-colors focus-within:bg-paper-2/60 md:px-8">
            <span className="label text-mute transition-colors group-focus-within:text-signal">Message</span>
            <textarea name="message" rows={4} className="mt-1 block w-full resize-none bg-transparent text-lg font-medium tracking-tight outline-none" />
          </label>

          <div className="flex items-center justify-between gap-4 px-5 py-5 md:px-8">
            <Label className="hidden text-mute sm:block">Opens your email app with the details filled in</Label>
            <Magnetic strength={0.2}>
              <button
                type="submit"
                className="group relative inline-flex items-stretch overflow-hidden border border-signal bg-flow font-mono text-[12px] uppercase tracking-[0.06em] text-white"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
                <span className="relative px-5 py-3.5">Send message</span>
                <span className="relative grid w-11 place-items-center border-l border-dashed border-white/40">
                  <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                </span>
              </button>
            </Magnetic>
          </div>
        </form>
      </div>
    </section>
  );
}

import { testimonials } from "@/lib/content";
import { AnimatedTestimonials } from "../ui/animated-testimonials";
import { SectionHead } from "../ui/blueprint";

export function Testimonials() {
  return (
    <section className="border-b border-line">
      <SectionHead
        kicker="Client testimonials"
        title={
          <>
            What enterprise leaders <span className="text-ghost">say about us</span>
          </>
        }
      />
      <AnimatedTestimonials items={testimonials} />
    </section>
  );
}

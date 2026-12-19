import { RevealOnScroll } from "@/components/providers/reveal-on-scroll";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Insights } from "@/components/sections/insights";
import { Navbar } from "@/components/sections/navbar";
import { NetworkStory } from "@/components/sections/network-story";
import { Preloader } from "@/components/sections/preloader";
import { Problems } from "@/components/sections/problems";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Statement } from "@/components/sections/statement";
import { Team } from "@/components/sections/team";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyUs } from "@/components/sections/why-us";
import { Work } from "@/components/sections/work";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <RevealOnScroll />
      <main className="mx-1.5 my-1.5 border-x border-t border-line md:mx-2 md:my-2">
        <Hero />
        <Statement />
        <Problems />
        <NetworkStory />
        <Services />
        <WhyUs />
        <Work />
        <Process />
        <Team />
        <Testimonials />
        <Insights />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

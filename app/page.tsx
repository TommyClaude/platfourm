import Hero from "@/components/sections/Hero";
import SectorsMarquee from "@/components/sections/SectorsMarquee";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <SectorsMarquee />
      <About />
      <Stats />
      <Services />
      <Projects />
      <Process />
      <CTA />
      <Contact />
    </>
  );
}

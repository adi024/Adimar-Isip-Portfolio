import { About } from "@/components/About";
import { AutomationDemos } from "@/components/AutomationDemos";
import { Contact } from "@/components/Contact";
import { Design } from "@/components/Design";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Hero } from "@/components/Hero";
import { HireBar } from "@/components/HireBar";
import { MotionGraphics } from "@/components/MotionGraphics";
import { Services } from "@/components/Services";
import { Tools } from "@/components/Tools";
import { Websites } from "@/components/Websites";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedProjects />
      <AutomationDemos />
      <Websites />
      <MotionGraphics />
      <Design />
      <About />
      <Tools />
      <Contact />
      <HireBar href="/#contact" endId="contact" />
    </>
  );
}

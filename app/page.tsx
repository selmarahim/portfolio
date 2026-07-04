import Hero from "@/components/hero";
import Services from "@/components/services";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import TechStack from "@/components/tech-stack";
import Process from "@/components/process";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <Projects />
      <Experience />
      <TechStack />
      <Process />
      <Contact />
    </main>
  );
}

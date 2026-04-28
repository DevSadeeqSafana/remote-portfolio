import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center overflow-x-hidden pt-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
      </main>
      <Contact />
    </>
  );
}

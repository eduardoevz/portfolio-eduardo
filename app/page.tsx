import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Morph from "@/components/Morph";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Proof from "@/components/Proof";
import Process from "@/components/Process";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Morph />
        <Services />
        <Projects />
        <Proof />
        <Process />
        <Contact />
      </main>
    </>
  );
}

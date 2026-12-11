import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { jumpTo } from "@/lib/scroll";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Stats } from "@/components/Stats";
import { Skills } from "@/components/Skills";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";

export default function Home() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => jumpTo(document.getElementById(hash.slice(1))), 60);
    return () => clearTimeout(t);
  }, [hash]);
  return (
    <>
      <Hero />
      <Stats />
      <Projects />
      <hr className="section-sep" />
      <About />
      <Skills />
      <hr className="section-sep" />
      <Experience />
      <hr className="section-sep" />
      <Contact />
    </>
  );
}

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";
import { scrollToId } from "@/lib/scroll";
import { LINKS } from "@/lib/constants";

const up = (delay) => ({ initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] } });
const goto = (e, id) => { e.preventDefault(); scrollToId(id); };

function parallax(e) {
  if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
  e.currentTarget.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
}
const unparallax = (e) => { e.currentTarget.style.setProperty("--px", 0); e.currentTarget.style.setProperty("--py", 0); };

// Angular glass slabs (SVG so the thin bright edge survives scaling).
function GlassPanels() {
  return (
    <svg className="slabs" viewBox="0 0 1200 640" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="gf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9d1d6" stopOpacity=".22" /><stop offset=".55" stopColor="#8a9aa0" stopOpacity=".07" /><stop offset="1" stopColor="#ff1b45" stopOpacity=".1" />
        </linearGradient>
        <linearGradient id="ge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".7" /><stop offset=".5" stopColor="#fff" stopOpacity=".12" /><stop offset="1" stopColor="#ff4d6a" stopOpacity=".5" />
        </linearGradient>
      </defs>
      <g fill="url(#gf)" stroke="url(#ge)" strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
        <path className="slab s-a" vectorEffect="non-scaling-stroke" d="M30 40 Q30 24 48 24 L318 24 L600 430 L470 612 Q462 622 448 622 L48 622 Q30 622 30 604 Z" />
        <path className="slab s-b" vectorEffect="non-scaling-stroke" d="M350 38 Q350 26 364 26 L640 26 Q650 26 654 34 L790 262 L520 262 Z" />
        <path className="slab s-c" vectorEffect="non-scaling-stroke" d="M672 70 Q676 58 690 58 L1140 58 Q1170 58 1170 88 L1170 592 Q1170 622 1140 622 L520 622 Q500 622 512 606 L640 430 L560 300 Z" />
      </g>
      <path className="glint" d="M250 600 C420 470 560 400 770 330" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(p, [0, 1], [0, 90]);
  const fade = useTransform(p, [0.25, 0.9], [1, 0.15]);
  const ghostY = useTransform(p, [0, 0.6], [0, -34]);
  const ghostO = useTransform(p, [0, 0.12, 0.7], [0, 0.55, 0]);
  const shardX = useTransform(p, [0, 0.7], [0, 70]);
  const shardX2 = useTransform(p, [0, 0.7], [0, -60]);
  const shardO = useTransform(p, [0, 0.1, 0.75], [0, 1, 0]);
  return (
    <section id="home" ref={ref} className="hero" aria-labelledby="hero-name">
      <div className="container">
        <motion.div className="hero-stage" style={{ y, opacity: fade }} onMouseMove={parallax} onMouseLeave={unparallax}>
          <GlassPanels />
          <div className="aura" aria-hidden="true">
            <svg width="0" height="0"><filter id="marble" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012 0.017" numOctaves="3" seed="4" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="90" />
            </filter></svg>
            <div className="marble" />
            <div className="marble m2" />
          </div>
          <motion.img className="hero-portrait shard sa" src="/portrait-cutout.webp" alt="" aria-hidden="true" style={{ x: shardX, opacity: shardO }} />
          <motion.img className="hero-portrait shard sb" src="/portrait-cutout.webp" alt="" aria-hidden="true" style={{ x: shardX2, opacity: shardO }} />
          <motion.img className="hero-portrait" src="/portrait-cutout.webp" alt="Portrait of Sreenath Reddy" width="1024" height="993" fetchpriority="high"
            initial={{ opacity: 0, scale: 0.94, x: 40 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1, delay: 0.2, ease: "easeOut" }} />

          <div className="hero-copy">
            <motion.span className="eyebrow" {...up(0.1)}>Backend Engineer · Node.js · MongoDB</motion.span>
            <motion.h1 id="hero-name" {...up(0.2)}>Sreenath<br /><span>Reddy</span></motion.h1>
            <motion.p className="hero-role" {...up(0.3)}>Backend Developer <i>/</i> API Builder</motion.p>
            <motion.div className="ghost-copy" aria-hidden="true" style={{ y: ghostY, opacity: ghostO }}><b>Sreenath Reddy</b><span>Backend Developer / API Builder</span></motion.div>
            <motion.p className="hero-desc" {...up(0.4)}>
              Building scalable APIs &amp; powerful backend systems with Node.js, Express.js and MongoDB — 1.5+ years across EdTech and e-commerce.
            </motion.p>
            <motion.div className="hero-cta" {...up(0.5)}>
              <a href="#projects" className="btn btn-glass" onClick={(e) => goto(e, "projects")}>View My Projects <ArrowRight size={16} aria-hidden="true" /></a>
              <a href="#contact" className="btn btn-ghost" onClick={(e) => goto(e, "contact")}>Contact Me</a>
            </motion.div>
            <motion.div className="socials row" {...up(0.6)}>
              <a className="social" href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in new tab)"><Github size={18} /></a>
              <a className="social" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in new tab)"><Linkedin size={18} /></a>
              <a className="social" href={`mailto:${LINKS.email}`} aria-label="Email"><Mail size={18} /></a>
            </motion.div>
          </div>
          <p className="handwritten" aria-hidden="true">Code. Build. <span>Innovate.</span></p>
        </motion.div>
      </div>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Thumb } from "./ProjectCard";
import { TechTag } from "./TechTag";
import { Reveal, SectionHead } from "./Reveal";

const N = projects.length;
// shortest signed distance on a ring
const rel = (i, a) => { let d = i - a; if (d > N / 2) d -= N; if (d < -N / 2) d += N; return d; };

export function Projects() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const navigate = useNavigate();
  const wide = useRef(true);
  const go = useCallback((d) => setActive((a) => (a + d + N) % N), []);

  useEffect(() => {
    wide.current = window.innerWidth > 720;
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go(1), 5000);
    return () => clearInterval(t);
  }, [paused, go]);

  const p = projects[active];
  const onKey = (e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead id="projects-title" eyebrow="Featured Works" title="Projects" sub="Real-world projects that showcase my backend development skills." />

        <Reveal>
          <div className="coverflow" tabIndex={0} role="group" aria-roledescription="carousel" aria-label="Projects" onKeyDown={onKey}
            onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            <motion.div className="cf-stage" drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2}
              onDragEnd={(_, i) => { if (i.offset.x < -60) go(1); else if (i.offset.x > 60) go(-1); }}>
              {projects.map((pr, i) => {
                const o = rel(i, active);
                const a = Math.abs(o);
                const w = typeof window !== "undefined" && window.innerWidth <= 720;
                return (
                  <motion.div key={pr.slug} className={`cf-card ${o === 0 ? "on" : ""}`}
                    animate={{
                      x: `${o * (w ? 46 : 58)}%`, z: -a * (w ? 120 : 210), rotateY: -o * (w ? 28 : 34), scale: o === 0 ? 1 : 0.9,
                      opacity: a > 2 ? 0 : 1 - a * 0.3,
                    }}
                    transition={{ type: "spring", stiffness: 70, damping: 17, mass: 1 }}
                    style={{ zIndex: 10 - a, pointerEvents: a > 2 ? "none" : "auto" }}
                    onClick={() => (o === 0 ? navigate(`/projects/${pr.slug}`) : setActive(i))}
                    role="button" aria-label={o === 0 ? `Open ${pr.title}` : `Show ${pr.title}`} aria-hidden={a > 2}>
                    <span className="cf-num" aria-hidden="true">{pr.number}</span>
                    <Thumb project={pr} />
                    <div className="cf-meta"><span className="card-kind">{pr.kind}</span><h3>{pr.title}</h3></div>
                  </motion.div>
                );
              })}
            </motion.div>

            <button className="cf-arrow l" onClick={() => go(-1)} aria-label="Previous project"><ArrowLeft size={20} /></button>
            <button className="cf-arrow r" onClick={() => go(1)} aria-label="Next project"><ArrowRight size={20} /></button>
          </div>
        </Reveal>

        <div className="cf-dots" role="tablist" aria-label="Choose project">
          {projects.map((pr, i) => (
            <button key={pr.slug} role="tab" aria-selected={i === active} aria-label={pr.title} className={i === active ? "on" : ""} onClick={() => setActive(i)} />
          ))}
        </div>

        <div className="cf-info glass" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={p.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              <span className="card-kind">{p.kind} · {p.period}</span>
              <h3>{p.title}</h3>
              <p>{p.short}</p>
              <div className="tags">{p.stack.map((t) => <TechTag key={t} name={t} />)}</div>
              <div className="cf-actions">
                <Link to={`/projects/${p.slug}`} className="btn btn-primary btn-sm">View Details <ArrowRight size={15} aria-hidden="true" /></Link>
                {p.external && <a className="btn btn-ghost btn-sm" href={p.external} target="_blank" rel="noopener noreferrer">Open Link <ArrowUpRight size={15} aria-hidden="true" /></a>}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

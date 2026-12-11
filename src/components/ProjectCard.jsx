import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { TechTag } from "./TechTag";

export function Thumb({ project }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="thumb">
      {project.image && !failed ? (
        <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <div className="thumb-ph" role="img" aria-label={`${project.title} – screenshot placeholder`}>
          <span className="num">{project.number}</span>
          <span className="lbl">Screenshot placeholder</span>
        </div>
      )}
    </div>
  );
}

// Subtle 3D tilt that follows the pointer (fine pointers only).
function tilt(e) {
  if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--ry", `${x * 8}deg`);
  el.style.setProperty("--rx", `${-y * 8}deg`);
}
const untilt = (e) => { e.currentTarget.style.setProperty("--ry", "0deg"); e.currentTarget.style.setProperty("--rx", "0deg"); };

export function ProjectCard({ project }) {
  const shown = project.stack.slice(0, 4);
  const more = project.stack.length - shown.length;
  return (
    <article className="card" onMouseMove={tilt} onMouseLeave={untilt}>
      <span className="ghost-num" aria-hidden="true">{project.number}</span>
      <Link to={`/projects/${project.slug}`} className="card-link" aria-label={`${project.title} – view project details`} />
      <Thumb project={project} />
      <div className="card-body">
        <span className="card-kind">{project.kind}</span>
        <h3>{project.title}</h3>
        <p>{project.short}</p>
        <div className="tags">
          {shown.map((t) => <TechTag key={t} name={t} />)}
          {more > 0 && <span className="tag">+{more}</span>}
        </div>
      </div>
      <div className="card-foot">
        <span className="card-period">{project.period}</span>
        {project.external ? (
          <a className="ext" href={project.external} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} external link (new tab)`}><ArrowUpRight size={17} /></a>
        ) : (
          <span className="ext static" aria-hidden="true"><ArrowRight size={17} /></span>
        )}
      </div>
    </article>
  );
}

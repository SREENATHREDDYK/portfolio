import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, ExternalLink, Github } from "lucide-react";
import { jumpTo } from "@/lib/scroll";
import { getProject } from "@/data/projects";
import { Thumb } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { techIcon } from "@/data/skills";

export default function ProjectDetails() {
  const { slug } = useParams();
  const p = getProject(slug);

  useEffect(() => {
    jumpTo(0);
    document.title = p ? `${p.title} – Sreenath Reddy` : "Project not found – Sreenath Reddy";
    return () => { document.title = "Sreenath Reddy – Backend Developer | Node.js, Express.js, MongoDB"; };
  }, [p]);

  if (!p) {
    return (
      <div className="container not-found">
        <h1>Project not found</h1>
        <Link to="/#projects" className="btn btn-outline" style={{ marginTop: 20 }}>Back to projects</Link>
      </div>
    );
  }

  const extra = (p.screenshots || []).filter((s) => s !== p.image);

  return (
    <article className="detail container">
      <Link to="/#projects" className="back"><ArrowLeft size={18} aria-hidden="true" /> Back to projects</Link>
      <div className="detail-head">
        <Reveal>
          <span className="card-kind">{p.kind}{p.period !== p.kind && ` · ${p.period}`}</span>
          <h1>{p.title}</h1>
          <p className="section-sub">{p.overview}</p>
          <div className="detail-links">
            {p.links.length === 0 && <span className="tag">No public link available</span>}
            {p.links.map((l) => (
              <a key={l.href} className="btn btn-primary btn-sm" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.github ? <Github size={16} aria-hidden="true" /> : <ExternalLink size={16} aria-hidden="true" />} {l.label}
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}><Thumb project={p} /></Reveal>
      </div>

      <div className="detail-grid">
        <Reveal className="block glass"><h2>Problem Addressed</h2><p>{p.problem}</p></Reveal>
        <Reveal className="block glass" delay={0.05}>
          <h2>Technical Stack</h2>
          <div className="skill-row">
            {p.stack.map((t) => {
              const s = techIcon(t);
              return <span key={t} className="skill small">{s && <s.icon size={15} color={s.color} aria-hidden="true" />} {t}</span>;
            })}
          </div>
        </Reveal>
        <Reveal className="block glass"><h2>Main Features</h2>
          <ul className="checks">{p.features.map((f) => <li key={f}><Check size={16} aria-hidden="true" />{f}</li>)}</ul>
        </Reveal>
        <Reveal className="block glass" delay={0.05}><h2>My Backend Responsibilities</h2>
          <ul className="checks">{p.responsibilities.map((f) => <li key={f}><Check size={16} aria-hidden="true" />{f}</li>)}</ul>
        </Reveal>
        <Reveal className="block glass wide"><h2>Architecture Overview</h2>
          <div className="arch">
            {p.architecture.map((a) => (
              <div className="arch-step" key={a.layer}><h4>{a.layer}</h4><ul>{a.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
            ))}
          </div>
          <p className="arch-note">High-level overview based on the technologies used; internal implementation details are intentionally omitted.</p>
        </Reveal>
        {extra.length > 0 && (
          <Reveal className="block glass wide"><h2>More Views</h2>
            <div className="shots">{extra.map((s) => <img key={s} src={s} alt={`${p.title} – additional view`} loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />)}</div>
          </Reveal>
        )}
      </div>
    </article>
  );
}

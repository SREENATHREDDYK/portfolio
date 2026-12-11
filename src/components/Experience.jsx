import { Award } from "lucide-react";
import { experience, education, certifications } from "@/data/experience";
import { Reveal, SectionHead } from "./Reveal";
import { TechTag } from "./TechTag";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead eyebrow="Journey so far" title="Experience" sub="Where I have worked and what I have delivered." />
                <ol className="timeline" style={{ listStyle: "none", margin: 0 }}>
          {experience.map((e) => (
            <Reveal as="li" key={e.org} className="tl-item glass">
              <div className="tl-top">
                <div>
                  <h3>{e.role}</h3>
                  <p className="tl-org">{e.org}</p>
                  <p className="tl-meta">{e.meta}</p>
                </div>
                <span className="tl-period">{e.period}</span>
              </div>
              <ul className="bullets">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <div className="tags" style={{ marginTop: 16 }}>{e.tags.map((t) => <TechTag key={t} name={t} />)}</div>
            </Reveal>
          ))}
          <Reveal as="li" className="tl-item glass">
            <div className="tl-top">
              <div>
                <h3>{education.degree}</h3>
                <p className="tl-org">{education.org}</p>
                <p className="tl-meta">{education.meta}</p>
              </div>
              <span className="tl-period">{education.period}</span>
            </div>
          </Reveal>
        </ol>

        <div id="certifications" className="certs">
          <h3 className="section-title sr-only">Certifications</h3>
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="cert glass">
              <span className="info-ic"><Award size={19} aria-hidden="true" /></span>
              <div><h4>{c.title}</h4><p>{c.issuer}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

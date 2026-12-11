import { GraduationCap, Building2, MapPin, Briefcase, ArrowRight } from "lucide-react";
import { scrollToId } from "@/lib/scroll";
import { Reveal, SectionHead } from "./Reveal";

const info = [
  { icon: GraduationCap, label: "Education", value: "B.Tech ECE" },
  { icon: Building2, label: "University", value: "Kalasalingam Academy of Research and Education" },
  { icon: MapPin, label: "Location", value: "Bengaluru, India" },
  { icon: Briefcase, label: "Experience", value: "1.5+ Years" },
];
const tech = ["Node.js", "Express.js", "MongoDB", "Mongoose", "Redis", "JWT"];
const focus = ["API Development", "Database Optimization", "Authentication & RBAC", "Payment Integrations", "Real-time Features"];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead eyebrow="Backend · APIs · Systems" title="About Me" />
        <div className="about-grid">
          <Reveal className="about glass" y={30}>
            <p>I'm <strong>Sreenath Reddy</strong>, a Backend Developer with 1.5+ years of experience building and maintaining production REST APIs using Node.js, Express.js and MongoDB.</p>
            <p>I specialize in backend development, database optimization, authentication systems, payment integrations and third-party API integrations.</p>
            <p>I have contributed to real-world applications across EdTech and e-commerce.</p>
            <div>
              <h3 className="mini">Technologies</h3>
              <div className="tags">{tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            </div>
            <div>
              <h3 className="mini">Areas of Focus</h3>
              <div className="tags">{focus.map((t) => <span key={t} className="chip alt">{t}</span>)}</div>
            </div>
            <ul className="info-grid">
              {info.map(({ icon: Icon, label, value }) => (
                <li key={label} className="info">
                  <span className="info-ic"><Icon size={18} aria-hidden="true" /></span>
                  <div><small>{label}</small><span>{value}</span></div>
                </li>
              ))}
            </ul>
            <a href="#experience" className="btn btn-glass" onClick={(e) => { e.preventDefault(); scrollToId("experience"); }}>
              Know More About Me <ArrowRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal className="frame-wrap" delay={0.15} y={30}>
            <figure className="frame">
              <svg className="strings" viewBox="0 0 340 84" aria-hidden="true"><polyline points="16,82 170,6 324,82" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" /><circle cx="170" cy="6" r="4" fill="#ff1b45" /><circle cx="16" cy="82" r="3" fill="#ddd" /><circle cx="324" cy="82" r="3" fill="#ddd" /></svg>
              <div className="frame-img">
                <div className="smoke s1" aria-hidden="true" />
                <img src="/portrait-cutout.webp" alt="Sreenath Reddy" loading="lazy" width="1024" height="993" />
              </div>
              <figcaption><b>Sreenath Reddy</b><span>Backend Developer</span></figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

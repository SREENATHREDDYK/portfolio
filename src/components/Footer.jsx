import { Github, Linkedin } from "lucide-react";
import { LINKS, NAV } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="brand"><span className="brand-icon" aria-hidden="true">&lt;/&gt;</span> Sreenath Reddy<small>Backend Developer</small></div>
          <div className="socials row">
            <a className="social" href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in new tab)"><Github size={18} /></a>
            <a className="social" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in new tab)"><Linkedin size={18} /></a>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            {NAV.map((n) => <a key={n.id} href={`/#${n.id}`}>{n.label}</a>)}
          </nav>
        </div>
        <div className="footer-inner">
          <p>© 2026 Sreenath Reddy. All rights reserved.</p>
          <p className="footer-center">Built with <span className="heart" aria-label="love">❤️</span> by Sreenath Reddy.</p>
          <span aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}

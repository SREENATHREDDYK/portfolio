import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Download, Menu, X } from "lucide-react";
import { scrollToId } from "@/lib/scroll";
import { NAV, LINKS } from "@/lib/constants";

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!onHome) return;
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.5, 1] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => setOpen(false), [pathname]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    if (onHome) {
      scrollToId(id);
      history.replaceState(null, "", `/#${id}`);
    } else {
      navigate(`/#${id}`);
    }
  };

  const links = NAV.map((n) => (
    <a
      key={n.id}
      href={`/#${n.id}`}
      onClick={(e) => go(e, n.id)}
      className={`nav-link ${onHome && active === n.id ? "active" : ""}`}
      aria-current={onHome && active === n.id ? "location" : undefined}
    >
      {n.label}
    </a>
  ));

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={(e) => onHome && go(e, "home")} aria-label="Sreenath Reddy – home">
          <span className="brand-icon" aria-hidden="true">&lt;/&gt;</span>
          Sreenath Reddy
        </Link>
        <nav className="nav-links" aria-label="Primary">{links}</nav>
        <div className="nav-actions">
          <a className="btn btn-outline btn-sm" href={LINKS.resume} download="Sreenath_Reddy_Resume.pdf">
            <Download size={16} aria-hidden="true" /> Download Resume
          </a>
          <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" className={`mobile-menu ${open ? "open" : ""}`} aria-label="Mobile">
        {links}
        <a className="btn btn-outline" style={{ marginTop: 14 }} href={LINKS.resume} download="Sreenath_Reddy_Resume.pdf">
          <Download size={16} aria-hidden="true" /> Download Resume
        </a>
      </nav>
    </header>
  );
}

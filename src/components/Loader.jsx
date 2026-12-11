import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const STRIPS = 10;

// Reference-video intro: glitching 0→100 counter + tagline, then the page is revealed through horizontal slices.
export function Loader() {
  const skip = typeof window === "undefined" || sessionStorage.getItem("intro") || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState(skip ? "done" : "count"); // count → reveal → done
  const order = useMemo(() => Array.from({ length: STRIPS }, (_, i) => i).sort(() => Math.random() - 0.5), []);

  useEffect(() => {
    if (phase !== "count") return;
    const start = performance.now();
    const dur = 2100;
    let raf;
    const tick = (t) => {
      const p = Math.max(0, Math.min((t - start) / dur, 1));
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setPhase("reveal"), 450);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (phase !== "reveal") return;
    const t = setTimeout(() => { sessionStorage.setItem("intro", "1"); setPhase("done"); }, 1300);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;
  const revealing = phase === "reveal";

  return (
    <div className="loader" role="status" aria-label="Loading">
      <div className="loader-strips" aria-hidden="true">
        {order.map((o, i) => (
          <motion.span key={i} className="strip" style={{ transformOrigin: i % 2 ? "top" : "bottom" }}
            animate={{ scaleY: revealing ? 0 : 1 }} transition={{ duration: 0.55, delay: revealing ? o * 0.06 : 0, ease: [0.7, 0, 0.3, 1] }} />
        ))}
      </div>
      <motion.div className="loader-content" animate={{ opacity: revealing ? 0 : 1 }} transition={{ duration: 0.45, delay: revealing ? 0.35 : 0 }}>
        <span className="loader-num glitch" data-text={n}>{n}</span>
        <p className="loader-text">
          The <span className="glitch red" data-text="Backend Developer">Backend Developer</span> who turns <span className="glitch red" data-text="ideas">ideas</span><br />
          into <span className="glitch red" data-text="systems">systems</span>
        </p>
      </motion.div>
      <span className="loader-bar" style={{ transform: `scaleX(${n / 100})` }} />
    </div>
  );
}

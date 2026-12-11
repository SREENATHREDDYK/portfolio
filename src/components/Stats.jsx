import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { stats } from "@/data/experience";

function Count({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const num = parseInt(value.replace(/,/g, ""), 10);
  const suffix = value.replace(/[0-9,]/g, "");
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(num);
    const s = performance.now();
    let raf;
    const t = (now) => {
      const p = Math.max(0, Math.min((now - s) / 1400, 1));
      setN(Math.round((1 - Math.pow(1 - p, 3)) * num));
      if (p < 1) raf = requestAnimationFrame(t);
    };
    raf = requestAnimationFrame(t);
    return () => cancelAnimationFrame(raf);
  }, [inView, num]);
  return <b ref={ref}>{n.toLocaleString("en-US")}<em>{suffix}</em></b>;
}

export function Stats() {
  return (
    <section className="stats-sec" aria-label="Highlights">
      <div className="container glass stats">
        {stats.map((s) => (
          <div key={s.label} className="stat"><Count value={s.value} /><span>{s.label}</span></div>
        ))}
      </div>
    </section>
  );
}

import { useMemo } from "react";

// Glowing bokeh particles drifting in every direction (CSS only), plus a pulsing core orb.
export function Background() {
  const particles = useMemo(() => {
    let s = 11;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: 44 }, (_, i) => {
      const big = rnd() > 0.78;
      return {
        id: i, big,
        left: `${rnd() * 100}%`, top: `${rnd() * 100}%`,
        size: big ? 10 + rnd() * 16 : 2 + rnd() * 5,
        dur: 12 + rnd() * 20, delay: -rnd() * 30,
        dx: `${(rnd() - 0.5) * 160}px`, dy: `${(rnd() - 0.5) * 160}px`,
        o: big ? 0.35 + rnd() * 0.3 : 0.45 + rnd() * 0.5,
      };
    });
  }, []);
  return (
    <div className="bg-layer" aria-hidden="true">
      <span className="core-orb" />
      <span className="bokeh b1" /><span className="bokeh b2" /><span className="bokeh b3" />
      {particles.map((p) => (
        <span key={p.id} className={`bit ${p.big ? "big" : ""}`}
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, "--dx": p.dx, "--dy": p.dy, "--o": p.o }} />
      ))}
    </div>
  );
}

import Lenis from "lenis";

// Inertial smooth scrolling (like the reference video). Disabled for reduced motion.
let lenis = null;

export function initSmoothScroll() {
  if (lenis || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
  let raf;
  const loop = (t) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); lenis?.destroy(); lenis = null; };
}

export function scrollToTarget(target, opts = {}) {
  if (lenis) return lenis.scrollTo(target, { offset: -84, duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4), ...opts });
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (el) el.scrollIntoView({ behavior: "smooth" });
  else if (target === 0) window.scrollTo({ top: 0, behavior: "smooth" });
}

export const scrollToId = (id) => scrollToTarget(document.getElementById(id));
export const scrollToTop = () => scrollToTarget(0, { offset: 0 });
export const jumpTo = (target) => (lenis ? lenis.scrollTo(target, { immediate: true, offset: -84 }) : (typeof target === "number" ? window.scrollTo(0, target) : target?.scrollIntoView()));

import { motion } from "framer-motion";

// Scroll-reveal wrapper. MotionConfig (App) already honours prefers-reduced-motion.
export function Reveal({ children, delay = 0, y = 24, x = 0, rotateY = 0, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x, rotateY }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotateY: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

export function SectionHead({ eyebrow, title, sub, id }) {
  return (
    <Reveal className="section-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <motion.h2 className="section-title" id={id} aria-label={title + "."} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035 } } }}>
        <span aria-hidden="true">
          {title.split("").map((ch, i) => (
            <span key={i} className="ch-mask"><motion.span className="ch" variants={{ hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } } }}>{ch === " " ? " " : ch}</motion.span></span>
          ))}
          <span className="red">.</span>
        </span>
      </motion.h2>
      <span className="title-line" aria-hidden="true" />
      {sub && <p className="section-sub">{sub}</p>}
    </Reveal>
  );
}

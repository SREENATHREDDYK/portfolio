import { motion } from "framer-motion";
import { skillGroups, additionalKnowledge } from "@/data/skills";
import { Reveal, SectionHead } from "./Reveal";

const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };
const list = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };

function Row({ items, small }) {
  return (
    <motion.ul className="skill-row" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}>
      {items.map(({ name, icon: Icon, color }) => (
        <motion.li key={name} variants={item} className={`skill ${small ? "small" : ""}`}>
          <Icon size={small ? 15 : 17} color={color} aria-hidden="true" /> {name}
        </motion.li>
      ))}
    </motion.ul>
  );
}

const core = ["Node.js", "Express.js", "MongoDB", "Redis", "JWT", "Socket.io", "Jest"];
const coreItems = skillGroups.flatMap((g) => g.items).filter((s) => core.includes(s.name));

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead eyebrow="What I work with" title="Technical Skills" sub="Technologies I work with." />
        <div className="skill-list">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04} className="skill-group glass">
              <h3>{g.title}</h3>
              <Row items={g.items} />
            </Reveal>
          ))}
          <Reveal className="skill-group glass extra">
            <h3>Additional Knowledge</h3>
            <Row items={additionalKnowledge} small />
          </Reveal>
        </div>

        <SectionHead eyebrow="Core tools" title="My Tech Stack" />
        <motion.ul className="stack-tiles" variants={list} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {coreItems.map(({ name, icon: Icon, color }) => (
            <motion.li key={name} variants={item} className="tile glass">
              <Icon size={34} color={color} aria-hidden="true" /><span>{name}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

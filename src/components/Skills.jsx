import Reveal, { SectionHead } from "./Reveal.jsx";
import { skills } from "../data/portfolioData.js";
export default function Skills() {
  return (
    <section id="skills" className="sec wrap" aria-labelledby="skills-title">
      <SectionHead id="skills" no="03" title="Technical skills">
        Bold entries are technologies I have used in projects. Lighter entries are foundational knowledge I am still building on.
      </SectionHead>
      <Reveal className="skill-table">
        {skills.map((g) => (
          <div className="skill-row" key={g.group}>
            <h3>{g.group}</h3>
            <ul>{g.items.map(([n, lv], i) => <li key={n + i} className={lv}>{n}</li>)}</ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

import Reveal, { SectionHead } from "./Reveal.jsx";
import { experience } from "../data/portfolioData.js";
export default function Experience() {
  return (
    <section id="experience" className="sec wrap" aria-labelledby="experience-title">
      <SectionHead id="experience" no="04" title="Experience" />
      <ol className="timeline">
        {experience.map((x) => (
          <Reveal as="li" key={x.role}>
            <p className="mono meta">{x.dates}</p>
            <h3>{x.role}</h3>
            <p className="org">{x.org}</p>
            <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

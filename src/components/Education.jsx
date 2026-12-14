import Reveal, { SectionHead } from "./Reveal.jsx";
import { education } from "../data/portfolioData.js";
export default function Education() {
  return (
    <section id="education" className="sec wrap" aria-labelledby="education-title">
      <SectionHead id="education" no="06" title="Education" />
      <ol className="timeline">
        {education.map((e) => (
          <Reveal as="li" key={e.degree}>
            <p className="mono meta">{e.status}</p>
            <h3>{e.degree}</h3>
            <p className="org">{e.school}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

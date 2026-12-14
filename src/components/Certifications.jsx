import Reveal, { SectionHead } from "./Reveal.jsx";
import { certifications as c, leadership } from "../data/portfolioData.js";
export default function Certifications() {
  return (
    <section id="certifications" className="sec band" aria-labelledby="certifications-title">
      <div className="wrap">
        <SectionHead id="certifications" no="07" title="Certifications and achievements" />
        <Reveal className="cert-grid">
          <div>
            <h3>Completed</h3>
            <ul>{c.completed.map((x) => (
              <li key={x.name}>{x.name}
                {x.link && <a className="vlink" href={x.link} target="_blank" rel="noreferrer">Verify credential</a>}
                {x.image && <a className="vlink" href={x.image} target="_blank" rel="noreferrer">View certificate</a>}
              </li>))}</ul>
          </div>
          <div>
            <h3>Currently preparing</h3>
            <ul>{c.preparing.map((x) => <li key={x.name}>{x.name}</li>)}</ul>
          </div>
          <div>
            <h3>Leadership</h3>
            <ul><li>{leadership.role}, {leadership.org}</li></ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

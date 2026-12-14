import Reveal from "./Reveal.jsx";
import { leadership as l } from "../data/portfolioData.js";
export default function Leadership() {
  return (
    <section id="leadership" className="sec dark" aria-labelledby="leadership-title">
      <Reveal className="wrap lead">
        <div>
          <p className="mono tag light">LEADERSHIP AND COMMUNITY</p>
          <h2 id="leadership-title">{l.role}</h2>
          <p className="lead-org">{l.org}</p>
          <p className="mono meta">{l.dates}</p>
        </div>
        <ul>{l.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </Reveal>
    </section>
  );
}

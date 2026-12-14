import Reveal, { SectionHead } from "./Reveal.jsx";
import { expertise } from "../data/portfolioData.js";
export default function Expertise() {
  return (
    <section id="expertise" className="sec band" aria-labelledby="expertise-title">
      <div className="wrap">
        <SectionHead id="expertise" no="02" title="What I work on" />
        <div className="exp-grid">
          {expertise.map((e) => (
            <Reveal as="article" className="exp" key={e.title}>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
              <ul>{e.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className="mono techline">{e.tech.join("  /  ")}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

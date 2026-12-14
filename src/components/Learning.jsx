import Reveal, { SectionHead } from "./Reveal.jsx";
import { learning } from "../data/portfolioData.js";
export default function Learning() {
  return (
    <section id="learning" className="sec wrap" aria-labelledby="learning-title">
      <SectionHead id="learning" no="08" title="Currently exploring">These are ongoing learning areas, not completed expertise.</SectionHead>
      <Reveal className="learn">
        {learning.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </Reveal>
    </section>
  );
}

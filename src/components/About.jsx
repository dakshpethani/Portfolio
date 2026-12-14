import Reveal, { SectionHead } from "./Reveal.jsx";
import { about } from "../data/portfolioData.js";
export default function About() {
  return (
    <section id="about" className="sec wrap" aria-labelledby="about-title">
      <SectionHead id="about" no="01" title="About" />
      <Reveal className="prose">{about.map((p, i) => <p key={i}>{p}</p>)}</Reveal>
    </section>
  );
}

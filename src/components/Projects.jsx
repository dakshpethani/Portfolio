import { SectionHead } from "./Reveal.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/portfolioData.js";
export default function Projects() {
  return (
    <section id="projects" className="sec wrap" aria-labelledby="projects-title">
      <SectionHead id="projects" no="05" title="Featured engineering projects" />
      {projects.map((p, i) => <ProjectCard key={p.id} p={p} flip={i % 2 === 1} />)}
    </section>
  );
}

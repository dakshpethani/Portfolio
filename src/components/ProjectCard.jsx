import { useState } from "react";
import { Github, ExternalLink, ChevronDown } from "lucide-react";
import Reveal from "./Reveal.jsx";

// Original SVG preview shown when the screenshot file is missing. Clearly labelled as not a screenshot.
function Fallback({ p }) {
  const nodes = p.arch ? p.arch.flow : [p.name];
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={`Illustrative diagram for ${p.name}`} className="fb">
      <rect width="640" height="400" fill="#EDEFEA" />
      <rect x="24" y="24" width="592" height="352" fill="#fff" stroke="#D8DAD6" />
      <line x1="24" y1="64" x2="616" y2="64" stroke="#D8DAD6" />
      {[0, 1, 2].map((i) => <circle key={i} cx={44 + i * 16} cy="44" r="4" fill="#D8DAD6" />)}
      {nodes.map((n, i) => {
        const w = 520 / nodes.length - 16, x = 60 + i * (w + 16);
        return (<g key={n}>
          <rect x={x} y="150" width={w} height="90" fill="#F7F6F2" stroke="#386C65" />
          <text x={x + w / 2} y="200" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize={nodes.length > 3 ? 11 : 13} fill="#182B3A">{n}</text>
          {i < nodes.length - 1 && <path d={`M${x + w} 195 h16`} stroke="#386C65" strokeWidth="2" />}
        </g>);
      })}
      <text x="320" y="340" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#626A73">Illustrative preview. Not an application screenshot.</text>
    </svg>
  );
}
function Preview({ p }) {
  const [bad, setBad] = useState(false);
  return (
    <div className="shot">
      {bad ? <Fallback p={p} /> : <img src={p.image} alt={`${p.name} preview`} loading="lazy" onError={() => setBad(true)} />}
    </div>
  );
}
function Arch({ a }) {
  return (
    <div className="arch" aria-label="Technical architecture">
      <div className="flow">
        {a.flow.map((n, i) => (<span className="flow-item" key={n}><span className="node">{n}</span>{i < a.flow.length - 1 && <span className="arrow" aria-hidden="true">→</span>}</span>))}
      </div>
      {a.support?.length > 0 && (
        <p className="mono support">Supporting components connected to {a.flow[a.supportFrom ?? 0]}: {a.support.join(", ")}</p>
      )}
    </div>
  );
}
export default function ProjectCard({ p, flip }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal as="article" className={`proj ${flip ? "flip" : ""}`} >
      <div id={p.id} className="anchor" />
      <Preview p={p} />
      <div className="proj-body">
        <p className="mono meta">{p.no}  /  {p.category}</p>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        {p.problem && <><h4>Problem</h4><p>{p.problem}</p></>}
        {p.solution && <><h4>Solution</h4><p>{p.solution}</p></>}
        {p.arch && <><h4>Architecture</h4><Arch a={p.arch} /></>}
        {p.features.length > 0 && <><h4>Key features</h4><ul className="cols">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></>}
        {p.stack.length > 0 && <p className="mono techline">{p.stack.join("  /  ")}</p>}
        <div className="actions">
          {p.repo && <a className="btn btn-sm" href={p.repo} target="_blank" rel="noreferrer"><Github size={15} /> Repository</a>}
          {p.demo && <a className="btn btn-sm btn-ghost" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live demo</a>}
        </div>
        
        <div className={`drawer ${open ? "open" : ""}`}><div><p>{p.details}</p></div></div>
      </div>
    </Reveal>
  );
}

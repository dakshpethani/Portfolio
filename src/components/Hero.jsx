import { useState } from "react";
import { Github, Linkedin, Download } from "lucide-react";
import { profile } from "../data/portfolioData.js";
export default function Hero() {
  const [bad, setBad] = useState(false);
  return (
    <section id="top" className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="mono tag">{profile.label}</p>
        <p className="hero-name">{profile.name}</p>
        <h1 id="hero-title">{profile.tagline}</h1>
        <p className="hero-intro">{profile.intro}</p>
        <p className="hero-status mono">{profile.status}</p>
        <div className="actions">
          <a className="btn" href="#projects">View my work</a>
          <a className="btn btn-ghost" href={profile.resume} download><Download size={16} /> Download resume</a>
        </div>
        <div className="social">
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>}
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>}
        </div>
      </div>
      <figure className="portrait">
        <div className="portrait-frame">
          {bad ? <div className="portrait-fallback" role="img" aria-label="Portrait placeholder">DP</div>
            : <img src={profile.photo} alt={`Portrait of ${profile.name}`} onError={() => setBad(true)} />}
        </div>
        <figcaption>{profile.caption}</figcaption>
      </figure>
    </section>
  );
}

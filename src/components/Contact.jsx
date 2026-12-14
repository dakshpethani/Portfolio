import { useState } from "react";
import { Mail, Github, Linkedin, Download, Copy, Check } from "lucide-react";
import { profile } from "../data/portfolioData.js";
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { window.prompt("Copy email:", profile.email); }
  };
  return (
    <section id="contact" className="sec dark" aria-labelledby="contact-title">
      <div className="wrap contact">
        <div>
          <h2 id="contact-title">Let's build something meaningful.</h2>
          <p>I am interested in opportunities related to cloud engineering, backend development, infrastructure, and DevOps. I am open to internships, professional connections, technical collaboration, and learning opportunities.</p>
        </div>
        <ul className="contact-links">
          {profile.email && <li><a href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a> <button className="copy" onClick={copy} aria-live="polite">{copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy email</>}</button></li>}
          {profile.linkedin && <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a></li>}
          {profile.github && <li><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a></li>}
          <li><a href={profile.resume} download><Download size={18} /> Download resume</a></li>
        </ul>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "../data/portfolioData.js";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = nav.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="mono-mark" aria-label="Back to top">DP</a>
        <nav aria-label="Primary" className={`links ${open ? "open" : ""}`}>
          {nav.map(([id, l]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{l}</a>
          ))}
          <a className="btn btn-sm" href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
        </nav>
        <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </header>
  );
}

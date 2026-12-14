import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Expertise from "./components/Expertise.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Leadership from "./components/Leadership.jsx";
import Projects from "./components/Projects.jsx";
import Education from "./components/Education.jsx";
import Certifications from "./components/Certifications.jsx";
import Learning from "./components/Learning.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { useEffect } from "react";
import Lenis from "lenis";
export default function App() {
  useEffect(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const lenis = new Lenis({ lerp: 0.07, wheelMultiplier: 0.9, anchors: { offset: -72 } });
  let id;
  const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
  id = requestAnimationFrame(raf);
  return () => { cancelAnimationFrame(id); lenis.destroy(); };
}, []);
  return (<>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar />
    <main id="main">
      <Hero /><About /><Expertise /><Skills /><Experience /><Leadership />
      <Projects /><Education /><Certifications /><Learning /><Contact />
    </main>
    <Footer />
  </>);
}

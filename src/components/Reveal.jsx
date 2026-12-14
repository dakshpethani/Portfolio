import { useEffect, useRef, useState } from "react";
// Fades content in once as it enters the viewport. CSS disables it for reduced motion.
export default function Reveal({ children, as: Tag = "div", className = "" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${on ? "in" : ""} ${className}`}>{children}</Tag>;
}
export function SectionHead({ id, no, title, children }) {
  return (
    <Reveal className="section-head">
      <span className="mono secno">{no}</span>
      <div><h2 id={id + "-title"}>{title}</h2>{children && <p className="lede">{children}</p>}</div>
    </Reveal>
  );
}

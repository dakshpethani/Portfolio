    import { useEffect, useRef, useState } from "react";

    // Update the email, LinkedIn URL, resume file and project links before publishing.
    const DATA = {
    name: "Daksh Pethani",
    role: "Aspiring Cloud Engineer | Backend Developer",
    status: "Building reliable cloud and backend systems",
    available: "OPEN TO INTERNSHIP & PLACEMENT OPPORTUNITIES",
    summary:
        "I am an Information Technology student interested in cloud computing, backend engineering and DevOps. I enjoy building practical systems, designing REST APIs, monitoring infrastructure and learning how reliable applications are deployed and operated.",
    email: "dakshpethani0@gmail.com",
    resume: "/resume.pdf",
    links: [
        { label: "GitHub", url: "https://github.com/dakshpethani" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/daksh-pethani-967768282/" },
    ],
    skills: {
        "Programming": ["Java", "C++", "JavaScript", "Python","C"],
        "Backend Development": ["Spring Boot", "REST APIs", "Hibernate", "JPA"],
        "Frontend Development": ["React.js", "HTML", "CSS"],
        "Cloud & DevOps": ["AWS", "Docker", "Git", "GitHub Actions", "Linux", "Terraform (Learning)","Kubernates (Learning)","Nginx"],
        "Monitoring & Observability": ["Prometheus", "Grafana", "Metrics & Alerting"],
        "Databases": ["MySQL", "PostgreSQL"],
    },
    projects: [
        {
        title: "CloudOps – Cloud Infrastructure Monitoring Platform",
        status: "Completed",
        summary:
            "Developed a cloud monitoring platform to observe server health, visualize infrastructure metrics and manage threshold-based alerts from a centralized dashboard.",
        points: [
            "Built a Spring Boot backend and React dashboard for monitoring registered servers and their health status.",
            "Integrated Prometheus metrics for CPU, memory and disk monitoring, with a custom monitoring agent.",
            "Implemented alert thresholds, alert state tracking and email notifications for server incidents.",
            "Added historical metric views and health indicators to support infrastructure troubleshooting.",
            "Prepared the application for cloud deployment using Docker and environment-based configuration.",
        ],
        tech: [
            "Java",
            "Spring Boot",
            "React",
            "Prometheus",
            "MySQL",
            "Docker",
            "JavaScript"
        ],
        code: "https://github.com/dakshpethani/CloudOps",
        live: "https://cloud-ops-two.vercel.app/",
        },
    ],
    education: [
        {
        period: "Currently pursuing",
        title: "B.Tech – Information Technology",
        place: "Dharmsinh Desai University (DDU)",
        note: "Undergraduate studies in Information Technology.",
        },
        {
        period: "Completed",
        title: "Diploma – Computer Engineering",
        place: "Tapi Diploma Engineering College  ",
        note: "Foundation in programming, computer systems and software development.",
        },
    ],
    certifications: [
        {
        name: "AWS Cloud Foundations",
        issuer: "AWS Academy / AWS Learning",
        year: "Completed",
        },
        {
        name: "CCNA – Introduction",
        issuer: "Networking fundamentals",
        year: "Completed",
        },
        {
        name: "AWS Cloud Practitioner",
        issuer: "Amazon Web Services",
        year: "In progress",
        },
    ],
    };

    const COLORS = ["#60A5FA", "#34D399", "#A78BFA", "#FBBF24", "#22D3EE", "#F472B6"];

    const reduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const CSS = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');

    .pf {
    --bg: #0B1120;
    --surface: #111827;
    --surface-2: #172033;
    --ink: #F8FAFC;
    --muted: #A5B4C7;
    --line: rgba(148,163,184,.17);
    --accent: #60A5FA;
    --accent-strong: #3B82F6;
    --ok: #34D399;
    min-height: 100vh;
    background: var(--bg);
    color: var(--ink);
    color-scheme: dark;
    font: 400 16px/1.7 'Manrope', system-ui, sans-serif;
    text-align: left;
    }
    .pf * { box-sizing: border-box; }
    .pf a { color: inherit; }
    .pf a:focus-visible, .pf button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
    }
    .pf .wrap { width: min(1120px, calc(100% - 48px)); margin: 0 auto; }
    .pf .top {
    position: sticky; top: 0; z-index: 20;
    background: rgba(11,17,32,.9);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--line);
    }
    .pf .top .wrap {
    min-height: 72px; display: flex; justify-content: space-between;
    align-items: center; gap: 24px;
    }
    .pf .brand {
    font-size: 1.15rem; font-weight: 800; letter-spacing: -.04em;
    text-decoration: none; white-space: nowrap;
    }
    .pf .brand span { color: var(--accent); }
    .pf .top nav { display: flex; align-items: center; gap: 26px; }
    .pf .top nav a {
    color: var(--muted); font-size: .88rem; text-decoration: none;
    transition: color .2s ease;
    }
    .pf .top nav a:hover { color: var(--ink); }
    .pf .top nav .nav-contact {
    color: white; background: var(--accent-strong);
    padding: 9px 15px; border-radius: 7px;
    }
    .pf .menu-toggle {
    display: none; color: var(--ink); background: transparent;
    border: 1px solid var(--line); border-radius: 7px;
    padding: 7px 10px; font: inherit; cursor: pointer;
    }
    .pf .hero {
    position: relative; overflow: hidden;
    padding: 112px 0 100px; border-bottom: 1px solid var(--line);
    }
    .pf .hero canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .45; }
    .pf .hero .wrap { position: relative; z-index: 1; }
    .pf .hero-content { max-width: 790px; text-align: left; }
    .pf .badge {
    display: inline-flex; align-items: center; gap: 9px;
    color: #BFDBFE; background: rgba(30,58,138,.22);
    border: 1px solid rgba(96,165,250,.25);
    border-radius: 999px; padding: 7px 13px; margin-bottom: 30px;
    font: 500 .72rem 'DM Mono', monospace; letter-spacing: .07em;
    }
    .pf .badge i { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); }
    .pf .eyebrow {
    color: var(--accent); font: 500 .76rem 'DM Mono', monospace;
    letter-spacing: .12em; text-transform: uppercase; margin: 0 0 16px;
    }
    .pf .hero h1 {
    max-width: 850px; margin: 0 0 18px;
    font-size: clamp(3rem, 8vw, 5.8rem); line-height: 1.04;
    letter-spacing: -.065em; font-weight: 800;
    }
    .pf .hero h1 span { color: var(--accent); }
    .pf .role { color: #CBD5E1; font-size: clamp(1.15rem, 2.4vw, 1.55rem); margin: 0 0 20px; }
    .pf .sum { max-width: 680px; color: var(--muted); margin: 0 0 30px; font-size: 1rem; }
    .pf .actions { display: flex; align-items: center; justify-content: flex-start; gap: 12px; flex-wrap: wrap; }
    .pf .btn {
    display: inline-flex; align-items: center; justify-content: center;
    padding: 11px 17px; border-radius: 7px; background: var(--accent-strong);
    color: white !important; text-decoration: none; font-weight: 700; font-size: .88rem;
    border: 1px solid var(--accent-strong); transition: background .2s, transform .2s;
    }
    .pf .btn:hover { background: #2563EB; transform: translateY(-1px); }
    .pf .btn.ghost { background: transparent; border-color: var(--line); color: var(--ink) !important; }
    .pf .btn.ghost:hover { border-color: var(--accent); color: #BFDBFE !important; }
    .pf .social-links { display: flex; gap: 18px; margin-top: 30px; }
    .pf .social-links a { color: var(--muted); text-decoration: none; font-size: .88rem; }
    .pf .social-links a:hover { color: var(--accent); }
    .pf section { padding: 78px 0; border-bottom: 1px solid var(--line); scroll-margin-top: 72px; }
    .pf .section-inner { width: min(1120px, calc(100% - 48px)); margin: 0 auto; }
    .pf .section-heading { max-width: 720px; margin: 0 0 34px; text-align: left; }
    .pf h2 {
    font-size: clamp(1.8rem, 4vw, 2.45rem); line-height: 1.2;
    letter-spacing: -.045em; margin: 0 0 12px; font-weight: 800;
    }
    .pf .section-note { color: var(--muted); margin: 0; max-width: 700px; }
    .pf .skills {
    display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px;
    }
    .pf .skill-group {
    background: var(--surface); border: 1px solid var(--line);
    border-radius: 10px; padding: 22px; text-align: left;
    }
    .pf .skill-group h3 { font-size: 1rem; margin: 0 0 15px; }
    .pf .skill-group h3:before {
    content: ''; display: inline-block; width: 8px; height: 8px;
    border-radius: 2px; background: var(--c); margin: 0 10px 1px 0;
    }
    .pf .skill-list { display: flex; flex-wrap: wrap; gap: 8px; }
    .pf .skill-list span, .pf .tags span {
    color: #DCEBFF; background: rgba(59,130,246,.10);
    border: 1px solid rgba(96,165,250,.2); border-radius: 5px;
    padding: 5px 9px; font-size: .78rem;
    }
    .pf .proj { display: grid; gap: 18px; }
    .pf .card {
    background: linear-gradient(145deg, rgba(23,32,51,.98), rgba(17,24,39,.98));
    border: 1px solid var(--line); border-left: 3px solid var(--accent);
    border-radius: 10px; padding: 28px; text-align: left;
    transition: border-color .2s, transform .2s;
    }
    .pf .card:hover { border-color: rgba(96,165,250,.55); transform: translateY(-2px); }
    .pf .project-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
    .pf .card h3 { font-size: 1.3rem; line-height: 1.35; margin: 0 0 8px; }
    .pf .project-status {
    flex: 0 0 auto; color: #A7F3D0; background: rgba(16,185,129,.1);
    border: 1px solid rgba(52,211,153,.25); border-radius: 20px;
    padding: 4px 10px; font: 500 .7rem 'DM Mono', monospace;
    }
    .pf .card .project-summary { color: var(--muted); margin: 0 0 18px; }
    .pf .card ul { padding-left: 20px; margin: 0 0 22px; }
    .pf .card li { color: #D6DEE9; margin: 7px 0; padding-left: 3px; }
    .pf .card li::marker { color: var(--accent); }
    .pf .cfoot { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
    .pf .tags { display: flex; flex-wrap: wrap; gap: 7px; }
    .pf .project-links { display: flex; flex-wrap: wrap; gap: 16px; }
    .pf .project-links a { color: var(--accent); font-size: .86rem; font-weight: 700; text-decoration: none; }
    .pf .project-links a:hover { text-decoration: underline; }
    .pf .timeline { border-left: 1px solid rgba(96,165,250,.35); margin-left: 5px; padding-left: 24px; }
    .pf .row { position: relative; padding: 0 0 28px; text-align: left; }
    .pf .row:last-child { padding-bottom: 0; }
    .pf .row:before {
    content: ''; position: absolute; left: -30px; top: 7px;
    width: 10px; height: 10px; border-radius: 50%;
    background: var(--accent); box-shadow: 0 0 0 4px var(--bg);
    }
    .pf .row .period { color: var(--accent); font: 500 .75rem 'DM Mono', monospace; margin-bottom: 5px; }
    .pf .row strong { display: block; font-size: 1rem; }
    .pf .row .place { color: #CBD5E1; margin-top: 3px; }
    .pf .row p { color: var(--muted); margin: 6px 0 0; font-size: .9rem; }
    .pf .contact-panel {
    padding: 32px; background: var(--surface); border: 1px solid var(--line);
    border-radius: 10px; text-align: left;
    }
    .pf .contact-panel p { color: var(--muted); max-width: 650px; margin: 0 0 24px; }
    .pf footer { padding: 26px 0; color: var(--muted); font-size: .82rem; }
    .pf footer .wrap { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
    .pf footer a { margin-left: 16px; text-decoration: none; }
    .pf footer a:hover { color: var(--accent); }
    .pf .reveal { opacity: 0; transform: translateY(10px); transition: opacity .5s ease, transform .5s ease; }
    .pf .reveal.in { opacity: 1; transform: none; }
    @media (max-width: 850px) {
    .pf .skills { grid-template-columns: repeat(2,minmax(0,1fr)); }
    .pf .top nav { gap: 16px; }
    }
    @media (max-width: 650px) {
    .pf .wrap, .pf .section-inner { width: min(100% - 36px, 1120px); }
    .pf .top .wrap { min-height: 66px; }
    .pf .menu-toggle { display: block; }
    .pf .top nav {
        display: none; position: absolute; top: 66px; left: 0; right: 0;
        padding: 18px; background: var(--surface); border-bottom: 1px solid var(--line);
        flex-direction: column; align-items: flex-start; gap: 17px;
    }
    .pf .top nav.open { display: flex; }
    .pf .hero { padding: 76px 0 70px; }
    .pf section { padding: 60px 0; }
    .pf .skills { grid-template-columns: 1fr; }
    .pf .card { padding: 21px; }
    .pf .project-top { flex-direction: column; }
    .pf .contact-panel { padding: 23px; }
    .pf footer .wrap { flex-direction: column; }
    }
    @media (prefers-reduced-motion: reduce) {
    .pf *, .pf *:before, .pf *:after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
    .pf .reveal { opacity: 1; transform: none; }
    }
    `;

    function ServiceMesh() {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext("2d");
        if (!ctx) return undefined;

        let width = 0;
        let height = 0;
        let nodes = [];
        let edges = [];
        let packets = [];
        let frame;
        let stopped = false;

        function setup() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        nodes = Array.from(
            { length: Math.max(8, Math.floor(width / 85)) },
            () => ({
            x: width * (0.4 + Math.random() * 0.6),
            y: Math.random() * height,
            })
        );

        edges = [];
        nodes.forEach((a, i) => {
            nodes.forEach((b, j) => {
            if (i < j && Math.hypot(a.x - b.x, a.y - b.y) < 190) {
                edges.push([a, b]);
            }
            });
        });
        packets = [];
        }

        function draw(animate) {
        ctx.clearRect(0, 0, width, height);
        ctx.strokeStyle = "rgba(96,165,250,.13)";
        ctx.lineWidth = 1;

        edges.forEach(([a, b]) => {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
        });

        ctx.fillStyle = "rgba(96,165,250,.35)";
        nodes.forEach((node) => {
            ctx.beginPath();
            ctx.arc(node.x, node.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
        });

        if (!animate || stopped) return;

        if (edges.length && Math.random() < 0.035 && packets.length < 12) {
            const [a, b] = edges[Math.floor(Math.random() * edges.length)];
            packets.push(Math.random() < 0.5 ? { a, b, t: 0 } : { a: b, b: a, t: 0 });
        }

        packets = packets.filter((packet) => {
            packet.t += 0.012;
            ctx.fillStyle = "#60A5FA";
            ctx.globalAlpha = Math.sin(packet.t * Math.PI);
            ctx.beginPath();
            ctx.arc(
            packet.a.x + (packet.b.x - packet.a.x) * packet.t,
            packet.a.y + (packet.b.y - packet.a.y) * packet.t,
            2.4,
            0,
            Math.PI * 2
            );
            ctx.fill();
            ctx.globalAlpha = 1;
            return packet.t < 1;
        });

        frame = requestAnimationFrame(() => draw(true));
        }

        const onResize = () => {
        setup();
        if (reduced()) draw(false);
        };

        setup();
        draw(!reduced());
        window.addEventListener("resize", onResize);

        return () => {
        stopped = true;
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", onResize);
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" />;
    }

    function Reveal({ children, delay = 0 }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(reduced());

    useEffect(() => {
        if (visible) return undefined;

        const element = ref.current;
        if (!element || !("IntersectionObserver" in window)) {
        setVisible(true);
        return undefined;
        }

        const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            }
        },
        { threshold: 0.12 }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [visible]);

    return (
        <div
        ref={ref}
        className={`reveal ${visible ? "in" : ""}`}
        style={{ transitionDelay: `${delay}ms` }}
        >
        {children}
        </div>
    );
    }

    function Section({ id, eyebrow, title, note, children }) {
    return (
        <section id={id}>
        <div className="section-inner">
            <Reveal>
            <div className="section-heading">
                {eyebrow && <p className="eyebrow">{eyebrow}</p>}
                <h2>{title}</h2>
                {note && <p className="section-note">{note}</p>}
            </div>
            </Reveal>
            {children}
        </div>
        </section>
    );
    }

    export default function Portfolio() {
    const [menuOpen, setMenuOpen] = useState(false);
    const d = DATA;

    return (
        <div className="pf">
        <style>{CSS}</style>

        <header className="top">
            <div className="wrap">
            <a href="#top" className="brand">
                DAKSH<span>.</span>
            </a>

            <button
                className="menu-toggle"
                type="button"
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
            >
                {menuOpen ? "Close" : "Menu"}
            </button>

            <nav className={menuOpen ? "open" : ""}>
                <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
                <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
                <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
                <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
                <a href="#certifications" onClick={() => setMenuOpen(false)}>Certifications</a>
                <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </nav>
            </div>
        </header>

        <main>
            <div className="hero" id="top">
            <ServiceMesh />
            <div className="wrap">
                <div className="hero-content">
                <Reveal>
                    <div className="badge"><i />{d.available}</div>
                </Reveal>
                <Reveal delay={80}>
                    <p className="eyebrow">HELLO, I'M</p>
                    <h1>{d.name}<span>.</span></h1>
                    <p className="role">{d.role}</p>
                </Reveal>
                <Reveal delay={150}>
                    <p className="sum">{d.summary}</p>
                </Reveal>
                <Reveal delay={220}>
                    <div className="actions">
                    <a className="btn" href="#projects">Explore projects ↗</a>
                    <a className="btn ghost" href={d.resume} target="_blank" rel="noreferrer">View resume ↗</a>
                    </div>
                    <div className="social-links">
                    {d.links.map((link) => (
                        <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
                        {link.label} ↗
                        </a>
                    ))}
                    </div>
                </Reveal>
                </div>
            </div>
            </div>

            <Section
            id="about"
            eyebrow="01 / ABOUT"
            title="A little about me."
            note="I focus on building practical software and understanding the infrastructure that keeps applications reliable."
            >
            <Reveal>
                <p className="section-note">
                I am pursuing a B.Tech in Information Technology after completing a
                Diploma in Computer Engineering. My interests include Java backend
                development, AWS cloud services, infrastructure monitoring and
                DevOps automation. I learn by building projects, testing real
                workflows and documenting what I implement.
                </p>
            </Reveal>
            </Section>

            <Section
            id="skills"
            eyebrow="02 / TOOLKIT"
            title="Technical skills."
            note="Technologies and tools I have worked with or am currently learning."
            >
            <div className="skills">
                {Object.entries(d.skills).map(([group, items], index) => (
                <Reveal key={group} delay={index * 45}>
                    <div className="skill-group" style={{ "--c": COLORS[index % COLORS.length] }}>
                    <h3>{group}</h3>
                    <div className="skill-list">
                        {items.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    </div>
                </Reveal>
                ))}
            </div>
            </Section>

            <Section
            id="projects"
            eyebrow="03 / SELECTED WORK"
            title="Projects."
            note="A selection of practical projects demonstrating my approach to software engineering and cloud infrastructure."
            >
            <div className="proj">
                {d.projects.map((project, index) => (
                <Reveal key={project.title} delay={index * 70}>
                    <article className="card">
                    <div className="project-top">
                        <h3>{project.title}</h3>
                        <span className="project-status">{project.status}</span>
                    </div>
                    <p className="project-summary">{project.summary}</p>
                    <ul>
                        {project.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                    <div className="cfoot">
                        <div className="tags">
                        {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                        </div>
                        <div className="project-links">
                        <a href={project.code} target="_blank" rel="noreferrer">Source code ↗</a>
                        <a href={project.live} target="_blank" rel="noreferrer">Live service ↗</a>
                        </div>
                    </div>
                    </article>
                </Reveal>
                ))}
            </div>
            </Section>
            <Section
    id="experience"
    eyebrow="04 / PROFESSIONAL EXPERIENCE"
    title="Experience."
    note="My industry training and professional development."
    >
    <div className="timeline">
        <Reveal>
        <div className="row">
            <div className="period">Training Internship</div>
            <strong>AWS Cloud Training Intern</strong>
            <div className="place">SKILLDISHA TECHLAB SOLUTION</div>
            <p>
            May 2026 - July 2026
            </p>
        </div>
        </Reveal>
    </div>
    </Section>

            <Section
            id="education"
            eyebrow="04 / ACADEMIC BACKGROUND"
            title="Education."
            note="My formal academic qualifications."
            >
            <div className="timeline">
                {d.education.map((item) => (
                <Reveal key={item.title}>
                    <div className="row">
                    <div className="period">{item.period}</div>
                    <strong>{item.title}</strong>
                    <div className="place">{item.place}</div>
                    <p>{item.note}</p>
                    </div>
                </Reveal>
                ))}
            </div>
            </Section>

            <Section
            id="certifications"
            eyebrow="05 / PROFESSIONAL DEVELOPMENT"
            title="Certifications & achievements."
            note="Certifications and professional learning."
            >
            <div className="timeline">
                {d.certifications.map((item) => (
                <Reveal key={item.name}>
                    <div className="row">
                    <div className="period">{item.year}</div>
                    <strong>{item.name}</strong>
                    <div className="place">{item.issuer}</div>
                    </div>
                </Reveal>
                ))}
            </div>
            </Section>

            <Section
            id="contact"
            eyebrow="06 / CONTACT"
            title="Let's connect."
            note="I'm interested in internship and entry-level opportunities in cloud engineering, backend development and DevOps."
            >
            <Reveal>
                <div className="contact-panel">
                <p>
                    Have an opportunity, project idea or technical discussion in mind?
                    Feel free to reach out.
                </p>
                <div className="actions">
                    <a className="btn" href={`mailto:${d.email}`}>Email me ↗</a>
                    {d.links.map((link) => (
                    <a key={link.label} className="btn ghost" href={link.url} target="_blank" rel="noreferrer">
                        {link.label} ↗
                    </a>
                    ))}
                </div>
                </div>
            </Reveal>
            </Section>
        </main>

        
        <footer>
    <div className="wrap">
        <div>
        <strong>DAKSH.</strong>
        <p>Building reliable cloud and backend systems.</p>
        <small>
            © {new Date().getFullYear()} {d.name}. All rights reserved.
        </small>
        </div>

        <div className="footer-links">
        {d.links.map((link) => (
            <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            >
            {link.label} ↗
            </a>
        ))}
        <a href={`mailto:${d.email}`}>Email ↗</a>
        </div>

        
    </div>
    </footer>
        </div>
    );
    }

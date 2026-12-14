import { profile } from "../data/portfolioData.js";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot">
        <div><strong>{profile.name}</strong><p>Cloud Engineering / Backend Development / DevOps</p></div>
        <nav aria-label="Footer">
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          {profile.email && <a href={`mailto:${profile.email}`}>Email</a>}
          <a href="#top">Back to top</a>
        </nav>
        <p className="mono">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}

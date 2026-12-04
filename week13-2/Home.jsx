import { Link } from "react-router-dom";
import { projects } from "../data.js";

export default function Home() {
  return (
    <section className="hero">
      <div className="eyebrow"><span className="eyebrow-dot" /> WEB PROGRAMMING PORTFOLIO · 2026</div>
      <h1>Hello, I'm <span>Smriti Shrestha.</span></h1>
      <p className="hero-lead">Computer Engineering student at Gachon University, learning to build useful and thoughtful digital experiences.</p>
      <div className="hero-actions">
        <Link className="button primary" to="/projects">Explore my projects <span>↗</span></Link>
        <Link className="button secondary" to="/about">More about me</Link>
      </div>
      <div className="stats">
        <div className="stat"><strong>{projects.length}</strong><span>Featured projects</span></div>
        <div className="stat"><strong>5+</strong><span>Technologies explored</span></div>
        <div className="stat"><strong>2026</strong><span>Learning year</span></div>
      </div>
      <div className="home-note">
        <div className="note-icon">✦</div>
        <div><strong>Curious mind. Continuous learner.</strong><p>Exploring web development one project at a time.</p></div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';

export default function Home() {
  return <>
    <section className="hero">
      <p className="eyebrow">WEB PROGRAMMING · 2026</p>
      <h1>Turning GitHub data<br/><span>into a portfolio.</span></h1>
      <p className="hero-copy">A React project that connects to the GitHub REST API and displays live repositories, project details, recent commits, and profile information.</p>
      <div className="hero-actions"><Link className="button" to="/projects">Explore my projects ↗</Link><Link className="text-link" to="/about">About this project</Link></div>
      <div className="hero-note"><span className="live-dot"/> Live data from the GitHub public API</div>
    </section>
    <section className="feature-grid">
      <article className="feature-card"><span>01</span><h2>Real repositories</h2><p>Fetch up to 10 recently updated repositories and show their details.</p></article>
      <article className="feature-card"><span>02</span><h2>Language filters</h2><p>Filter projects by JavaScript, CSS, Python, or view everything.</p></article>
      <article className="feature-card"><span>03</span><h2>Dynamic details</h2><p>Open a repository to see its statistics and five recent commits.</p></article>
    </section>
  </>;
}

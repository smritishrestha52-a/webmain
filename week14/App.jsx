import { NavLink, Route, Routes, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import About from './pages/About.jsx';
import './styles.css';

export default function App() {
  return <div className="app-shell">
    <header className="topbar">
      <Link className="brand" to="/">SS<span>.</span></Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <span className="week-pill">WEEK 14 · API</span>
    </header>
    <main className="page"><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:name" element={<ProjectDetail />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<div className="panel"><p className="eyebrow">404 · PAGE NOT FOUND</p><h1>That page wandered off.</h1><Link className="button" to="/">Back home</Link></div>} />
    </Routes></main>
    <footer>Built by Smriti Shrestha · Computer Engineering · Gachon University</footer>
  </div>;
}

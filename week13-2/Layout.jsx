import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">SS<span>.</span></NavLink>
        <nav className="navigation" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>
      <main className="main-content"><Outlet /></main>
      <footer className="footer">
        <p>© 2026 Smriti Shrestha · Computer Engineering · Gachon University</p>
        <p>Built with React &amp; React Router</p>
      </footer>
    </div>
  );
}

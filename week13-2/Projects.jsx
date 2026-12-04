import { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data.js";

const filters = ["All", "React", "JavaScript", "API", "HTML"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredProjects = projects.filter(project =>
    activeFilter === "All" || project.tech.includes(activeFilter)
  );

  return (
    <section className="page-section">
      <p className="eyebrow">MY WORK</p>
      <h1 className="page-title">Featured <span>projects</span></h1>
      <p className="section-intro">A collection of projects and exercises from my web development learning journey.</p>
      <div className="filter-row" aria-label="Filter projects by technology">
        {filters.map(filter => (
          <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>
            {filter}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {filteredProjects.map((project, index) => (
          <article className="project-card" key={project.id}>
            <div className={`project-visual visual-${project.id}`}><span>0{index + 1}</span><b>✦</b></div>
            <div className="project-card-body">
              <p className="project-category">{project.category} · {project.year}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="tag-row">{project.tech.map(tag => <span key={tag}>{tag}</span>)}</div>
              <Link className="text-link" to={`/projects/${project.id}`}>View project details <span>→</span></Link>
            </div>
          </article>
        ))}
      </div>
      {filteredProjects.length === 0 && <p className="empty-state">No projects match this filter.</p>}
    </section>
  );
}

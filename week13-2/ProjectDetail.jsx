import { Link, useNavigate, useParams } from "react-router-dom";
import { projects } from "../data.js";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(item => item.id === id);

  if (!project) {
    return <section className="page-section"><h1 className="page-title">Project not found</h1><Link className="button primary" to="/projects">Back to projects</Link></section>;
  }

  return (
    <section className="page-section detail-section">
      <button className="back-button" onClick={() => navigate(-1)}>← Go back</button>
      <p className="eyebrow">PROJECT DETAILS · {project.year}</p>
      <h1 className="page-title">{project.title}</h1>
      <p className="section-intro">{project.description}</p>
      <div className="detail-panel">
        <div><span className="detail-label">CATEGORY</span><h3>{project.category}</h3></div>
        <div><span className="detail-label">TECHNOLOGIES</span><div className="tag-row">{project.tech.map(tag => <span key={tag}>{tag}</span>)}</div></div>
        <div><span className="detail-label">OVERVIEW</span><p>{project.details}</p></div>
        <div><span className="detail-label">WHAT I LEARNED</span><p>{project.outcome}</p></div>
      </div>
      <Link className="text-link" to="/projects">← All projects</Link>
    </section>
  );
}

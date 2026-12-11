import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { Loading, ErrorMessage } from '../components/Status.jsx';

const USERNAME = 'smritishrestha52-a';
const filters = ['All', 'JavaScript', 'CSS', 'Python'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const { data: repos, loading, error } = useFetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=10`);
  const visibleRepos = useMemo(() => (repos || []).filter(repo => filter === 'All' || repo.language === filter), [repos, filter]);

  return <>
    <div className="section-heading"><div><p className="eyebrow">LIVE FROM GITHUB</p><h1>My projects<span>.</span></h1></div><p>Recently updated public repositories from my GitHub account.</p></div>
    <div className="filter-row" aria-label="Filter repositories">{filters.map(item => <button key={item} className={filter === item ? 'filter active' : 'filter'} onClick={() => setFilter(item)}>{item}</button>)}</div>
    {loading && <Loading text="Fetching repositories…"/>}
    {error && <ErrorMessage message={error}/>}
    {!loading && !error && visibleRepos.length === 0 && <div className="empty">No repositories found for this language yet.</div>}
    <div className="repo-grid">{visibleRepos.map(repo => <article className="repo-card" key={repo.id}>
      <div className="repo-top"><span className="repo-icon">⌘</span><span className="repo-language"><i style={{background: repo.language === 'JavaScript' ? '#e8c84a' : repo.language === 'CSS' ? '#6b9fe8' : '#6ca77c'}}/>{repo.language || 'Other'}</span></div>
      <h2><Link to={`/projects/${encodeURIComponent(repo.name)}`}>{repo.name}</Link></h2>
      <p className="repo-description">{repo.description || 'No description has been added to this repository yet.'}</p>
      {repo.topics?.length > 0 && <div className="topics">{repo.topics.slice(0, 4).map(topic => <span key={topic}>{topic}</span>)}</div>}
      <div className="repo-stats"><span>★ {repo.stargazers_count}</span><span>⑂ {repo.forks_count}</span><span>{new Date(repo.updated_at).toLocaleDateString()}</span></div>
      <div className="repo-links"><Link to={`/projects/${encodeURIComponent(repo.name)}`}>View details ↗</Link><a href={repo.html_url} target="_blank" rel="noreferrer">GitHub ↗</a>{repo.homepage && <a href={repo.homepage} target="_blank" rel="noreferrer">Live demo ↗</a>}</div>
    </article>)}</div>
    <p className="api-note">Data source: api.github.com · Public repositories only</p>
  </>;
}

import { Link, useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { Loading, ErrorMessage } from '../components/Status.jsx';

const USERNAME = 'smritishrestha52-a';
export default function ProjectDetail() {
  const { name } = useParams();
  const repoUrl = `https://api.github.com/repos/${USERNAME}/${encodeURIComponent(name)}`;
  const commitsUrl = `https://api.github.com/repos/${USERNAME}/${encodeURIComponent(name)}/commits?per_page=5`;
  const repo = useFetch(repoUrl);
  const commits = useFetch(commitsUrl);

  if (repo.loading) return <Loading text="Loading repository details…"/>;
  if (repo.error) return <><Link className="back-link" to="/projects">← All projects</Link><ErrorMessage message={repo.error}/></>;
  if (!repo.data) return <div className="empty">Repository not found. <Link to="/projects">Return to projects</Link>.</div>;

  return <>
    <Link className="back-link" to="/projects">← All projects</Link>
    <section className="detail-hero"><p className="eyebrow">GITHUB REPOSITORY</p><h1>{repo.data.name}<span>.</span></h1><p>{repo.data.description || 'No description available.'}</p><div className="detail-stats"><span>★ <b>{repo.data.stargazers_count}</b> stars</span><span>⑂ <b>{repo.data.forks_count}</b> forks</span><span>{repo.data.language || 'Language not specified'}</span></div><div className="hero-actions"><a className="button" href={repo.data.html_url} target="_blank" rel="noreferrer">Open on GitHub ↗</a>{repo.data.homepage && <a className="text-link" href={repo.data.homepage} target="_blank" rel="noreferrer">Live demo ↗</a>}</div></section>
    {repo.data.topics?.length > 0 && <section className="panel"><h2>Topics</h2><div className="topics">{repo.data.topics.map(topic => <span key={topic}>{topic}</span>)}</div></section>}
    <section className="panel commits-panel"><div className="section-heading"><div><p className="eyebrow">LATEST ACTIVITY</p><h2>Recent commits</h2></div><span className="count-label">LATEST 5</span></div>
      {commits.loading && <Loading text="Fetching commits…"/>}
      {commits.error && <ErrorMessage message={commits.error}/>}
      {!commits.loading && !commits.error && <div className="commit-list">{(commits.data || []).map(commit => <article className="commit" key={commit.sha}><span className="commit-dot"/><div><h3>{commit.commit.message.split('\n')[0]}</h3><p>{commit.commit.author?.name || 'Unknown author'} · {new Date(commit.commit.author?.date || Date.now()).toLocaleDateString()}</p></div><code>{commit.sha.slice(0, 7)}</code></article>)}</div>}
      {!commits.loading && !commits.error && commits.data?.length === 0 && <p>No commits were returned for this repository.</p>}
    </section>
  </>;
}

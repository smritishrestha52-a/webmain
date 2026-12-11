export default function RepoCard({ repo, onDetails }) {
  return <article className="repo-card">
    <h3>{repo.name}</h3>
    <p>{repo.description || 'No description provided.'}</p>
    <p>{repo.language || 'No language'} · ★ {repo.stargazers_count} · Forks {repo.forks_count}</p>
    <div>{(repo.topics || []).map(topic => <span className="tag" key={topic}>{topic}</span>)}</div>
    <button onClick={() => onDetails(repo.name)}>Details</button>
    <a href={repo.html_url} target="_blank" rel="noreferrer">GitHub ↗</a>
    {repo.homepage && <a href={repo.homepage} target="_blank" rel="noreferrer">Live demo ↗</a>}
  </article>;
}

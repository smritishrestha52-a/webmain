import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

export default function RepoDetail() {
  const { owner, name } = useParams();
  const base = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(name)}`;
  const repo = useFetch(base);
  const commits = useFetch(`${base}/commits?per_page=5`);
  if (repo.loading) return <p>Loading repository…</p>;
  if (repo.error) return <p role="alert">{repo.error}</p>;
  return <main>
    <Link to="/explorer">← Back to explorer</Link>
    <h1>{repo.data.full_name}</h1>
    <p>{repo.data.description}</p>
    <p>Stars: {repo.data.stargazers_count} · Forks: {repo.data.forks_count}</p>
    <h2>Latest five commits</h2>
    {commits.loading && <p>Loading commits…</p>}
    {commits.error && <p role="alert">{commits.error}</p>}
    {(commits.data || []).map(commit => <article key={commit.sha}>
      <code>{commit.sha.slice(0, 7)}</code> {commit.commit.message}
    </article>)}
  </main>;
}

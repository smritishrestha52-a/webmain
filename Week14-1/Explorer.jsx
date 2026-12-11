import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import RepoCard from '../components/RepoCard';

export default function Explorer() {
  const [draft, setDraft] = useState('octocat');
  const [username, setUsername] = useState('octocat');
  const [language, setLanguage] = useState('All');
  const { data, loading, error } = useFetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`
  );
  const visible = (data || []).filter(repo =>
    language === 'All' || (repo.language || '').toLowerCase() === language.toLowerCase()
  );
  function submit(event) {
    event.preventDefault();
    if (draft.trim()) { setUsername(draft.trim()); setLanguage('All'); }
  }
  return <main>
    <h1>GitHub Repository Explorer</h1>
    <form onSubmit={submit}>
      <input value={draft} onChange={event => setDraft(event.target.value)} placeholder="GitHub username" />
      <button disabled={!draft.trim() || loading}>Search</button>
    </form>
    {loading && <p>Loading @{username}…</p>}
    {error && <p role="alert">Could not load user: {error}</p>}
    <div className="filters">{['All', 'JavaScript', 'CSS', 'Python'].map(item =>
      <button key={item} onClick={() => setLanguage(item)} aria-pressed={language === item}>{item}</button>
    )}</div>
    <div className="repo-grid">{visible.map(repo =>
      <RepoCard key={repo.id} repo={repo} onDetails={name => location.hash = `/repos/${username}/${name}`} />
    )}</div>
  </main>;
}

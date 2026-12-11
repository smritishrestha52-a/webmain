import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import RepoCard from '../components/RepoCard';

const USERNAME = 'smritishrestha52-a';

export default function Portfolio() {
  const { data: repos, loading, error } = useFetch(
    `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=10`
  );
  const [language, setLanguage] = useState('All');
  const [selected, setSelected] = useState(null);
  const visible = (repos || []).filter(repo =>
    language === 'All' || (repo.language || '').toLowerCase() === language.toLowerCase()
  );

  return <main>
    <h1>GitHub-Powered Portfolio</h1>
    <p>My ten most recently updated public repositories.</p>
    <div className="filters">{['All', 'JavaScript', 'CSS', 'Python'].map(item =>
      <button key={item} onClick={() => setLanguage(item)} aria-pressed={language === item}>{item}</button>
    )}</div>
    {loading && <p>Loading repositories…</p>}
    {error && <p role="alert">{error}</p>}
    {selected && <p>Selected repository: {selected}</p>}
    <div className="repo-grid">{visible.map(repo =>
      <RepoCard key={repo.id} repo={repo} onDetails={setSelected} />
    )}</div>
  </main>;
}

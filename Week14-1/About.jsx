import useFetch from '../hooks/useFetch';
export default function About() {
  const { data, loading, error } = useFetch('https://api.github.com/users/smritishrestha52-a');
  if (loading) return <p>Loading GitHub profile…</p>;
  if (error) return <p role="alert">{error}</p>;
  return <main>
    <h1>About Me</h1>
    <img src={data.avatar_url} alt="GitHub avatar" width="100" style={{borderRadius:'50%'}} />
    <h2>{data.name || data.login}</h2><p>@{data.login}</p><p>{data.bio}</p>
    <p>Followers: {data.followers} · Following: {data.following} · Public repos: {data.public_repos}</p>
    <a href={data.html_url} target="_blank" rel="noreferrer">GitHub profile ↗</a>
  </main>;
}

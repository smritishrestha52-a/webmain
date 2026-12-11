import useFetch from '../hooks/useFetch.js';
import { Loading, ErrorMessage } from '../components/Status.jsx';

export default function About() {
  const { data: profile, loading, error } = useFetch('https://api.github.com/users/smritishrestha52-a');
  return <>
    <div className="section-heading"><div><p className="eyebrow">ABOUT THE DEVELOPER</p><h1>A little about me<span>.</span></h1></div><p>This page fetches profile information directly from GitHub.</p></div>
    {loading && <Loading text="Loading GitHub profile…"/>}
    {error && <ErrorMessage message={error}/>}
    {profile && <section className="profile-card"><img src={profile.avatar_url} alt={`${profile.login}'s GitHub avatar`}/><div className="profile-content"><p className="eyebrow">GITHUB PROFILE</p><h2>{profile.name || profile.login}</h2><p className="profile-bio">{profile.bio || 'Computer Engineering student learning web development and React.'}</p><div className="profile-stats"><div><strong>{profile.followers}</strong><span>Followers</span></div><div><strong>{profile.public_repos}</strong><span>Public repos</span></div><div><strong>{profile.following}</strong><span>Following</span></div></div><a className="button" href={profile.html_url} target="_blank" rel="noreferrer">Visit GitHub profile ↗</a></div></section>}
    <section className="panel learning-panel"><p className="eyebrow">WEEK 14 LEARNING GOALS</p><h2>Connecting React to real data</h2><p>This assignment practices the Fetch API, reusable custom hooks, loading and error states, dynamic routes, and filtering data with React state.</p></section>
  </>;
}

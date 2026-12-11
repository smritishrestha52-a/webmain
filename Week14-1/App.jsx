import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import Explorer from './pages/Explorer';
import RepoDetail from './pages/RepoDetail';
import About from './pages/About';
import './styles.css';

function Home() {
  return <main>
    <h1>Week 14 · API Integration with React</h1>
    <p>Choose one of the three assignment tasks.</p>
    <ul>
      <li><Link to="/portfolio">Task 1 · GitHub-Powered Portfolio</Link></li>
      <li><Link to="/explorer">Task 2 · GitHub Repository Explorer</Link></li>
      <li><a href="./index.html#/task3">Task 3 · Fetch API Exercises (GitHub Pages version)</a></li>
    </ul>
  </main>;
}
export default function App() {
  return <BrowserRouter basename="/webmain/week14">
    <nav><Link to="/">Home</Link> · <Link to="/portfolio">Task 1</Link> · <Link to="/explorer">Task 2</Link> · <Link to="/about">About</Link></nav>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/portfolio" element={<Portfolio/>}/>
      <Route path="/explorer" element={<Explorer/>}/>
      <Route path="/repos/:owner/:name" element={<RepoDetail/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="*" element={<main><h1>404 · Page not found</h1><Link to="/">Go home</Link></main>}/>
    </Routes>
  </BrowserRouter>;
}

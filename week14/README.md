# Week 14 – GitHub API Portfolio

A standalone React + Vite assignment for Web Programming. It uses the GitHub public REST API for the GitHub account `smritishrestha52-a`.

## Included requirements
- Reusable `useFetch` hook with loading, error, data, `res.ok` validation, and `AbortController` cleanup.
- Projects page: fetches the 10 most recently updated public repositories and displays name, description, language, stars, forks, topics, GitHub link, and optional live demo.
- Language filters: All, JavaScript, CSS, Python.
- Dynamic `/projects/:name` page: repository details and the latest five commits.
- About page: GitHub avatar, bio, followers, public repositories, and following count.
- Responsive layout and loading/error/empty states.

## GitHub Pages setup
The ready-to-publish page is `week14/index.html`. It uses React, React Router, and Babel from public CDNs, so it works directly on GitHub Pages without a build step. The complete Vite/React source project is also kept separately in `app/` for editing or rebuilding.

If you edit the source, run these commands from `week14/app/`:

```bash
npm install
npm run build
```

Vite is configured to build into the parent `week14/` folder, keeping the source in `app/`. The source uses hash-based routing so direct links and refreshes work on GitHub Pages. The main portfolio links to this folder using `href="week14/"`.

GitHub username is configured in `app/src/pages/Projects.jsx`, `ProjectDetail.jsx`, and `About.jsx`.

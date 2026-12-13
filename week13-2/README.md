# Week 13-2 — React Router Portfolio

This project follows the Week 13 Friday React Router homework brief.

## Pages and requirements
- `/` — Home page with hero section and three stat callouts
- `/about` — profile-style illustration, bio, education, and skills
- `/projects` — project cards with a technology filter using `useState` and `.filter()`
- `/projects/:id` — project detail page using `useParams()` and a Back button using `useNavigate(-1)`
- `/contact` — React-controlled form; submission is logged to the browser console
- `NavLink` active styling, shared `Layout` with `Outlet`, and a 404 catch-all route
- Project information is stored separately in `src/data.js`
- Responsive CSS grid/flexbox layout. The standalone task page has nine interactive activities, including a Router study guide, searchable course catalog, and portfolio challenge.

## Run locally
1. Install Node.js.
2. Open Terminal in this `week13-2` folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Build
Run `npm run build`. The production files are created in `dist/`.

## GitHub Pages note
The Vite base path is set to `/webmain/week13-2/` for the repository `smritishrestha52-a/webmain`.
The app uses BrowserRouter with that base path. For a GitHub Pages deployment, configure the repository's Pages source to publish the built `dist` folder (or use a GitHub Actions workflow). Direct refreshes on nested BrowserRouter URLs may require a Pages fallback configuration.

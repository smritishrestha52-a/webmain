WEEK 14 — COMPLETE API INTEGRATION WITH REACT
For Smriti Shrestha | Gachon University

INCLUDED
- Task 1: GitHub-powered portfolio: profile, latest 10 public repositories,
  All/JavaScript/CSS/Python filters, repository details and latest five commits.
- Task 2: Search any public GitHub username, inspect repositories, filter languages,
  view stars/language/updated date, loading and error states.
- Task 3: Four interactive Fetch API exercises: async useEffect + cleanup,
  fetch post #1, JSON.parse vs response.json(), and status/content-type validation.
- Reusable useFetch hook with res.ok validation and AbortController cleanup.
- index.html: static React CDN version for GitHub Pages (no build required).
- vite.html + src/: separate React/Vite source entry and components.

UPLOAD TO GITHUB PAGES
1. Extract this ZIP.
2. Upload the ENTIRE folder named "week14" into the ROOT of your webmain repository.
   Final path: webmain/week14/index.html
3. Commit the changes.
4. Open https://smritishrestha52-a.github.io/webmain/week14/

MAIN PORTFOLIO LINKS
Add these three hrefs to your existing root index.html cards:
  ./week14/index.html#/task1
  ./week14/index.html#/task2
  ./week14/index.html#/task3
The file MAIN-INDEX-WEEK14-SNIPPET.html contains the ready-to-copy section.
Do not replace your entire main index.html with this snippet; insert only the Week 14 section.

OPTIONAL VITE SOURCE WORKFLOW
From inside week14 run:
  npm install
  npm run build
The Vite source app is the separate vite.html entry. The GitHub Pages-ready CDN app is index.html.

NOTES
- The app reads public GitHub data only. GitHub unauthenticated API rate limits apply.
- Never place a private token in front-end code.

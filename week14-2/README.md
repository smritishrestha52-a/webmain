# Week 14-2 – Express.js & REST APIs
**Smriti Shrestha | Web Programming · Gachon University**

This project contains 11 separate Express practice demos. Each demo has its own folder and `server.js` file.

## Setup
1. Install Node.js 18 or newer.
2. Open this project folder in Terminal.
3. Run `npm install`.
4. Start one demo using a command below.
5. Visit the listed local URL.

| Demo | Command | Example URL |
|---|---|---|
| 01 Hello Express | `npm run hello` | `http://localhost:3000` |
| 02 CRUD API | `npm run crud` | `http://localhost:3000/api/users` |
| 03 Params & Query | `npm run params` | `http://localhost:3000/api/products/42` |
| 04 Request & Response | `npm run reqres` | `http://localhost:3000/inspect/7?x=1` |
| 05 Middleware | `npm run middleware` | `http://localhost:3000/api/profile` |
| 06 Express Router | `npm run router` | `http://localhost:3000/api/users` |
| 07 Error Handling | `npm run errors` | `http://localhost:3000/api/demo-error` |
| 08 Express 5 Async | `npm run express5` | `http://localhost:3000/api/fail` |
| 09 CORS | `npm run cors` | `http://localhost:3000/api/status` |
| 10 Mini REST API | `npm run miniapi` | `http://localhost:3000/api/items` |
| 11 Capstone API | `npm run capstone` | `http://localhost:3000/api/health` |

Only run one demo at a time because all use port 3000. Stop a server with Ctrl+C.

## Important
GitHub Pages can display static HTML but cannot run a Node.js/Express server. Run these demos locally, or deploy the backend to Render/Railway. Never upload a real `.env` file or passwords.

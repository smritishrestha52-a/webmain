# Week 15 – Express.js & REST APIs

**Smriti Shrestha | Web Programming · Gachon University**

This folder contains the 11 practical demos listed in the Week 15 Monday lecture:
Express setup, CRUD, route/query parameters, req/res, middleware, Router,
error handling, Express 4 vs 5, CORS, a mini REST API, and a capstone API starter.

## Setup

1. Install Node.js 18 or newer.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Start one demo using one of the commands below.

| Demo | Command | Local URL |
|---|---|---|
| 01 Hello Express | `npm run hello` | http://localhost:3000 |
| 02 Complete CRUD API | `npm run crud` | http://localhost:3000/api/users |
| 03 Params & Query | `npm run params` | http://localhost:3000/api/products/42 |
| 04 Request & Response | `npm run reqres` | http://localhost:3000/inspect/7?x=1 |
| 05 Middleware | `npm run middleware` | http://localhost:3000/api/profile |
| 06 Express Router | `npm run router` | http://localhost:3000/api/users |
| 07 Error Handling | `npm run errors` | http://localhost:3000/api/demo-error |
| 08 Express 5 Async | `npm run express5` | http://localhost:3000/api/fail |
| 09 CORS | `npm run cors` | http://localhost:3000/api/status |
| 10 Mini REST API | `npm run miniapi` | http://localhost:3000/api/items |
| 11 Capstone API | `npm run capstone` | http://localhost:3000/api/health |

Stop a server with **Ctrl + C**. Only run one demo at a time because they use port 3000.

## Test API requests

Use browser for GET requests, or Postman / Thunder Client / curl for POST, PUT,
PATCH and DELETE. Example:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Smriti","email":"smriti@example.com"}'
```

## Important

GitHub Pages hosts static frontend files; it cannot run a Node.js/Express server.
These backend demos run locally with Node.js. For a public backend, deploy the
Express API to Render or Railway and set the frontend API URL to that deployment.

## Capstone checklist from the lecture

- React frontend + Express API backend
- At least 3 React Router pages with navigation
- At least 2 API endpoints with real data operations
- Responsive design
- GitHub repository with meaningful commit history
- README with description, screenshots and setup instructions
- Deploy frontend to Vercel and backend to Render or Railway

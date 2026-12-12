# Week 14 Friday — Introduction to Node.js

**Course:** Web Programming K0126_002 · Gachon University  
**Student:** Smriti Shrestha

## Run the HTTP server

1. Install Node.js LTS (Node 18 or newer).
2. Open a terminal in this folder.
3. Optionally copy `.env.example` to `.env` and change `PORT`.
4. Run `npm start`.
5. Open `http://localhost:3000`, `/time`, or `/data`.

No npm packages are required. The server uses Node's built-in `http`, `fs`, and `path` modules and reads simple `KEY=VALUE` settings from `.env` before starting.

## Included work

- `server.js`: GET `/`, GET `/time`, and GET `/data` routes, plus a 404 response.
- `students.json`: JSON data returned by GET `/data`.
- `01-hello.js`: command-line arguments and process information.
- `02-commonjs/`: CommonJS module export/import challenge.
- `03-esm/`: ES Module example.
- `practice/exercise-1-cli.js`: command-line arguments and environment variables.
- `practice/exercise-2-modules.js`: reusable module functions.
- `practice/exercise-3-async.js`: Promise and async/await ordering.
- `practice/exercise-4-files.js`: asynchronous file read and path handling.
- `../index.html`: portfolio presentation with interactive browser demonstrations.

**Worksheet note:** The lecture PDF names “Practice Challenge (page 13)” and “Practice Exercises 1–4” on its homework slide, but does not provide their separate instructions. The four practice files here are completed practice examples based on the topics taught in this lecture; replace or adjust them if your separate worksheet specifies different prompts.

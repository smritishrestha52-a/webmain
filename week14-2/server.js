'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const envFile = path.join(__dirname, '.env');
try {
  const envText = fs.readFileSync(envFile, 'utf8');
  for (const line of envText.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const separator = trimmed.indexOf('=');
    if (separator < 1) continue;
    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim().replace(/^['"]|['"]$/g, '');
    if (process.env[key] === undefined) process.env[key] = value;
  }
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const PORT = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new RangeError('PORT must be an integer from 1 to 65535');
}

const dataFile = path.join(__dirname, 'students.json');
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Welcome to my Node.js server, Smriti!');
  }

  if (req.method === 'GET' && url.pathname === '/time') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ time: new Date().toISOString() }));
  }

  if (req.method === 'GET' && url.pathname === '/data') {
    try {
      const json = await fs.promises.readFile(dataFile, 'utf8');
      JSON.parse(json);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(json);
    } catch (error) {
      console.error('Could not read students.json:', error.message);
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify({ error: 'Could not read data file' }));
    }
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  return res.end('Not Found');
});

server.on('error', (error) => {
  console.error('Server failed to start:', error.message);
  process.exitCode = 1;
});

server.listen(PORT, () => {
  console.log('Node.js server running at http://localhost:' + PORT);
  console.log('Routes: GET /, GET /time, GET /data');
});

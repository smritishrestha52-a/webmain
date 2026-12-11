require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let items = [{ id: 1, name: 'Complete Week 15 exercises', done: false }];
let nextId = 2;

app.get('/api/items', (req, res) => res.json({ data: items, total: items.length }));
app.post('/api/items', (req, res) => {
  if (!req.body.name) return res.status(400).json({ error: 'name is required' });
  const item = { id: nextId++, name: req.body.name, done: Boolean(req.body.done) };
  items.push(item);
  res.status(201).json(item);
});
app.patch('/api/items/:id', (req, res) => {
  const item = items.find(i => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item not found' });
  Object.assign(item, req.body);
  res.json(item);
});
app.delete('/api/items/:id', (req, res) => {
  const oldLength = items.length;
  items = items.filter(i => i.id !== Number(req.params.id));
  if (oldLength === items.length) return res.status(404).json({ error: 'Item not found' });
  res.status(204).send();
});
app.use((err, req, res, next) => res.status(500).json({ error: err.message }));

app.listen(PORT, () => console.log(`API on port ${PORT}`));

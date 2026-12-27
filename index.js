const express = require('express');
const app = express();

app.get('/add/:a/:b', (req, res) => {
  res.json({ result: Number(req.params.a) + Number(req.params.b) });
});

app.get('/divide/:a/:b', (req, res) => {
  const a = Number(req.params.a), b = Number(req.params.b);
  if (b === 0) return res.status(400).json({ error: 'Division by zero' });
  res.json({ result: a / b });
});

module.exports = app;
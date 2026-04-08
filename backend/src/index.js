'use strict';
const express = require('express');
const path = require('path');
const projects = require('../data/projects.json');

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../../frontend/src')));

// FORGE: health check
app.get('/health/live', (_req, res) => res.json({ status: 'ok', service: 'devcard-api' }));

// Projects API
app.get('/api/projects', (_req, res) => {
  res.json(projects);
});

app.listen(PORT, () => {
  console.log(JSON.stringify({ level: 'INFO', service: 'devcard-api', port: PORT, msg: 'Server started' }));
});

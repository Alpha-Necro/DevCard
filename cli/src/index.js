#!/usr/bin/env node
'use strict';
/** DevCard CLI — query portfolio, update project status */
const args = process.argv.slice(2);
const cmd = args[0];
if (cmd === 'projects') {
  const data = require('../backend/data/projects.json');
  data.projects.forEach(p => console.log(${p.name} [] — ));
} else {
  console.log('Usage: devcard projects');
}

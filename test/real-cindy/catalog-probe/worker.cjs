'use strict';
// Real-Cindy kit: the node worker of the catalog probe. Writes the rows it is given to C:/out/models.jsonl, one JSON row per line.
const fs = require('node:fs');
const readline = require('node:readline');
const OUT = 'C:/out/models.jsonl';
const reply = message => process.stdout.write(JSON.stringify({jsonrpc: '2.0', ...message}) + '\n');
readline.createInterface({input: process.stdin}).on('line', line => {
  let request;
  try { request = JSON.parse(line); } catch (error) { reply({id: null, error: {code: -32700, message: 'Parse error: ' + error.message}}); return; }
  try {
    if (request.method !== 'write') throw Error('unknown method ' + request.method);
    const given = request.params?.models;
    const models = Array.isArray(given) ? given : (Array.isArray(given?.models) ? given.models : []);
    fs.writeFileSync(OUT, models.map(row => JSON.stringify(row)).join('\n') + (models.length ? '\n' : ''));
    reply({id: request.id, result: {rows: models.length, file: OUT}});
  } catch (error) { reply({id: request.id, error: {code: -32000, message: error.message}}); }
});

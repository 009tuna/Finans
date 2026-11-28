'use strict';

const fs = require('fs');
const path = require('path');

// Provider credentials belong to the process environment, never the public file.
function loadConfig({ configPath = path.join(__dirname, '..', 'config.json'), env = process.env } = {}) {
  const cfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  return { ...cfg, finnhubToken: typeof env.FINNHUB_TOKEN === 'string' ? env.FINNHUB_TOKEN.trim() : '' };
}

module.exports = { loadConfig };

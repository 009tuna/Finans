'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const { loadConfig } = require('../src/config');

test('a legacy token in a public configuration cannot reach provider callers', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'finans-config-'));
  const configPath = path.join(dir, 'config.json');
  try {
    const watchlists = { us: ['AAPL'], bist: ['TUPRS'], crypto: ['bitcoin'] };
    fs.writeFileSync(configPath, JSON.stringify({ finnhubToken: 'synthetic-legacy-value', watchlists, port: 5174 }));
    const cfg = loadConfig({ configPath, env: {} });
    assert.equal(cfg.finnhubToken, '');
    assert.deepEqual(cfg.watchlists, watchlists);
    assert.equal(cfg.port, 5174);
    assert.equal(loadConfig({ configPath, env: { FINNHUB_TOKEN: '  ' } }).finnhubToken, '');
    assert.equal(loadConfig({ configPath, env: { FINNHUB_TOKEN: 'synthetic-env-value' } }).finnhubToken, 'synthetic-env-value');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('the checked-in configuration contains no Finnhub credential', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'config.json'), 'utf8'));
  assert.equal(cfg.finnhubToken || '', '');
});

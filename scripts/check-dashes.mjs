// Fails the build if an em dash (U+2014) or en dash (U+2013) appears in the site's
// source or static files. House style is a plain hyphen "-" everywhere.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOTS = ['src', 'public', 'index.html'];
const EXT = new Set(['.ts', '.tsx', '.css', '.html', '.json', '.xml', '.txt', '.svg', '.webmanifest', '.mjs']);
const DASH = /[\u2013\u2014]/;
const hits = [];

const walk = (p) => {
  if (statSync(p).isDirectory()) return readdirSync(p).forEach((n) => walk(join(p, n)));
  if (!EXT.has(extname(p))) return;
  readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
    if (DASH.test(line)) hits.push(`${p}:${i + 1}: ${line.trim().slice(0, 120)}`);
  });
};
ROOTS.forEach(walk);

if (hits.length) {
  console.error(`Em/en dash found (use "-"):\n${hits.join('\n')}`);
  process.exit(1);
}

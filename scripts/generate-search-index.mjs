/**
 * Writes components/search-index.json: each page's route mapped to its h6 section headings,
 * so the header search can find a page by what it covers, not just its sidebar name.
 *
 *   node scripts/generate-search-index.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = path.join(ROOT, 'app');
const OUT = path.join(ROOT, 'components', 'search-index.json');

const HEADING = /<Typography\s+type\s*=\s*['"]h6['"][^>]*>([^<{]+)<\/Typography>/g;

const pages = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name === 'page.tsx') pages.push(p);
  }
};
walk(APP);

const index = {};
for (const file of pages.sort()) {
  const route = '/' + path.relative(APP, path.dirname(file)).split(path.sep).join('/');
  const src = fs.readFileSync(file, 'utf8');
  const headings = new Set();
  for (const m of src.matchAll(HEADING)) {
    const text = m[1].replace(/\s+/g, ' ').trim();
    if (text) headings.add(text);
  }
  index[route] = [...headings];
}

fs.writeFileSync(OUT, JSON.stringify(index, null, 2) + '\n');

const total = Object.values(index).reduce((n, h) => n + h.length, 0);
console.log(`Indexed ${total} headings across ${pages.length} pages -> ${path.relative(ROOT, OUT)}`);

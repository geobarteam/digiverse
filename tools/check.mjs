// Checks the static site before a deploy: every local link and asset resolves,
// every in-page anchor exists, and no "[TO COMPLETE" marker is left.
// Usage: node tools/check.mjs   (exit 0 = clean, 1 = errors)
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const errors = [];

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return htmlFiles(p);
    return name.endsWith('.html') ? [p] : [];
  });
}

for (const file of htmlFiles(root)) {
  const html = readFileSync(file, 'utf8');
  const rel = file.slice(root.length + 1);
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    if (url.startsWith('#')) {
      if (url.length > 1 && !ids.has(url.slice(1))) errors.push(`${rel}: anchor ${url} has no target`);
      continue;
    }
    const path = url.split('#')[0].split('?')[0];
    const target = path.startsWith('/') ? join(root, path) : join(dirname(file), path);
    const candidate = target.endsWith('/') || target === root ? join(target, 'index.html') : target;
    if (!existsSync(candidate)) errors.push(`${rel}: ${url} does not exist`);
  }

  if (html.includes('[TO COMPLETE')) errors.push(`${rel}: a [TO COMPLETE …] marker is still in the page`);
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${rel}: no <title>`);
}

for (const e of errors) console.error(`error: ${e}`);
console.log(`${errors.length} error(s)`);
process.exit(errors.length ? 1 : 0);

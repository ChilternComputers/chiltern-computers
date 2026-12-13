// Post-build: replace script-src 'unsafe-inline' in dist/_headers with the
// SHA-256 hash of every inline script the build actually emitted.
// Runs as part of `npm run build`, so the hashes always match the deployed HTML.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const HEADERS = join(DIST, '_headers');
// Data blocks are not executed, so CSP does not apply to them.
const DATA_TYPES = /type=["'](application\/ld\+json|application\/json|speculationrules)["']/i;

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* htmlFiles(p);
    else if (name.endsWith('.html')) yield p;
  }
}

if (!existsSync(HEADERS)) {
  console.error('[csp] dist/_headers not found');
  process.exit(1);
}

const hashes = new Set();
for (const file of htmlFiles(DIST)) {
  const html = readFileSync(file, 'utf8');
  if (/\son[a-z]+\s*=\s*["']/i.test(html.replace(/<script\b[\s\S]*?<\/script>/gi, ''))) {
    console.error(`[csp] inline event handler in ${file}: move it into a script`);
    process.exit(1);
  }
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const [, attrs, body] = m;
    if (/\bsrc=/i.test(attrs) || DATA_TYPES.test(attrs) || !body.trim()) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
}

const lines = readFileSync(HEADERS, 'utf8').split('\n');
let changed = 0;
const out = lines.map((line) => {
  if (!/Content-Security-Policy:/i.test(line)) return line;
  const next = line.replace(/(script-src[^;]*?)\s'unsafe-inline'/, `$1 ${[...hashes].sort().join(' ')}`);
  if (next !== line) changed++;
  // Cloudflare Pages ignores header lines longer than 2,000 characters.
  if (next.trim().length > 2000) {
    console.error(`[csp] CSP header is ${next.trim().length} chars (limit 2000): too many distinct inline scripts`);
    process.exit(1);
  }
  return next;
});

if (!changed) {
  console.error("[csp] no script-src 'unsafe-inline' found to replace in dist/_headers");
  process.exit(1);
}
writeFileSync(HEADERS, out.join('\n'));
console.log(`[csp] script-src locked to ${hashes.size} inline script hashes`);

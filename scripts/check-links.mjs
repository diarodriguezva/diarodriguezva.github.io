// Verify links in the built site.
//  - every internal href/src in dist/ resolves to a file
//  - every external PDF and extra link in paper frontmatter returns HTTP 200 (pass --offline to skip)
// Exits non-zero and lists failures.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import * as yaml from 'js-yaml';

const offline = process.argv.includes('--offline');
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const failures = [];

function resolves(path) {
  const clean = decodeURI(path.split(/[?#]/)[0]);
  const p = join('dist', clean);
  if (existsSync(p) && statSync(p).isFile()) return true;
  return existsSync(join(p, 'index.html'));
}

for (const file of walk('dist').filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src|poster)="([^"]*)"/g)) {
    if (url === '') failures.push(`${file}: empty link`);
    else if (url.startsWith('/') && !url.startsWith('//') && !resolves(url)) failures.push(`${file}: broken ${url}`);
  }
}

if (!offline) {
  const urls = new Map();
  for (const f of readdirSync('src/content/papers')) {
    const d = yaml.load(readFileSync(`src/content/papers/${f}`, 'utf8').split('---\n')[1]);
    if (d.pdf?.startsWith('http')) urls.set(d.pdf, f);
    for (const l of d.links ?? []) urls.set(l.url, f);
  }
  await Promise.all(
    [...urls].map(async ([url, f]) => {
      try {
        const r = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 link-check' } });
        r.body?.cancel();
        if (r.status !== 200) failures.push(`${f}: ${r.status} ${url}`);
      } catch (e) {
        failures.push(`${f}: ${e.cause?.code ?? e.message} ${url}`);
      }
    }),
  );
  console.log(`checked ${urls.size} external URLs`);
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log('all links ok');

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import * as yaml from 'js-yaml';

const DIR = 'src/content/papers';
const papers = readdirSync(DIR).map((f) => ({
  slug: f.replace(/\.md$/, ''),
  ...yaml.load(readFileSync(`${DIR}/${f}`, 'utf8').split('---\n')[1]),
}));
const page = (slug) => readFileSync(`dist/papers/${slug}/index.html`, 'utf8');
const unescape = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

test('every paper has its own page at /papers/<slug>/', () => {
  for (const p of papers) assert.ok(existsSync(`dist/papers/${p.slug}/index.html`), p.slug);
});

test('each paper page shows its title, a BibTeX block and structured data', () => {
  for (const p of papers) {
    const h = unescape(page(p.slug));
    assert.ok(h.includes(p.title), `${p.slug}: title`);
    assert.match(h, /<pre[^>]*>@\w+\{/, `${p.slug}: bibtex`);
    assert.match(h, /"@type":"ScholarlyArticle"/, `${p.slug}: json-ld`);
  }
});

test('Open Graph image is the paper figure when there is one', () => {
  for (const p of papers.filter((p) => p.image || p.teaser)) {
    const img = (p.image ?? p.teaser).replace(/\.(png|jpe?g)$/, '');
    assert.match(page(p.slug), new RegExp(`property="og:image" content="[^"]*${img.replace(/\//g, '\\/')}`), p.slug);
  }
});

test('a paper with no figure, video or PDF renders without empty media or links', () => {
  const h = page('multi-robot-pick-and-place');
  assert.doesNotMatch(h, /<video/);
  assert.doesNotMatch(h, /<iframe/);
  assert.doesNotMatch(h, /href=""/);
  assert.doesNotMatch(h, /src=""/);
  assert.match(h, /patents\.google\.com\/patent\/US20240228191A1/);
});

test('paper pages show DOI, PDF and video links when present', () => {
  const h = page('deepwalk');
  assert.match(h, /href="https:\/\/doi\.org\/10\.1109\/icra48506\.2021\.9561717"/);
  assert.match(h, /href="https:\/\/www\.ais\.uni-bonn\.de\/papers\/ICRA_2021_Rodriguez\.pdf"/);
  assert.match(h, /Qhb48SapCnU/);
  assert.match(h, /src="\/papers\/deepwalk\/talk\.mp4"/);
});

test("Diego's name is highlighted in author lists", () => {
  assert.match(page('deepwalk'), /<strong[^>]*>D\. Rodriguez<\/strong>/);
});

test('the home page lists all 27 publications linking to their pages', () => {
  const h = readFileSync('dist/index.html', 'utf8');
  const links = new Set([...h.matchAll(/href="\/papers\/([\w-]+)\/"/g)].map((m) => m[1]));
  for (const p of papers) assert.ok(links.has(p.slug), `home misses ${p.slug}`);
  assert.match(h, /data-filter="journal"/);
  assert.match(h, /data-filter="patent"/);
});

test('hidden publications are really hidden (author display rules must not override [hidden])', () => {
  const css = readdirSync('dist/_astro').filter((f) => f.endsWith('.css')).map((f) => readFileSync(`dist/_astro/${f}`, 'utf8')).join('\n')
    + readFileSync('dist/index.html', 'utf8');
  assert.match(css, /\[hidden\]\{display:none!important\}/);
});

test('the IROS 2023 jumping paper embeds its YouTube video', () => {
  const h = readFileSync('dist/papers/wheeled-legged-jumping/index.html', 'utf8');
  assert.match(h, /data-id="c28JY6ia6b4"/);
  assert.ok(existsSync('public/yt/c28JY6ia6b4.jpg'), 'thumbnail missing');
});

test('the IROS 2023 jumping paper does not link its project page', () => {
  const h = readFileSync('dist/papers/wheeled-legged-jumping/index.html', 'utf8');
  assert.doesNotMatch(h, /~hosseini\/iros2023/);
});

test('the IRC 2022 state estimation paper plays its evaluation video', () => {
  const h = readFileSync('dist/papers/driving-stepping-state-estimation/index.html', 'utf8');
  assert.match(h, /<video[^>]*src="\/papers\/driving-stepping-state-estimation\/video\.mp4"/);
});

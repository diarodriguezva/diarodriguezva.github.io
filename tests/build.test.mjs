import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const html = () => readFileSync('dist/index.html', 'utf8');

test('home page is built with lang, title and Open Graph tags', () => {
  assert.ok(existsSync('dist/index.html'), 'dist/index.html missing');
  const h = html();
  assert.match(h, /<html lang="en"/);
  assert.match(h, /<title>[^<]+<\/title>/);
  assert.match(h, /property="og:title"/);
});

test('sitemap is generated', () => {
  assert.ok(existsSync('dist/sitemap-index.xml'));
});

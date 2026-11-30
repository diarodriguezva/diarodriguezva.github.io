import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import * as yaml from 'js-yaml';
import { latexToText } from '../scripts/bib.mjs';

const DIR = 'src/content/papers';
const papers = readdirSync(DIR)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const [, fm, body] = readFileSync(`${DIR}/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    return { slug: f.replace(/\.md$/, ''), ...yaml.load(fm), body: body.trim() };
  });
const byTitle = (t) => papers.find((p) => p.title === t);

test('there are exactly 27 publications', () => {
  assert.equal(papers.length, 27);
});

test('publication types match the CV: 1 patent, 5 journal, 21 conference or workshop', () => {
  const n = (t) => papers.filter((p) => p.type === t).length;
  assert.equal(n('patent'), 1);
  assert.equal(n('journal'), 5);
  assert.equal(n('conference') + n('workshop'), 21);
});

test('award papers carry their awards', () => {
  assert.equal(byTitle('State Estimation for Hybrid Locomotion of Driving-Stepping Quadrupeds').award, 'Best Paper Award');
  assert.equal(byTitle('Category-level Part-based 3D Object Non-rigid Registration').award, 'Best Poster Award');
});

test('every publication has an abstract and a BibTeX entry', () => {
  for (const p of papers) {
    assert.ok(p.body.length > 100, `${p.slug}: abstract missing`);
    assert.match(p.bibtex, /^@\w+\{/, `${p.slug}: bibtex missing`);
  }
});

test('LaTeX accents become plain text', () => {
  assert.equal(latexToText("Roa, M\\'{a}ximo"), 'Roa, Máximo');
  assert.equal(latexToText('{NimbRo-OP2X}: Affordable'), 'NimbRo-OP2X: Affordable');
  assert.equal(latexToText('3502--3508'), '3502–3508');
});

test('author and title strings contain no LaTeX markup', () => {
  for (const p of papers) {
    for (const s of [p.title, ...p.authors]) assert.doesNotMatch(s, /[\\{}]/, `${p.slug}: ${s}`);
  }
});

test('Diego appears as an author of every publication', () => {
  for (const p of papers) assert.ok(p.authors.includes('D. Rodriguez'), p.slug);
});

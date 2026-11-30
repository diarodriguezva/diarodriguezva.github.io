import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { denylist, PHONE } from './private.mjs';

const home = () => readFileSync('dist/index.html', 'utf8');

test('home shows the current role and location', () => {
  const h = home();
  assert.match(h, /Staff Robotics Engineer/);
  assert.match(h, /San Francisco Bay Area/);
});

test('home embeds the three chosen Dexterity videos', () => {
  for (const id of ['upHFSRLDtXI', 'cNbGmvtKjuM', 'UCvhvibpInY']) assert.match(home(), new RegExp(`data-id="${id}"`));
});

test('home embeds the two Dexterity Shorts as vertical players with local thumbnails', () => {
  for (const id of ['7SpSg8ZKKbM', 'HRluskVL1pw']) {
    assert.match(home(), new RegExp(`class="yt vertical[^"]*" data-id="${id}"`));
    assert.ok(existsSync(`public/yt/${id}.jpg`), `thumbnail for ${id} missing`);
  }
});

test('home links to CV, Scholar, LinkedIn and email, not GitHub', () => {
  const h = home();
  assert.match(h, /href="\/cv\.pdf"/);
  assert.match(h, /scholar\.google\.com\/citations\?user=Ak03SKAAAAAJ/);
  assert.match(h, /linkedin\.com\/in\/dr-diego-rodriguez/);
  assert.doesNotMatch(h, /github\.com\/diarodriguezva/);
  assert.match(h, /href="mailto:diarodriguezva@gmail\.com"/);
});

test('home has research highlights linking to their papers', () => {
  const h = home();
  for (const slug of ['deepwalk', 'mapless-navigation', 'grasp-transfer', 'robocup-2019-adultsize'])
    assert.match(h, new RegExp(`id="highlights"[\\s\\S]*href="/papers/${slug}/"`), slug);
});

test('home has awards and education', () => {
  const h = home();
  assert.match(h, /Best Paper Award/);
  assert.match(h, /RoboCup World Champion/);
  assert.match(h, /Ph\.D\. in Computer Science/);
});

test('home carries Person structured data', () => {
  assert.match(home(), /"@type":"Person"/);
});

test('no private details or application targets anywhere in the built site', async () => {
  const { readdirSync } = await import('node:fs');
  const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
  for (const f of walk('dist').filter((f) => /\.(html|xml|txt|json)$/.test(f))) {
    const t = readFileSync(f, 'utf8');
    for (const bad of [PHONE, ...(denylist() ?? [])]) assert.doesNotMatch(t, bad, `${f} contains ${bad}`);
  }
});

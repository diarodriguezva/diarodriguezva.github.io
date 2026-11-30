import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import * as yaml from 'js-yaml';

const DIR = 'src/content/papers';
const papers = readdirSync(DIR).map((f) => yaml.load(readFileSync(join(DIR, f), 'utf8').split('---\n')[1]));

function* localPaths(p) {
  for (const v of [p.image, p.teaser, p.pdf, p.video?.file, p.talk?.file]) if (v && !/^https?:/.test(v)) yield v;
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)],
  );
}

test('every local media path in the papers is site-absolute and exists in public/', () => {
  for (const p of papers)
    for (const path of localPaths(p)) {
      assert.match(path, /^\/papers\//, `${p.title}: ${path}`);
      assert.ok(existsSync(join('public', path)), `missing public${path}`);
    }
});

test('every local video has a poster image next to it', () => {
  for (const p of papers)
    for (const v of [p.video?.file, p.talk?.file].filter(Boolean))
      assert.ok(existsSync(join('public', v.replace(/\.mp4$/, '.jpg'))), `no poster for ${v}`);
});

test('the profile photo and highlight loops exist', () => {
  for (const f of ['img/profile.jpg', 'img/og.jpg', 'media/deepwalk.mp4', 'media/navigation.mp4', 'media/grasping.mp4'])
    assert.ok(existsSync(join('public', f)), f);
});

test('media stays within GitHub Pages budgets', () => {
  const files = walk('public');
  let total = 0;
  for (const f of files) {
    const size = statSync(f).size;
    total += size;
    assert.ok(size < 25e6, `${f} is ${(size / 1e6).toFixed(1)} MB`);
  }
  assert.ok(total < 150e6, `public/ is ${(total / 1e6).toFixed(0)} MB`);
});

test('published JPEGs carry no EXIF metadata', () => {
  for (const f of walk('public').filter((f) => /\.jpe?g$/i.test(f)))
    assert.equal(readFileSync(f).indexOf('Exif'), -1, `${f} has EXIF`);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { denylist, PHONE } from './private.mjs';

test('the public CV exists, shows the region and the website, and has no phone number', () => {
  assert.ok(existsSync('public/cv.pdf'), 'public/cv.pdf missing');
  const text = execFileSync('pdftotext', ['public/cv.pdf', '-'], { encoding: 'utf8' });
  assert.match(text, /San Francisco Bay Area/);
  assert.match(text, /Staff Robotics Engineer/);
  assert.doesNotMatch(text, PHONE);
  assert.match(text, /diarodriguezva\.github\.io/);
  for (const re of denylist() ?? []) assert.doesNotMatch(text, re);
});

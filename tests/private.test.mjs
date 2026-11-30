import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { denylist } from './private.mjs';

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const text = (f) => {
  const b = readFileSync(f);
  return b.includes(0) ? null : b.toString('utf8');
};

test('no private detail appears in any committed file', (t) => {
  const deny = denylist();
  if (!deny) return t.skip('no local denylist');
  for (const f of tracked) {
    const s = text(f);
    if (s === null) continue;
    for (const re of deny) assert.doesNotMatch(s, re, `${f} matches ${re}`);
  }
});

test('internal planning documents are not committed', () => {
  assert.deepEqual(tracked.filter((f) => f.startsWith('docs/superpowers/')), []);
});

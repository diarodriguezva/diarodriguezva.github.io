import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

test('a scheduled GitHub workflow checks every external paper link', () => {
  const f = '.github/workflows/check-links.yml';
  assert.ok(existsSync(f), `${f} missing`);
  const y = readFileSync(f, 'utf8');
  assert.match(y, /schedule:\s*\n\s*- cron:/);
  assert.match(y, /workflow_dispatch/);
  assert.match(y, /npm run build/);
  assert.match(y, /npm run links/);
});

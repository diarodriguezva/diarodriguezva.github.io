// Private strings that must never be published or committed live in an untracked local file,
// so the denylist itself never leaks. Without the file, the checks that need it are skipped.
import { existsSync, readFileSync } from 'node:fs';

const FILE = '.superpowers/private-denylist.txt';

/** Regexes for private details, or null when the local denylist is absent. */
export function denylist() {
  if (!existsSync(FILE)) return null;
  return readFileSync(FILE, 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((p) => new RegExp(p.replace(/[.*+?^${}()|[\]]/g, (c) => (c === '\\' ? c : '\\' + c)).replace(/\\\\b/g, '\\b')));
}

/** Any US-style phone number, e.g. "+1 (555) 123-4567" or "555-123-4567". */
export const PHONE = /(\+1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}-\d{4}/;

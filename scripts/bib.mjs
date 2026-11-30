// Minimal BibTeX reader for the CV bibliography (cv_publications.bib).

const ACCENTS = { "'": '́', '`': '̀', '^': '̂', '"': '̈', '~': '̃', c: '̧', v: '̌' };

/** Convert a LaTeX-escaped string to plain Unicode text. */
export function latexToText(s) {
  return s
    .replace(/\\([`'^"~cv])\s*\{?\\?([A-Za-z])\}?/g, (_, a, ch) => (ch + ACCENTS[a]).normalize('NFC'))
    .replace(/---/g, '—')
    .replace(/--/g, '–')
    .replace(/\\&/g, '&')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Read the value of a braced field starting at index i (pointing at '{'). */
function readBraced(text, i) {
  let depth = 0;
  for (let j = i; j < text.length; j++) {
    if (text[j] === '{') depth++;
    else if (text[j] === '}' && --depth === 0) return [text.slice(i + 1, j), j + 1];
  }
  throw new Error(`Unbalanced braces at ${i}`);
}

/**
 * Parse BibTeX text into entries: { type, key, fields (lower-case names, raw values), raw }.
 */
export function parseBib(text) {
  const entries = [];
  const re = /@(\w+)\s*\{\s*([^,\s]+)\s*,/g;
  let m;
  while ((m = re.exec(text))) {
    const fields = {};
    let i = re.lastIndex;
    for (;;) {
      const fm = /\s*([A-Za-z+]+)\s*=\s*/y;
      fm.lastIndex = i;
      const f = fm.exec(text);
      if (!f) break;
      i = fm.lastIndex;
      let value;
      if (text[i] === '{') [value, i] = readBraced(text, i);
      else {
        const v = /[^,\n}]+/y;
        v.lastIndex = i;
        value = v.exec(text)[0].trim();
        i = v.lastIndex;
      }
      fields[f[1].toLowerCase()] = value;
      const sep = /\s*,?/y;
      sep.lastIndex = i;
      sep.exec(text);
      i = sep.lastIndex;
    }
    const [, end] = readBraced(text, text.indexOf('{', m.index));
    entries.push({ type: m[1].toLowerCase(), key: m[2], fields, raw: text.slice(m.index, end) });
    re.lastIndex = end;
  }
  return entries;
}

/** "Rodriguez, Diego" -> "D. Rodriguez"; "Di Guardo, Antonio" -> "A. Di Guardo". */
export function shortName(name) {
  const [last, first = ''] = latexToText(name).split(',').map((x) => x.trim());
  const initials = first
    .split(/[\s]+/)
    .filter(Boolean)
    .map((p) => p.split('-').map((q) => q[0] + '.').join('-'))
    .join(' ');
  return initials ? `${initials} ${last}` : last;
}

/** Clean BibTeX for display: drop biblatex-only annotation fields, normalise indentation. */
export function cleanBibtex(raw, extra = {}) {
  let lines = raw
    .split('\n')
    .filter((l) => !/^\s*(AUTHOR\+an|keywords)\s*=/i.test(l))
    .map((l) => l.replace(/^\s+/, '  ').replace(/\s+$/, ''));
  const head = lines[0].replace(/\s+$/, '');
  const body = lines.slice(1, -1).map((l) => l.replace(/,?$/, ','));
  for (const [k, v] of Object.entries(extra)) body.push(`  ${k} = {${v}},`);
  body[body.length - 1] = body[body.length - 1].replace(/,$/, '');
  return [head, ...body, '}'].join('\n');
}

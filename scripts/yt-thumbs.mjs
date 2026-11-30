// Download YouTube thumbnails once into public/yt/<id>.jpg so pages never contact YouTube before a click.
// Usage: node scripts/yt-thumbs.mjs [extra ids...]   (ids from paper frontmatter are found automatically)
// Append ':v' to an id (e.g. 7SpSg8ZKKbM:v) for a vertical Short: saved at 540x960, from the 9:16
// thumbnail when YouTube has one, else centre-cropped from the 16:9 one (the frame sits in its middle).
import { readdirSync, readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const ids = new Set(process.argv.slice(2));
const vertical = new Set([...ids].filter((x) => x.endsWith(':v')).map((x) => x.slice(0, -2)));
for (const v of vertical) { ids.delete(`${v}:v`); ids.add(v); }
for (const f of readdirSync('src/content/papers'))
  for (const m of readFileSync(`src/content/papers/${f}`, 'utf8').matchAll(/youtube: ([\w-]{11})/g)) ids.add(m[1]);

mkdirSync('public/yt', { recursive: true });
for (const id of ids) {
  const dest = `public/yt/${id}.jpg`;
  if (existsSync(dest)) continue;
  let buf;
  for (const q of vertical.has(id) ? ['oar2', 'maxresdefault'] : ['maxresdefault', 'hqdefault']) {
    const r = await fetch(`https://i.ytimg.com/vi/${id}/${q}.jpg`);
    if (r.ok) { buf = Buffer.from(await r.arrayBuffer()); break; }
  }
  if (!buf) { console.error(`no thumbnail for ${id}`); process.exitCode = 1; continue; }
  const [w, h] = vertical.has(id) ? [540, 960] : [960, 540];
  await sharp(buf).resize(w, h, { fit: 'cover' }).jpeg({ quality: 80, mozjpeg: true }).toFile(dest);
  console.log(id);
}

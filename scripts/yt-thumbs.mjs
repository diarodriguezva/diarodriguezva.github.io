// Download YouTube thumbnails once into public/yt/<id>.jpg so pages never contact YouTube before a click.
// Usage: node scripts/yt-thumbs.mjs [extra ids...]   (ids from paper frontmatter are found automatically)
import { readdirSync, readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const ids = new Set(process.argv.slice(2));
for (const f of readdirSync('src/content/papers'))
  for (const m of readFileSync(`src/content/papers/${f}`, 'utf8').matchAll(/youtube: ([\w-]{11})/g)) ids.add(m[1]);

mkdirSync('public/yt', { recursive: true });
for (const id of ids) {
  const dest = `public/yt/${id}.jpg`;
  if (existsSync(dest)) continue;
  let buf;
  for (const q of ['maxresdefault', 'hqdefault']) {
    const r = await fetch(`https://i.ytimg.com/vi/${id}/${q}.jpg`);
    if (r.ok) { buf = Buffer.from(await r.arrayBuffer()); break; }
  }
  if (!buf) { console.error(`no thumbnail for ${id}`); process.exitCode = 1; continue; }
  await sharp(buf).resize(960, 540, { fit: 'cover' }).jpeg({ quality: 80, mozjpeg: true }).toFile(dest);
  console.log(id);
}

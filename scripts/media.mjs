// Copy and web-encode media from the old site into public/, and point paper frontmatter at it.
// Usage: node scripts/media.mjs <old site root, e.g. .../ais_webpage>
// Looks for each old relative path under <root>/app, <root>/rodrigue, <root>/dist (first hit wins).
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync, statSync } from 'node:fs';
import { join, basename, extname } from 'node:path';
import { execFileSync } from 'node:child_process';
import * as yaml from 'js-yaml';
import sharp from 'sharp';
import ffmpeg from 'ffmpeg-static';

const ROOT = process.argv[2];
const SOURCES = ['app', 'rodrigue', 'dist'].map((d) => join(ROOT, d));
const DIR = 'src/content/papers';

function source(rel) {
  for (const s of SOURCES) if (existsSync(join(s, rel))) return join(s, rel);
  throw new Error(`Not found in old site: ${rel}`);
}

/** Resize to at most `max` px wide, strip metadata, keep format (jpg/png). */
async function image(src, dest, max) {
  if (existsSync(dest)) return;
  const img = sharp(src).rotate().resize({ width: max, withoutEnlargement: true });
  if (/\.png$/i.test(dest)) await img.png({ compressionLevel: 9 }).toFile(dest);
  else await img.flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(dest);
}

/** H.264 720p web encode with faststart; `loop` drops audio. Writes a poster JPEG next to it. */
function video(src, dest, { loop = false, crf = 28, maxHeight = 720 } = {}) {
  if (!existsSync(dest)) {
    const args = ['-y', '-loglevel', 'error', '-i', src,
      '-vf', `scale=-2:'min(${maxHeight},ih)':flags=lanczos,format=yuv420p`,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-movflags', '+faststart'];
    args.push(...(loop ? ['-an'] : ['-c:a', 'aac', '-b:a', '96k', '-ac', '1']));
    execFileSync(ffmpeg, [...args, dest]);
  }
  const poster = dest.replace(/\.mp4$/, '.jpg');
  if (!existsSync(poster)) {
    const tmp = poster + '.raw.jpg';
    execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', '1', '-i', dest, '-frames:v', '1', '-q:v', '3', tmp]);
    return sharp(tmp).jpeg({ quality: 80, mozjpeg: true }).toFile(poster).then(() => execFileSync('rm', [tmp]));
  }
}

const isLocal = (p) => p && !p.startsWith('/') && !/^https?:/.test(p);

for (const f of readdirSync(DIR)) {
  const path = join(DIR, f);
  const [, fm, body] = readFileSync(path, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const data = yaml.load(fm);
  const slug = f.replace(/\.md$/, '');
  const out = join('public/papers', slug);
  mkdirSync(out, { recursive: true });
  const target = (name) => `/papers/${slug}/${name}`;

  if (isLocal(data.image)) {
    const name = basename(data.image).replace(/\.(jpe?g|png|svg)$/i, (m) => (/png/i.test(m) ? '.png' : '.jpg'));
    await image(source(data.image), join(out, name), 1600);
    data.image = target(name);
  }
  if (isLocal(data.teaser)) {
    const name = 'teaser' + (/\.png$/i.test(data.teaser) ? '.png' : '.jpg');
    await image(source(data.teaser), join(out, name), 800);
    data.teaser = target(name);
  }
  if (isLocal(data.pdf)) {
    copyFileSync(source(data.pdf), join(out, 'paper.pdf'));
    data.pdf = target('paper.pdf');
  }
  for (const [key, name, opts] of [['video', 'video.mp4', {}], ['talk', 'talk.mp4', { crf: 30 }]]) {
    if (isLocal(data[key]?.file)) {
      await video(source(data[key].file), join(out, name), opts);
      data[key].file = target(name);
    }
  }
  writeFileSync(path, `---\n${yaml.dump(data, { lineWidth: 100, noRefs: true })}---\n${body}`);
  console.log(slug);
}

// Home page: profile photo, Open Graph image, highlight loops.
mkdirSync('public/img', { recursive: true });
mkdirSync('public/media', { recursive: true });
const photo = source('images/profil.jpeg');
if (!existsSync('public/img/profile.jpg'))
  await sharp(photo).rotate().resize(640, 640, { fit: 'cover', position: 'attention' }).jpeg({ quality: 84, mozjpeg: true }).toFile('public/img/profile.jpg');
if (!existsSync('public/img/og.jpg'))
  await sharp(photo).rotate().resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 82, mozjpeg: true }).toFile('public/img/og.jpg');
for (const [src, name] of [
  ['videos/web_deep_walk_HD.mp4', 'deepwalk.mp4'],
  ['videos/web_navigation_HD.mp4', 'navigation.mp4'],
  ['videos/web_grasp_HD.mp4', 'grasping.mp4'],
  ['videos/web_registration_HD.mp4', 'registration.mp4'],
])
  await video(source(src), join('public/media', name), { loop: true, crf: 30, maxHeight: 540 });

const mb = (f) => (statSync(f).size / 1e6).toFixed(1);
console.log('media done; e.g. deepwalk talk', mb('public/papers/deepwalk/talk.mp4'), 'MB');
